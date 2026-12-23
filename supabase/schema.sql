-- For The 22 / Tri For The 22 — database schema
--
-- Run this against a Supabase project (SQL Editor, `supabase db query`, or a
-- migration generated from this file) before running seed.sql. Idempotent:
-- safe to re-run against an already-provisioned database.
--
-- Manual step (not expressible as SQL DDL): create a public Storage bucket
-- named "journal-media" (Studio > Storage, or `supabase storage create
-- journal-media --public`), then run the storage policy below so uploaded
-- Journal images are publicly readable:
--
--   create policy "journal media is publicly readable"
--     on storage.objects for select
--     to anon, authenticated
--     using (bucket_id = 'journal-media');
--
-- No insert/update/delete storage policy — uploads go through the
-- service-role key via uploadJournalImageAction, same trust model as every
-- table write in this file.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- campaign
-- ---------------------------------------------------------------------------
create table if not exists public.campaign (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  fundraising_goal numeric(12, 2) not null check (fundraising_goal > 0),
  amount_raised numeric(12, 2) not null default 0 check (amount_raised >= 0),
  race_distance numeric(5, 2) not null check (race_distance > 0),
  race_date timestamptz,
  race_location text,
  -- How donations are credited across beneficiary organizations. Null until
  -- the campaign owner finalizes a policy — the frontend must not display
  -- or imply an allocation breakdown while this is null. See
  -- CampaignAllocation and README's Priority 10 notes.
  allocation_policy text check (
    allocation_policy is null or allocation_policy in (
      'even_split', 'donor_choice', 'campaign_defined', 'separate_totals'
    )
  ),
  updated_at timestamptz not null default now()
);

comment on table public.campaign is
  'Single-row table holding campaign-wide totals and race metadata.';

-- ---------------------------------------------------------------------------
-- miles
-- ---------------------------------------------------------------------------
create table if not exists public.miles (
  id uuid primary key default gen_random_uuid(),
  mile_number integer not null unique check (mile_number between 1 and 70),
  goal_amount numeric(10, 2) not null default 1000 check (goal_amount > 0),
  amount_funded numeric(10, 2) not null default 0 check (amount_funded >= 0),
  status text not null default 'available'
    check (status in ('available', 'requested', 'reserved', 'partially_funded', 'funded')),
  dedication text,
  updated_at timestamptz not null default now()
);

create index if not exists miles_status_idx on public.miles (status);
create index if not exists miles_mile_number_idx on public.miles (mile_number);

comment on column public.miles.status is
  'available: open. requested/reserved: a business sponsorship proposal exists '
  'for this mile but is not yet approved/verified — does not itself affect '
  'campaign.amount_raised. partially_funded/funded: driven by verified donations.';

-- ---------------------------------------------------------------------------
-- donations
-- ---------------------------------------------------------------------------
create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  mile_id uuid references public.miles (id) on delete set null,
  donor_name text not null,
  -- Optional — used only to sum a donor's cumulative verified giving across
  -- multiple gifts for tier recognition (see src/lib/donor-tiers.ts). Never
  -- displayed publicly; independent of `anonymous`, which controls public
  -- name display.
  donor_email text,
  amount numeric(10, 2) not null check (amount > 0),
  organization_benefited text,
  anonymous boolean not null default false,
  -- Optional "in honor of" / "in memory of" dedication. Only ever rendered
  -- publicly once both `verified` and `dedication_public` are true.
  dedication_type text check (dedication_type is null or dedication_type in ('in_honor_of', 'in_memory_of')),
  dedication_name text,
  dedication_message text,
  -- Optional branch of service for the honoree, e.g. "U.S. Army". Free text
  -- rather than an enum since it may name a specific unit/component, not
  -- just the branch.
  dedication_branch text,
  dedication_public boolean not null default true,
  date timestamptz not null default now(),
  external_reference text,
  -- Who collected the money (see supabase/2026-11-23-donation-collected-by.sql):
  -- for_the_22, beneficiary, or null when not recorded.
  collected_by text check (collected_by is null or collected_by in ('for_the_22', 'beneficiary')),
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

-- Existing databases: added after the table was first created.
alter table public.donations add column if not exists collected_by text;

create index if not exists donations_mile_id_idx on public.donations (mile_id);
create index if not exists donations_verified_idx on public.donations (verified);

-- ---------------------------------------------------------------------------
-- sponsorship_requests
--
-- A proposed sponsorship (cash, goods, services, travel, equipment, race
-- entry, or other) submitted for review. No sponsorship is accepted, no
-- payment is collected, and no sponsor is published on this table's
-- existence alone — see the status workflow below and the "Activate Sponsor"
-- admin action, which is the only code path that inserts into public.sponsors.
-- ---------------------------------------------------------------------------
create table if not exists public.sponsorship_requests (
  id uuid primary key default gen_random_uuid(),

  -- Requester
  contact_name text not null,
  organization_name text not null,
  email text not null,
  phone text,
  website text,
  industry text,

  -- Proposal
  proposed_tier text check (
    proposed_tier in ('mile', 'supporting', 'mission', 'presenting', 'unsure')
  ),
  cash_value numeric(12, 2) check (cash_value >= 0),
  in_kind_value numeric(12, 2) check (in_kind_value >= 0),
  support_type text[] not null check (
    support_type <@ array['cash', 'goods', 'services', 'travel', 'equipment', 'race_entry', 'other']::text[]
    and array_length(support_type, 1) > 0
  ),
  description text not null,
  requested_benefits text,
  requested_mile_number integer references public.miles (mile_number),
  referral_source text,
  message text,

  -- Required acknowledgment that this is a request, not an acceptance.
  acknowledged_pending_review boolean not null check (acknowledged_pending_review = true),

  -- Status workflow — see README for the full state machine and admin flow.
  status text not null default 'submitted' check (
    status in (
      'submitted', 'under_review', 'additional_information_requested',
      'ethics_review', 'approved', 'declined', 'withdrawn', 'completed'
    )
  ),

  -- Internal vetting (never exposed to the public frontend — see RLS below).
  internal_notes text,
  organization_researched boolean not null default false,
  website_reviewed boolean not null default false,
  ownership_reviewed boolean not null default false,
  relationship_to_campaign_owner text,
  known_government_relationship boolean not null default false,
  known_doj_fbi_relationship boolean not null default false,
  government_contractor_status boolean not null default false,
  prohibited_source_concern boolean not null default false,
  official_position_concern boolean not null default false,
  ethics_consultation_required boolean not null default false,
  ethics_approval_received boolean not null default false,
  ethics_reference text,
  final_disposition text,

  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  approved_at timestamptz,
  declined_at timestamptz
);

comment on table public.sponsorship_requests is
  'Sponsorship proposals pending human review. Submitting this form is only '
  'an inquiry — see the acknowledged_pending_review constraint. Approval and '
  'sponsor activation are separate, administrator-only actions.';

create index if not exists sponsorship_requests_status_idx on public.sponsorship_requests (status);
create index if not exists sponsorship_requests_submitted_at_idx on public.sponsorship_requests (submitted_at desc);
create index if not exists sponsorship_requests_requested_mile_idx on public.sponsorship_requests (requested_mile_number);

-- ---------------------------------------------------------------------------
-- sponsorship_status_history — append-only audit trail. Never delete rows,
-- including for declined/withdrawn requests.
-- ---------------------------------------------------------------------------
create table if not exists public.sponsorship_status_history (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.sponsorship_requests (id) on delete cascade,
  previous_status text,
  new_status text not null,
  administrator text,
  note text,
  created_at timestamptz not null default now()
);

create index if not exists sponsorship_status_history_request_id_idx
  on public.sponsorship_status_history (request_id, created_at);

-- ---------------------------------------------------------------------------
-- triathlon_team_applications
--
-- Public applications to join the Triathlon Team — race and fundraise
-- under the Tri For The 22 banner (see /get-involved/triathlon-team).
-- Submitted through /api/triathlon-team using the service-role key (same
-- trust model as inquiries/sponsorship_requests below); never auto-approved
-- or published anywhere — an admin reviews every application at
-- /admin/triathlon-team and changes status by hand. Simpler than
-- sponsorship_requests deliberately: one status + one notes field, no
-- append-only history table, since this isn't gated by the same
-- ethics-review workflow.
-- ---------------------------------------------------------------------------
create table if not exists public.triathlon_team_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new', 'reviewing', 'approved', 'declined', 'waitlisted')),

  full_name text not null,
  email text not null,
  phone text not null,
  city text not null,
  state text not null,

  experience_level text not null check (
    experience_level in ('First-time triathlete', 'Sprint', 'Olympic', '70.3', 'Full IRONMAN', 'Multiple distances')
  ),
  years_in_triathlon text not null,
  preferred_distance text not null,

  registered_for_race boolean not null default false,
  race_name text,
  race_date date,
  race_distance text,
  race_location text,
  needs_race_help boolean,

  mission_reason text not null,

  fundraising_experience boolean not null default false,
  fundraising_goal text not null,

  instagram text,
  facebook text,
  strava text,
  other_social text,

  apparel_size text not null,

  -- Required acknowledgment checkboxes — see the application form. All
  -- three must be true for a submission to reach this table at all (the
  -- API route rejects an unchecked one), but stored as columns rather than
  -- assumed so an admin reviewing a record can see exactly what was agreed.
  ack_costs boolean not null,
  ack_safety boolean not null,
  ack_conduct boolean not null,

  -- Internal only — never exposed to the public frontend.
  admin_notes text
);

create index if not exists triathlon_team_applications_status_idx
  on public.triathlon_team_applications (status);
create index if not exists triathlon_team_applications_created_at_idx
  on public.triathlon_team_applications (created_at desc);

-- ---------------------------------------------------------------------------
-- sponsors
-- ---------------------------------------------------------------------------
create table if not exists public.sponsors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tier text not null check (tier in ('presenting', 'mission', 'supporting', 'mile', 'community')),
  contribution_value numeric(10, 2) check (contribution_value >= 0),
  logo_url text,
  website_url text,
  description text,
  active boolean not null default true,
  display_order integer not null default 0,
  -- Traceability back to the approved request that authorized this sponsor.
  -- Nullable because early/manually-entered sponsors may predate the
  -- sponsorship request workflow.
  sponsorship_request_id uuid references public.sponsorship_requests (id) on delete set null,
  -- Internal relationship record-keeping — never rendered on the public
  -- site. Free text, not an enum, since real-world agreement status
  -- ("verbal", "MOU signed", "expired") varies too informally for a fixed
  -- set of values. Filled in by hand via the Supabase table editor as
  -- relationships are confirmed, not by application code.
  agreement_status text,
  logo_permission boolean not null default false,
  relationship_start date,
  relationship_end date,
  associated_campaigns text[],
  -- Compliance gate, distinct from `active` (visibility toggle): a
  -- sponsor is only ever rendered publicly once this is true. See
  -- getSponsors() in src/lib/data/sponsors.ts.
  ethics_cleared boolean not null default false,
  ethics_cleared_date date,
  disclosure_text text
);

create index if not exists sponsors_active_idx on public.sponsors (active);
create index if not exists sponsors_tier_display_order_idx on public.sponsors (tier, display_order);

-- Re-run-safe for databases where public.sponsors already existed before
-- these columns were added to the create table statement above.
alter table public.sponsors add column if not exists agreement_status text;
alter table public.sponsors add column if not exists logo_permission boolean not null default false;
alter table public.sponsors add column if not exists relationship_start date;
alter table public.sponsors add column if not exists relationship_end date;
alter table public.sponsors add column if not exists associated_campaigns text[];
alter table public.sponsors add column if not exists ethics_cleared boolean not null default false;
alter table public.sponsors add column if not exists ethics_cleared_date date;
alter table public.sponsors add column if not exists disclosure_text text;
create index if not exists sponsors_sponsorship_request_id_idx on public.sponsors (sponsorship_request_id);

-- ---------------------------------------------------------------------------
-- posts
--
-- Superseded by public.journal_entries below (the "Journal" feature). Left
-- in place, untouched, rather than dropped — SEED_POSTS has always been
-- empty so there is no real data at risk, but destructive drops aren't this
-- file's convention. Safe to manually drop once confirmed no environment has
-- real rows here.
-- ---------------------------------------------------------------------------
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text not null,
  body text not null,
  image_url text,
  category text not null check (
    category in (
      'Training', 'Campaign', 'Mighty Oaks', 'Project Echelon',
      'Support', 'Race Prep', 'Milestones'
    )
  ),
  published_at timestamptz,
  featured boolean not null default false,
  published boolean not null default false,
  training_metrics jsonb
);

create index if not exists posts_published_idx on public.posts (published, published_at desc);
create index if not exists posts_slug_idx on public.posts (slug);

-- ---------------------------------------------------------------------------
-- journal_entries
--
-- The campaign Journal: articles, training logs, vlogs, photo posts, and
-- milestones. Supports a draft/scheduled/published workflow (see the RLS
-- policy below, which self-publishes a scheduled entry once scheduled_for
-- has passed — no cron/background job required). Written entirely through
-- /admin/journal via the service-role key, same trust model as every other
-- table in this file.
-- ---------------------------------------------------------------------------
create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),

  post_type text not null check (post_type in ('article', 'vlog', 'photo', 'milestone')),
  primary_category text not null check (
    primary_category in (
      'Training', 'Campaign', 'Mighty Oaks', 'Project Echelon',
      'Support', 'Race Prep', 'Milestones', '22 For the 22'
    )
  ),
  tags text[] not null default '{}',

  title text not null,
  slug text not null unique,
  summary text not null,
  -- Markdown source, rendered via react-markdown on the public post page and
  -- in the admin editor's preview pane.
  body text not null,

  status text not null default 'draft' check (status in ('draft', 'scheduled', 'published')),
  -- Set once, the first time status becomes 'published'. Never overwritten
  -- by later edits — see saveJournalEntryAction in src/app/admin/journal/actions.ts.
  published_at timestamptz,
  scheduled_for timestamptz,
  featured boolean not null default false,

  image_url text,
  -- Descriptive alt text for image_url (e.g. "Cody assembling the race bike
  -- frame on a stand"), not a restatement of the title — see
  -- src/lib/json-ld.ts's doc comments for why journal images need real,
  -- specific alt text rather than duplicating on-page copy. Null falls back
  -- to the entry title at render time (see journal-card.tsx,
  -- journal/[slug]/page.tsx) for entries saved before this column existed.
  image_alt text,
  -- [{ url, alt }, ...]. Null/omitted when there are no gallery images —
  -- never an empty array. See the "hide, don't fake" convention used
  -- throughout this file for optional media.
  gallery jsonb,

  video_url text,
  video_provider text check (video_provider is null or video_provider in ('youtube', 'vimeo')),

  -- Training log structured metrics (dedicated typed columns, not a jsonb
  -- bag, since this is a fixed known field set). Only populated fields are
  -- ever rendered — see training-metrics-panel.tsx.
  training_discipline text check (
    training_discipline is null or training_discipline in ('swim', 'bike', 'run', 'brick', 'strength', 'rest')
  ),
  training_distance numeric(6, 2),
  training_duration_minutes integer,
  training_pace text,
  training_elevation_ft integer,
  training_swim_pace text,
  training_bike_power_watts integer,
  training_avg_hr integer,
  training_rpe integer check (training_rpe is null or training_rpe between 1 and 10),
  training_phase text,

  -- Big-number layout for post_type = 'milestone'.
  milestone_kind text check (milestone_kind is null or milestone_kind in ('fundraising', 'training')),
  milestone_value text,

  -- Configurable per-post material-connection disclosure. Null = no
  -- disclosure shown. Rendered prominently near the top of the post, never
  -- buried in legal boilerplate.
  sponsor_disclosure text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists journal_entries_status_idx on public.journal_entries (status, published_at desc);
create unique index if not exists journal_entries_slug_idx on public.journal_entries (slug);
create index if not exists journal_entries_category_idx on public.journal_entries (primary_category);

-- Widen primary_category to add '22 For the 22' for databases where
-- journal_entries already existed before this value was added to the
-- create table statement above. Safe to re-run.
alter table public.journal_entries drop constraint if exists journal_entries_primary_category_check;
alter table public.journal_entries add constraint journal_entries_primary_category_check check (
  primary_category in (
    'Training', 'Campaign', 'Mighty Oaks', 'Project Echelon',
    'Support', 'Race Prep', 'Milestones', '22 For the 22'
  )
);

-- ---------------------------------------------------------------------------
-- journal_entry_partner_mentions / journal_entry_beneficiary_mentions
--
-- Opt-in mentions of public.partners rows from a journal entry (spec:
-- "Supported by [Partner]" / "This campaign supports: [Beneficiary]").
-- Two small join tables rather than one with a type column, or a uuid[]
-- column on journal_entries: real referential integrity (a removed partner
-- cleanly cascades off any mention instead of leaving a dangling id), and
-- the two footer treatments are queried independently.
-- ---------------------------------------------------------------------------
create table if not exists public.journal_entry_partner_mentions (
  journal_entry_id uuid not null references public.journal_entries (id) on delete cascade,
  partner_id uuid not null references public.partners (id) on delete cascade,
  primary key (journal_entry_id, partner_id)
);

create table if not exists public.journal_entry_beneficiary_mentions (
  journal_entry_id uuid not null references public.journal_entries (id) on delete cascade,
  partner_id uuid not null references public.partners (id) on delete cascade,
  primary key (journal_entry_id, partner_id)
);

-- ---------------------------------------------------------------------------
-- journal_comments
--
-- Visitor comments on individual journal entries. Submitted through
-- /journal/[slug] (JournalCommentForm), written via /api/journal-comments
-- using the service-role key (same trust model as every other public-form
-- table in this file), and reviewed at /admin/journal-comments before
-- becoming publicly visible — same approve-before-it's-public pattern as
-- public.messages, just scoped to a specific entry instead of one shared
-- board.
-- ---------------------------------------------------------------------------
create table if not exists public.journal_comments (
  id uuid primary key default gen_random_uuid(),
  journal_entry_id uuid not null references public.journal_entries (id) on delete cascade,
  name text not null,
  -- Collected for moderation/spam-tracing only — never shown publicly.
  email text,
  body text not null,
  approved boolean not null default false,
  submitted_at timestamptz not null default now(),
  approved_at timestamptz
);

create index if not exists journal_comments_entry_idx on public.journal_comments (journal_entry_id, submitted_at);
create index if not exists journal_comments_approved_idx on public.journal_comments (approved);

-- ---------------------------------------------------------------------------
-- training_objectives
--
-- The full benchmark ladder the athlete climbs while training toward the
-- race — not just swim/bike/run, but brick workouts, VO2 max readings,
-- hybrid strength, and overall race readiness, shown on /the-race. Managed
-- entirely via /admin/training-objectives (add/toggle/delete) — see
-- getTrainingObjectives() and the admin actions for the only write paths.
-- ---------------------------------------------------------------------------
create table if not exists public.training_objectives (
  id uuid primary key default gen_random_uuid(),
  category text not null check (
    category in ('swim', 'bike', 'run', 'brick', 'vo2max', 'strength', 'race_readiness')
  ),
  label text not null,
  display_order integer not null default 0,
  -- 'in_progress' is a real third state (a rung can be actively being
  -- worked, not just done/not-done); 'goal' marks the single terminal
  -- race-day entry under race_readiness, rendered distinctly from a
  -- checklist item.
  status text not null default 'not_started'
    check (status in ('not_started', 'in_progress', 'done', 'goal')),
  -- Optional badge shown beside the rung — "Race distance", "Stretch",
  -- "Current baseline", "Podium-track", "Two weeks ago", etc.
  tag text,
  -- Optional Historical | Current | Next | Goal display for a rung that
  -- tracks one number over time (FTP, race split) instead of a one-time
  -- completion. Free text so units/qualifiers travel with the number
  -- ("TBD" is a valid value). metric_historical is a real recorded
  -- outside result (e.g. an age-group winning split), not a target, so
  -- it's null far more often than the others. Null in all four renders as
  -- a plain checklist item, same as before these columns existed.
  metric_historical text,
  metric_current text,
  metric_next text,
  metric_goal text,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists training_objectives_category_idx
  on public.training_objectives (category, display_order);

-- ---------------------------------------------------------------------------
-- performance_snapshots
--
-- Dated, measured/platform-calculated performance numbers shown on
-- /journal's Performance Benchmarks section — swim pace, FTP and its test
-- conditions, the latest outdoor ride, VO2 max, and TrainingPeaks'
-- Fitness/Fatigue/Form. Distinct from training_objectives (a completion
-- ladder of milestones): this is a running log of actual readings, one row
-- per metric per date, so a later update inserts new rows rather than
-- overwriting history — see PerformanceSnapshotRow's doc comment in
-- src/types/database.ts for why it's normalized this way. "Latest
-- snapshot" is just every row at max(recorded_on); a future trend chart
-- for one metric is every row sharing its metric_key, ordered by
-- recorded_on.
-- ---------------------------------------------------------------------------
create table if not exists public.performance_snapshots (
  id uuid primary key default gen_random_uuid(),
  recorded_on date not null,
  category text not null check (category in ('swim', 'bike', 'run', 'ride', 'aerobic', 'trainingpeaks')),
  -- Stable machine key for grouping one metric's history over time, e.g.
  -- "bike_ftp_watts" — never change once a metric_key has history.
  metric_key text not null,
  label text not null,
  -- Free-text display value ("1:58/100 yd", "143 W") — units travel with
  -- the string, same convention as training_objectives' metric_* columns.
  value_display text not null,
  -- Parsed numeric form for future charting. Null when value_display isn't
  -- a single chartable number (e.g. a HH:MM range).
  value_numeric numeric,
  unit text,
  -- False only for category = 'trainingpeaks' — a TSS-model score, not a
  -- direct measurement, kept visually distinct on the public page.
  is_measured boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (recorded_on, metric_key)
);

create index if not exists performance_snapshots_recorded_on_idx
  on public.performance_snapshots (recorded_on desc);
create index if not exists performance_snapshots_metric_key_idx
  on public.performance_snapshots (metric_key, recorded_on);

-- ---------------------------------------------------------------------------
-- partners
-- ---------------------------------------------------------------------------
create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  -- "Why It Matters to Me": Cody's own words on the personal connection.
  -- Always real content — never a placeholder — so it's safe to show publicly.
  description text not null,
  -- "What They Do": the organization's own approved description. Nullable
  -- and hidden on the frontend until supplied — never populated with a
  -- placeholder. See PartnerCard.
  what_they_do text,
  logo_url text,
  -- Light/dark logo variants + a background hint, so a logo doesn't
  -- disappear against whatever section background it lands on. See
  -- PartnerLogo. logo_background: null (default light card) or 'dark'.
  logo_light_url text,
  logo_dark_url text,
  logo_background text check (logo_background is null or logo_background in ('light', 'dark')),
  website_url text,
  donation_url text,
  -- True when this partner's donation platform has no way to attribute a
  -- gift to this campaign on its own (e.g. a generic PayPal button) — the
  -- donor must add the campaign code by hand. False for partners like
  -- Mighty Oaks whose donation_url is already a dedicated, campaign-scoped
  -- fundraiser page. See DonationTrackingNote.
  requires_donation_note boolean not null default false,
  -- Trust signals — only ever populated once independently verified, and
  -- hidden on the frontend while null/false. Never fabricate these.
  ein text,
  nonprofit_status_verified boolean not null default false,
  active boolean not null default true,
  -- Internal relationship record-keeping — never rendered on the public
  -- site. See the matching columns on public.sponsors for the rationale
  -- (free text, not an enum; filled in by hand as relationships firm up).
  agreement_status text,
  logo_permission boolean not null default false,
  relationship_start date,
  relationship_end date,
  associated_campaigns text[],
  -- Whether this beneficiary's share of mission funds has actually been
  -- sent — distinct from getAllocationBreakdown()'s computed "amount
  -- verified as raised for this org" (derived from verified donations,
  -- never stored). Nullable/unset until an admin records a real
  -- distribution by hand; never fabricated. See partner-card.tsx.
  distribution_status text
    check (distribution_status is null or distribution_status in ('not_started', 'in_progress', 'distributed')),
  -- Actual dollars disbursed so far — may be less than the live verified-
  -- donations total while a distribution is still in progress.
  distributed_amount numeric(10, 2),
  last_distributed_at date
);

create index if not exists partners_active_idx on public.partners (active);

-- Re-run-safe for databases where public.partners already existed before
-- these columns were added to the create table statement above.
alter table public.partners add column if not exists agreement_status text;
alter table public.partners add column if not exists logo_permission boolean not null default false;
alter table public.partners add column if not exists relationship_start date;
alter table public.partners add column if not exists relationship_end date;
alter table public.partners add column if not exists associated_campaigns text[];
alter table public.partners add column if not exists logo_light_url text;
alter table public.partners add column if not exists logo_dark_url text;
alter table public.partners add column if not exists logo_background text
  check (logo_background is null or logo_background in ('light', 'dark'));
alter table public.partners add column if not exists distribution_status text;
alter table public.partners drop constraint if exists partners_distribution_status_check;
alter table public.partners add constraint partners_distribution_status_check
  check (distribution_status is null or distribution_status in ('not_started', 'in_progress', 'distributed'));
alter table public.partners add column if not exists distributed_amount numeric(10, 2);
alter table public.partners add column if not exists last_distributed_at date;

-- ---------------------------------------------------------------------------
-- mission_partners
--
-- Organizations that formally collaborate with For The 22 through
-- programming, referrals, resources, outreach, athlete support, or mission
-- amplification — distinct from public.partners (charitable beneficiaries):
-- no donation/EIN/nonprofit-verification fields, since a mission partner
-- isn't necessarily a fundraising recipient. See PartnersPage's Mission
-- Partners section.
-- ---------------------------------------------------------------------------
create table if not exists public.mission_partners (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  relationship_label text not null,
  description text not null,
  logo_url text,
  logo_light_url text,
  logo_dark_url text,
  logo_background text check (logo_background is null or logo_background in ('light', 'dark')),
  website_url text,
  support_type text,
  geographic_scope text,
  active boolean not null default true,
  display_order integer not null default 0,
  -- Internal relationship record-keeping — never rendered on the public
  -- site. See the matching columns on public.sponsors for the rationale
  -- (free text, not an enum; filled in by hand as relationships firm up).
  agreement_status text,
  logo_permission boolean not null default false,
  relationship_start date,
  relationship_end date,
  associated_campaigns text[],
  -- Stable machine key for section logic (which grid a partner renders in,
  -- which badge it gets) — relationship_label stays the free-text display
  -- string (unchanged meaning), this is what code branches on. A giveaway
  -- donor is 'giveaway-supporter' here even if relationship_label also says
  -- "Giveaway Supporter" — never inferred from relationship_label text, so
  -- a future free-text label change can't silently reclassify a partner.
  -- No 'raffle-supporter' value: this campaign cannot legally run a raffle,
  -- so every donor is a giveaway supporter, entered by free event
  -- registration — see the retire-raffle-into-giveaway migration.
  partner_type text check (
    partner_type is null or partner_type in (
      'campaign-sponsor', 'gear-partner', 'service-partner', 'print-partner',
      'accommodations-partner', 'training-partner', 'giveaway-supporter',
      'team-benefit-partner', 'athlete-affiliation'
    )
  ),
  -- Formal fair-market-value recognition level (cash + in-kind), shown on
  -- /sponsors — see MISSION_PARTNER_TIERS in src/lib/constants.ts for the
  -- public benefits copy per level. Null = not yet classified.
  tier text check (
    tier is null or tier in (
      'presenting-partner', 'mission-sponsor', 'mission-partner',
      'advocate', 'ally', 'campaign-supporter'
    )
  ),
  -- Independent functional label (e.g. "Official Bicycle Support Partner")
  -- — deliberately NOT derived from tier; a partner can have a designation
  -- with no tier (monetary classification pending), a tier with no
  -- designation, both, or neither.
  designation text
);

create index if not exists mission_partners_active_idx on public.mission_partners (active);

-- Re-run-safe for databases where public.mission_partners already existed
-- before these columns were added to the create table statement above.
alter table public.mission_partners add column if not exists agreement_status text;
alter table public.mission_partners add column if not exists logo_permission boolean not null default false;
alter table public.mission_partners add column if not exists relationship_start date;
alter table public.mission_partners add column if not exists relationship_end date;
alter table public.mission_partners add column if not exists associated_campaigns text[];
alter table public.mission_partners add column if not exists logo_light_url text;
alter table public.mission_partners add column if not exists logo_dark_url text;
alter table public.mission_partners add column if not exists logo_background text
  check (logo_background is null or logo_background in ('light', 'dark'));
alter table public.mission_partners add column if not exists partner_type text
  check (
    partner_type is null or partner_type in (
      'campaign-sponsor', 'gear-partner', 'service-partner', 'print-partner',
      'accommodations-partner', 'training-partner', 'giveaway-supporter',
      'team-benefit-partner'
    )
  );

-- Widen/narrow partner_type to its current final set: 'giveaway-supporter'
-- for 22 For the 22 prize donors, entered by free event registration —
-- this campaign cannot legally run a raffle, so 'raffle-supporter' is not
-- a valid value (see the retire-raffle-into-giveaway migration, which
-- reclassified every existing raffle-supporter row). Drop + recreate
-- rather than "add if not exists" because this modifies an existing check
-- constraint, not a new column; safe to re-run.
alter table public.mission_partners drop constraint if exists mission_partners_partner_type_check;
alter table public.mission_partners add constraint mission_partners_partner_type_check check (
  partner_type is null or partner_type in (
    'campaign-sponsor', 'gear-partner', 'service-partner', 'print-partner',
    'accommodations-partner', 'training-partner', 'giveaway-supporter',
    'team-benefit-partner'
  )
);

-- Adds 'athlete-affiliation' — the reverse relationship from every other
-- partner_type: a team/organization Cody personally represents (e.g. Blue70
-- Racing), not one materially supporting the campaign. See
-- 2026-10-14-athlete-affiliation-partner-type.sql and isCampaignPartner()
-- in src/lib/data/mission-partners.ts, which excludes this type from the
-- public "N Campaign Partners" stat and general sponsor wall the same way
-- it already excludes giveaway-supporter.
alter table public.mission_partners drop constraint if exists mission_partners_partner_type_check;
alter table public.mission_partners add constraint mission_partners_partner_type_check check (
  partner_type is null or partner_type in (
    'campaign-sponsor', 'gear-partner', 'service-partner', 'print-partner',
    'accommodations-partner', 'training-partner', 'giveaway-supporter',
    'team-benefit-partner', 'athlete-affiliation'
  )
);

-- See 2026-09-14-mission-partner-tiers.sql.
alter table public.mission_partners add column if not exists tier text;
alter table public.mission_partners add column if not exists designation text;
alter table public.mission_partners drop constraint if exists mission_partners_tier_check;
alter table public.mission_partners add constraint mission_partners_tier_check check (
  tier is null or tier in (
    'presenting-partner', 'mission-sponsor', 'mission-partner',
    'advocate', 'ally', 'campaign-supporter'
  )
);

-- ---------------------------------------------------------------------------
-- raffle_items — RETIRED, kept only so existing rows aren't destroyed.
--
-- Formerly the itemized prize-package ledger for a "Fundraiser Raffle."
-- This campaign cannot legally run a raffle, so the feature was retired:
-- every row was copied into public.giveaway_prizes (entered by free
-- 22-for-the-22 event registration, never a separate paid/ticketed
-- mechanic) and this table was emptied — see the
-- retire-raffle-into-giveaway migration. No application code reads or
-- writes this table anymore. Left in place (rather than dropped) so the
-- migration made no irreversible DDL change; safe to drop entirely in a
-- future cleanup once its history is no longer needed.
-- ---------------------------------------------------------------------------
create table if not exists public.raffle_items (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  display_order integer not null default 0,
  partner_id uuid references public.mission_partners (id) on delete set null,
  brand text not null,
  item_name text not null,
  quantity integer not null default 1,
  -- A range (e.g. "$35-40") stores both bounds; a known exact value sets
  -- both to the same number. At least one of the two is expected to be set
  -- once an item is entered, but neither is required at the DB level so a
  -- placeholder row (name/brand known, value still being confirmed) is
  -- still valid.
  retail_value_min numeric,
  retail_value_max numeric,
  image_url text,
  status text not null default 'confirmed' check (status in ('confirmed', 'received')),
  website_url text,
  donor_note text,
  featured boolean not null default false
);

create index if not exists raffle_items_display_order_idx on public.raffle_items (display_order);

-- ---------------------------------------------------------------------------
-- event_config
--
-- One row per annual instance of a recurring endurance-challenge event — the
-- first is "22 For the 22" (Nov 21-22, 2026). `series_slug` groups instances
-- of the same recurring event across years; `event_slug` is the stable
-- per-instance key the public page looks up (see getCurrentEventConfig() in
-- src/lib/data/event-config.ts, keyed off CURRENT_EVENT_SLUG in
-- src/lib/content/22-for-the-22.ts). A future year is a new row plus a
-- one-line constant bump, never an overwrite of this row. Admin-editable via
-- /admin/22-for-the-22/settings rather than hardcoded, since operational
-- fields (registration open/closed, fundraising totals, rules copy, winner
-- announcement) need to change during the live 22-hour window without a
-- redeploy.
-- ---------------------------------------------------------------------------
create table if not exists public.event_config (
  id uuid primary key default gen_random_uuid(),
  event_slug text not null unique,
  series_slug text not null default '22-for-the-22',
  event_year integer not null,
  event_name text not null default '22 For the 22',
  tagline text not null default '22 Minutes. 22 Times. One Mission.',

  -- Always compared as epoch instants (see computeEventStatus() in
  -- src/lib/22-for-the-22/event-status.ts) — never hand-rolled against
  -- "current Central Time."
  starts_at timestamptz not null,
  ends_at timestamptz not null,

  -- Manual escape hatch for the computed pre/live/complete status. Null
  -- (the normal case) means "compute from starts_at/ends_at."
  status_override text check (status_override is null or status_override in ('pre', 'live', 'complete')),

  registration_open boolean not null default true,

  merch_url text,
  donate_url text,

  -- Optional full legal rules text (markdown) — when set, overrides the
  -- hardcoded placeholder-section scaffold on /22forthe22/rules. Null until
  -- reviewed legal copy exists.
  official_rules_body text,

  winner_announcement text,

  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists event_config_series_year_idx on public.event_config (series_slug, event_year);

comment on table public.event_config is
  'Single active row per annual instance of a recurring endurance-challenge event. See getCurrentEventConfig() in src/lib/data/event-config.ts.';

-- ---------------------------------------------------------------------------
-- event_registrations
--
-- Free registration for a public.event_config instance — submitting this
-- form IS the free giveaway/sweepstakes entry (see waiver_accepted below).
-- Never publicly readable — service-role only, same trust model as
-- triathlon_team_applications. "Light" team model: no teams/team_members
-- tables — participation_type/team_name/team_captain live directly on each
-- individual registrant row.
-- ---------------------------------------------------------------------------
create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  event_id uuid not null references public.event_config (id) on delete cascade,

  -- No 'waitlisted' — this is a free, uncapped challenge, not a
  -- capacity-limited race; an admin only ever needs to exclude a bad-faith
  -- or duplicate entry, hence just confirmed/cancelled.
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),

  first_name text not null,
  last_name text not null,
  email text not null,
  city text not null,
  state text not null,
  phone text,

  participation_type text not null check (participation_type in ('solo', 'team')),
  team_name text,
  team_captain boolean not null default false,

  -- "Activities You May Use" on the registration form — widened from the
  -- original 8 values to add strength/mobility/adaptive when the event
  -- moved from continuous-endurance framing to 22 sessions of >=22 minutes
  -- each. See the 2026-09-10-22-for-the-22-session-format migration.
  disciplines text[] not null check (
    disciplines <@ array['run', 'ruck', 'ride', 'walk', 'row', 'swim', 'hike', 'strength', 'mobility', 'adaptive', 'other']::text[]
    and array_length(disciplines, 1) > 0
  ),
  discipline_other_note text,
  participation_reason text,

  -- Single checkbox does double duty as waiver/terms agreement AND giveaway
  -- entry consent — registering for the free event IS the free giveaway
  -- entry, so a second opt-in would be redundant and could imply someone
  -- could register without being entered.
  waiver_accepted boolean not null check (waiver_accepted = true),
  email_consent boolean not null default false,

  -- Admin-only override, default true — lets an admin exclude a flagged
  -- registration (bot, duplicate, fraud) from winner selection without
  -- deleting the row. Never surfaced to the public or the registrant.
  giveaway_eligible boolean not null default true,

  admin_notes text,

  constraint event_registrations_team_name_required check (
    participation_type = 'solo' or (team_name is not null and length(trim(team_name)) > 0)
  )
);

create index if not exists event_registrations_event_id_idx on public.event_registrations (event_id);
create index if not exists event_registrations_status_idx on public.event_registrations (status);
create index if not exists event_registrations_created_at_idx on public.event_registrations (created_at desc);
-- One registration per email per event instance — the API route catches the
-- resulting unique-violation (Postgres 23505) and returns a friendly
-- "already registered" message rather than a generic 500.
create unique index if not exists event_registrations_event_email_idx
  on public.event_registrations (event_id, lower(email));

-- Real, non-financial 22 For the 22 stats (participants/teams), replacing
-- the old independent event_config.fundraising_goal/amount_raised columns —
-- see getEventRegistrationStats() in src/lib/data/event-registration-stats.ts.
-- Runs as the view owner (service role), so it can read
-- event_registrations (default-deny RLS otherwise) while only ever exposing
-- an aggregate count, never a registrant's own row.
create or replace view public.event_registration_stats as
  select
    event_id,
    count(*) filter (where status = 'confirmed') as total_participants,
    count(distinct team_name) filter (where status = 'confirmed' and participation_type = 'team') as team_count
  from public.event_registrations
  group by event_id;

grant select on public.event_registration_stats to anon, authenticated;

-- ---------------------------------------------------------------------------
-- event_activity_log
--
-- The "Current Movement" module on the live event page — a simple
-- admin-editable ordered log ("Hour 1: Run", "Hour 4: Ruck"), managed at
-- /admin/22-for-the-22/activity-log.
-- ---------------------------------------------------------------------------
create table if not exists public.event_activity_log (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.event_config (id) on delete cascade,
  created_at timestamptz not null default now(),
  logged_at timestamptz not null default now(),
  hour_label text not null,
  activity_label text not null,
  note text,
  display_order integer not null default 0
);

create index if not exists event_activity_log_event_id_idx on public.event_activity_log (event_id, display_order);

-- ---------------------------------------------------------------------------
-- live_events / live_performers / live_auction_items
--
-- "For The 22: Live" — a recurring benefit concert series, one row per
-- concert date (same "row per instance" shape as event_config, but a
-- genuinely separate series — see src/lib/data/live-events.ts). Sponsors for
-- a given show are mission_partners rows tagged "live" in
-- associated_campaigns (same reuse pattern 22 For the 22 already uses for
-- "22-for-the-22" — see src/app/22forthe22/page.tsx's giveawaySupporters),
-- not a separate sponsor table. Written entirely through /admin/live via the
-- service-role key, same trust model as every other table in this file.
-- ---------------------------------------------------------------------------
create table if not exists public.live_events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  tagline text,
  venue_name text,
  venue_city text,
  venue_state text,
  starts_at timestamptz,
  ends_at timestamptz,
  -- Markdown source, rendered the same way journal_entries.body is.
  description text,
  hero_image_url text,
  ticket_url text,
  -- Unpublished rows exist so an admin can draft a show before announcing it
  -- — see the "hide, don't fake" convention: /campaigns/live/events renders
  -- a real EmptyState while this is empty or every row unpublished, never
  -- fabricated event copy.
  published boolean not null default false,
  display_order integer not null default 0,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create unique index if not exists live_events_slug_idx on public.live_events (slug);
create index if not exists live_events_published_idx on public.live_events (published, starts_at);

create table if not exists public.live_performers (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.live_events (id) on delete cascade,
  name text not null,
  -- e.g. "Headliner", "Support" — free text, not an enum, since billing
  -- language varies show to show.
  billing text,
  bio text,
  image_url text,
  display_order integer not null default 0
);

create index if not exists live_performers_event_id_idx on public.live_performers (event_id, display_order);

create table if not exists public.live_auction_items (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.live_events (id) on delete cascade,
  title text not null,
  description text,
  image_url text,
  starting_bid numeric(10, 2),
  -- External bidding platform link — same "no in-app payment processing"
  -- model as partners.donation_url elsewhere in this file.
  bidding_url text,
  status text not null default 'open' check (status in ('open', 'closed')),
  display_order integer not null default 0
);

create index if not exists live_auction_items_event_id_idx on public.live_auction_items (event_id, display_order);

-- ---------------------------------------------------------------------------
-- giveaway_prizes
--
-- Prize catalog for the 22 For the 22 giveaway/sweepstakes — every donated
-- prize lives here, entered by free 22-for-the-22 event registration; this
-- campaign cannot legally run a raffle, so there is no separate
-- paid/ticketed prize mechanic (see the now-retired raffle_items table).
-- No purchase or donation necessary — see NO_PURCHASE_NECESSARY_DISCLOSURE.
-- `partner_id` links to a donor's mission_partners row (partner_type
-- 'giveaway-supporter'). Section totals are always computed from this
-- table, never hand-typed — see getGiveawaySummary().
-- ---------------------------------------------------------------------------
create table if not exists public.giveaway_prizes (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.event_config (id) on delete cascade,
  created_at timestamptz not null default now(),
  display_order integer not null default 0,
  partner_id uuid references public.mission_partners (id) on delete set null,
  brand text not null,
  prize_name text not null,
  quantity integer not null default 1,
  winner_count integer not null default 1 check (winner_count > 0),
  retail_value_min numeric,
  retail_value_max numeric,
  image_url text,
  status text not null default 'confirmed' check (status in ('confirmed', 'received')),
  website_url text,
  donor_note text,
  featured boolean not null default false
);

create index if not exists giveaway_prizes_event_id_idx on public.giveaway_prizes (event_id, display_order);

-- ---------------------------------------------------------------------------
-- inquiries
-- ---------------------------------------------------------------------------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  organization text,
  email text not null,
  phone text,
  website text,
  -- /contact topics, /get-involved volunteer categories, and /roots
  -- (ROOTS For The 22) inquiries share this table — must match
  -- INQUIRY_INTERESTS in src/lib/validation/inquiry.ts. Retired values stay
  -- so historical rows remain valid. Existing databases: see
  -- 2026-12-08-inquiries-interest-check.sql and
  -- 2026-12-08-inquiries-volunteer-interest.sql.
  interest text not null constraint inquiries_interest_check check (
    interest in (
      'Media', 'General Question', 'Mission Partnership', 'Sponsorship', 'In-Kind Support', 'Other',
      'Race Crew', 'Campaign Tent', 'Cheer Squad', 'Social Media Team', 'Invite For The 22',
      'ROOTS: School or District', 'ROOTS: Educator or Counselor', 'ROOTS: Community Organization',
      'ROOTS: Family', 'ROOTS: Partnership',
      'Volunteer',
      'Corporate Sponsor', 'Mile Sponsor', 'In-Kind Sponsor', 'Community Partner',
      'Veteran Athlete', 'First Responder Athlete', 'Civilian Supporter', 'Local Chapter/Event Interest',
      'Beneficiary Organization', 'Community Collaboration'
    )
  ),
  message text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists inquiries_status_idx on public.inquiries (status);

-- ---------------------------------------------------------------------------
-- email_subscribers
--
-- "Follow the Road to 70.3" signups. This table is just a durable capture
-- point — not bulk-email infrastructure. `synced_to_provider` tracks
-- whether a real email provider (not yet chosen) has picked it up; see
-- src/lib/email-list.ts.
-- ---------------------------------------------------------------------------
create table if not exists public.email_subscribers (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  email text not null unique,
  synced_to_provider boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists email_subscribers_synced_idx on public.email_subscribers (synced_to_provider);

-- ---------------------------------------------------------------------------
-- messages
--
-- Short public messages of encouragement/support for the athlete — a
-- visitor "cheer board", not a fundraising or sponsorship mechanism, so it
-- doesn't carry the ethics-review machinery sponsorship_requests does.
-- Submitted through /messages, written via /api/messages using the
-- service-role key (same trust model as every other table in this file),
-- and reviewed at /admin/messages before becoming publicly visible — see
-- `approved` below.
-- ---------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  -- Hides the name on the public board while still keeping it recorded for
  -- moderation/spam-tracing — same idea as donations.anonymous.
  anonymous boolean not null default false,
  message text not null,
  approved boolean not null default false,
  submitted_at timestamptz not null default now(),
  approved_at timestamptz
);

create index if not exists messages_approved_idx on public.messages (approved);
create index if not exists messages_submitted_at_idx on public.messages (submitted_at desc);

-- ---------------------------------------------------------------------------
-- whoop_tokens
--
-- Singleton row holding the athlete's own WHOOP OAuth tokens, used to
-- display a public "latest training" snapshot. This is the athlete
-- connecting their own account (via /admin/whoop) — not visitor data.
-- Tokens are never sent to the browser; only the derived, public-safe
-- snapshot (recovery/sleep/strain numbers, recent workouts) is rendered.
-- ---------------------------------------------------------------------------
create table if not exists public.whoop_tokens (
  id uuid primary key default gen_random_uuid(),
  whoop_user_id text not null,
  access_token text not null,
  refresh_token text not null,
  scope text not null,
  expires_at timestamptz not null,
  connected_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.whoop_tokens is
  'Single row expected. Refresh tokens rotate on every use — always persist '
  'the new refresh_token returned alongside a refreshed access_token.';

-- ---------------------------------------------------------------------------
-- strava_tokens
--
-- Singleton row holding the athlete's own Strava OAuth tokens, used to
-- display a public "recent activity" feed on /journal. Same pattern as
-- whoop_tokens above — the athlete connecting their own account (via
-- /admin/strava), not visitor data. Tokens are never sent to the browser;
-- only the derived, public-safe snapshot (recent activity name/type/
-- distance/time) is rendered.
-- ---------------------------------------------------------------------------
create table if not exists public.strava_tokens (
  id uuid primary key default gen_random_uuid(),
  strava_athlete_id text not null,
  access_token text not null,
  refresh_token text not null,
  scope text not null,
  expires_at timestamptz not null,
  connected_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.strava_tokens is
  'Single row expected. Refresh tokens rotate on every use — always persist '
  'the new refresh_token returned alongside a refreshed access_token.';

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
-- MVP model: campaign content is public-read; writes go through the
-- service-role key (admin tooling / Supabase Studio / SQL) rather than
-- client-issued RLS policies. The inquiries table has NO public policies at
-- all — it's written only by the /api/inquiries route using the service-role
-- key server-side, and read only by admin server code after an auth check.
-- See README for the plan to add role-scoped authenticated-write policies
-- once real admin accounts exist.

alter table public.campaign enable row level security;
alter table public.miles enable row level security;
alter table public.donations enable row level security;
alter table public.sponsors enable row level security;
alter table public.posts enable row level security;
alter table public.journal_entries enable row level security;
alter table public.journal_entry_partner_mentions enable row level security;
alter table public.journal_entry_beneficiary_mentions enable row level security;
alter table public.journal_comments enable row level security;
alter table public.partners enable row level security;
alter table public.mission_partners enable row level security;
alter table public.raffle_items enable row level security;
alter table public.training_objectives enable row level security;
alter table public.performance_snapshots enable row level security;
alter table public.inquiries enable row level security;
alter table public.triathlon_team_applications enable row level security;
alter table public.sponsorship_requests enable row level security;
alter table public.sponsorship_status_history enable row level security;
alter table public.whoop_tokens enable row level security;
alter table public.strava_tokens enable row level security;
alter table public.email_subscribers enable row level security;
alter table public.messages enable row level security;
alter table public.event_config enable row level security;
alter table public.event_registrations enable row level security;
alter table public.event_activity_log enable row level security;
alter table public.live_events enable row level security;
alter table public.live_performers enable row level security;
alter table public.live_auction_items enable row level security;
alter table public.giveaway_prizes enable row level security;

drop policy if exists "campaign is publicly readable" on public.campaign;
create policy "campaign is publicly readable"
  on public.campaign for select
  to anon, authenticated
  using (true);

drop policy if exists "miles are publicly readable" on public.miles;
create policy "miles are publicly readable"
  on public.miles for select
  to anon, authenticated
  using (true);

drop policy if exists "verified donations are publicly readable" on public.donations;
create policy "verified donations are publicly readable"
  on public.donations for select
  to anon, authenticated
  using (verified = true);

-- RLS above is row-level only — it doesn't stop anon/authenticated from
-- selecting every column of a row it can see. donor_email is collected only
-- for admin-side cumulative-giving tier lookups (src/lib/donor-tiers.ts) and
-- must never be readable by the anon key, which is a public, client-exposed
-- credential. Explicit column grants close that off at the database level,
-- independent of what any application query asks for.
revoke select on public.donations from anon, authenticated;
grant select (
  id, mile_id, donor_name, amount, organization_benefited, anonymous,
  dedication_type, dedication_name, dedication_message, dedication_branch,
  dedication_public, date, external_reference, verified, created_at
) on public.donations to anon, authenticated;

drop policy if exists "active sponsors are publicly readable" on public.sponsors;
create policy "active sponsors are publicly readable"
  on public.sponsors for select
  to anon, authenticated
  using (active = true);

drop policy if exists "published posts are publicly readable" on public.posts;
create policy "published posts are publicly readable"
  on public.posts for select
  to anon, authenticated
  using (published = true);

-- A scheduled entry self-publishes the moment anyone reads past its
-- scheduled_for time — no cron/background job needed to flip the status.
drop policy if exists "published journal entries are publicly readable" on public.journal_entries;
create policy "published journal entries are publicly readable"
  on public.journal_entries for select
  to anon, authenticated
  using (status = 'published' or (status = 'scheduled' and scheduled_for <= now()));

drop policy if exists "journal entry partner mentions are publicly readable" on public.journal_entry_partner_mentions;
create policy "journal entry partner mentions are publicly readable"
  on public.journal_entry_partner_mentions for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.journal_entries je
      where je.id = journal_entry_id and je.status = 'published'
    )
  );

drop policy if exists "journal entry beneficiary mentions are publicly readable" on public.journal_entry_beneficiary_mentions;
create policy "journal entry beneficiary mentions are publicly readable"
  on public.journal_entry_beneficiary_mentions for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.journal_entries je
      where je.id = journal_entry_id and je.status = 'published'
    )
  );

drop policy if exists "active partners are publicly readable" on public.partners;
create policy "active partners are publicly readable"
  on public.partners for select
  to anon, authenticated
  using (active = true);

drop policy if exists "active mission partners are publicly readable" on public.mission_partners;
create policy "active mission partners are publicly readable"
  on public.mission_partners for select
  to anon, authenticated
  using (active = true);

-- public.raffle_items is retired and empty (see its own comment above) —
-- left with a harmless public-select policy rather than removed, since
-- the table itself was left in place too.
drop policy if exists "raffle items are publicly readable" on public.raffle_items;
create policy "raffle items are publicly readable"
  on public.raffle_items for select
  to anon, authenticated
  using (true);

drop policy if exists "training objectives are publicly readable" on public.training_objectives;
create policy "training objectives are publicly readable"
  on public.training_objectives for select
  to anon, authenticated
  using (true);
-- No insert/update/delete policy on public.training_objectives: only
-- requireAdminUser() + createAdminClient() (via /admin/training-objectives)
-- mutates this table.

drop policy if exists "performance snapshots are publicly readable" on public.performance_snapshots;
create policy "performance snapshots are publicly readable"
  on public.performance_snapshots for select
  to anon, authenticated
  using (true);
-- No insert/update/delete policy on public.performance_snapshots: written
-- only via the service-role client, same trust model as every other table
-- in this file.

-- No policies on public.inquiries: default-deny for anon/authenticated.
-- Only the service-role key (which bypasses RLS) can read or write it.

-- No policies on public.triathlon_team_applications: default-deny for
-- anon/authenticated, including status and admin_notes. The public
-- application form submits through /api/triathlon-team using the
-- service-role key; every read (the /admin/triathlon-team queue) goes
-- through requireAdminUser() + createAdminClient() the same way.

-- No policies on public.sponsorship_requests or public.sponsorship_status_history:
-- default-deny for anon/authenticated, including internal_notes and every
-- vetting field. Submissions are written by /api/sponsorship-requests and
-- reviewed/updated by /admin/sponsorships, both using the service-role key
-- server-side after an authenticated-session check — never via client-issued
-- RLS grants. This is also what makes "no automatic acceptance" structural
-- rather than just a UI convention: there is no public write path to
-- public.sponsors other than the admin "Activate Sponsor" action.

-- No policies on public.whoop_tokens or public.strava_tokens: default-deny
-- for anon/authenticated. OAuth tokens never reach the browser or a public
-- query — only server-side code using the service-role key reads/writes
-- these tables (the OAuth callback routes, the admin connect/disconnect
-- actions, and the training-snapshot fetchers that derive the public-safe
-- display data).

-- No policies on public.email_subscribers: default-deny for anon/authenticated.
-- Signups are written by /api/subscribe using the service-role key
-- server-side, same pattern as inquiries/sponsorship_requests — never a
-- client-issued insert policy.

drop policy if exists "approved messages are publicly readable" on public.messages;
create policy "approved messages are publicly readable"
  on public.messages for select
  to anon, authenticated
  using (approved = true);

-- No insert policy on public.messages: submissions are written by
-- /api/messages using the service-role key, same pattern as
-- inquiries/donations/email_subscribers — never a client-issued insert
-- policy. Moderation (approve/delete) happens at /admin/messages.

drop policy if exists "approved journal comments are publicly readable" on public.journal_comments;
create policy "approved journal comments are publicly readable"
  on public.journal_comments for select
  to anon, authenticated
  using (approved = true);

-- No insert policy on public.journal_comments: submissions are written by
-- /api/journal-comments using the service-role key, same pattern as
-- public.messages. Moderation (approve/delete) happens at
-- /admin/journal-comments.

drop policy if exists "event config is publicly readable" on public.event_config;
create policy "event config is publicly readable"
  on public.event_config for select
  to anon, authenticated
  using (true);

drop policy if exists "published live events are publicly readable" on public.live_events;
create policy "published live events are publicly readable"
  on public.live_events for select
  to anon, authenticated
  using (published = true);

drop policy if exists "performers for published live events are publicly readable" on public.live_performers;
create policy "performers for published live events are publicly readable"
  on public.live_performers for select
  to anon, authenticated
  using (exists (select 1 from public.live_events e where e.id = event_id and e.published = true));

drop policy if exists "auction items for published live events are publicly readable" on public.live_auction_items;
create policy "auction items for published live events are publicly readable"
  on public.live_auction_items for select
  to anon, authenticated
  using (exists (select 1 from public.live_events e where e.id = event_id and e.published = true));

drop policy if exists "event activity log is publicly readable" on public.event_activity_log;
create policy "event activity log is publicly readable"
  on public.event_activity_log for select
  to anon, authenticated
  using (true);

drop policy if exists "giveaway prizes are publicly readable" on public.giveaway_prizes;
create policy "giveaway prizes are publicly readable"
  on public.giveaway_prizes for select
  to anon, authenticated
  using (true);
-- No insert/update/delete policy on any of the three above — written only
-- via /admin/22-for-the-22 using the service-role client, same trust model
-- as raffle_items/mission_partners.

-- No policies on public.event_registrations: default-deny for
-- anon/authenticated, including status and admin_notes — identical trust
-- model to public.triathlon_team_applications. The public registration form
-- submits through /api/22-for-the-22/register using the service-role key;
-- every read (/admin/22-for-the-22) goes through requireAdminUser() +
-- createAdminClient().

-- =============================================================================
-- For the 22 (app.forthe22.org) — participant platform
--
-- Everything below is a genuinely different trust model from the rest of
-- this file: real per-user Row Level Security (auth.uid()-scoped policies),
-- not "public-read, service-role-write." This is the schema backing the
-- installable participant app — accounts, event registration inside the
-- app (distinct from the anonymous public.event_registrations form above),
-- session logging, and milestones. "22 For the 22" is represented as one
-- row in public.events, not hardcoded — see events.challenge_type/
-- required_sessions/minimum_session_minutes/minimum_total_minutes, so a
-- future event (a different session count, a distance challenge, etc.)
-- is a new row and new challenge_type value, never a schema change.
--
-- public.mission_partners (already public-read above) doubles as this
-- app's "supporters" list — no separate table. app.forthe22.org queries it
-- the same way the marketing site does.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- profiles
--
-- One row per Supabase Auth user, id = auth.users.id directly (Supabase's
-- standard pattern) rather than a separate surrogate id + user_id pair —
-- auto-created by the handle_new_user() trigger below the instant a user
-- signs up, so the app never has to handle "authenticated but no profile
-- yet." Visibility is participant-controlled and defaults to the most
-- private option; email/phone are intentionally NOT columns here (they
-- live on auth.users, which RLS never exposes to other users — see the
-- policies below) so there's no risk of accidentally selecting them into
-- a public/participants-only read.
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  first_name text not null,
  last_name text not null,
  city text,
  state text,
  phone text,
  bio text,
  avatar_url text,
  visibility text not null default 'private' check (visibility in ('private', 'participants_only', 'public')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is
  'One row per app.forthe22.org participant account, id = auth.users.id. Auto-created by handle_new_user().';

-- ---------------------------------------------------------------------------
-- handle_new_user — auto-provisions a profiles row the instant someone
-- signs up, reading first_name/last_name/city/state/phone out of the
-- signUp() call's options.data (user_metadata). security definer so it can
-- write to public.profiles despite running as part of an auth.users insert
-- the new user's own role has no direct grant on — same idiom as every
-- Supabase project that auto-creates a profile row this way.
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, first_name, last_name, city, state, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'first_name', ''),
    coalesce(new.raw_user_meta_data ->> 'last_name', ''),
    new.raw_user_meta_data ->> 'city',
    new.raw_user_meta_data ->> 'state',
    new.raw_user_meta_data ->> 'phone'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- events
--
-- The app's own challenge-engine event catalog — distinct from
-- public.event_config above, which drives the public marketing page's
-- copy/fundraising-goal/rules override. This table is what the app
-- registers/tracks progress against. challenge_type is deliberately
-- open-ended (see the future-types comment on its check constraint) so
-- adding a new kind of challenge later is a new row, not a migration.
-- ---------------------------------------------------------------------------
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  series_slug text,
  event_year integer,
  name text not null,
  short_name text,
  description text,
  hero_image text,

  -- The physical event window (participants may complete sessions any time
  -- in here) — kept independently configurable from the sweepstakes
  -- registration-close time on public.event_config, which is a *different*
  -- date. Never assume these two are the same instant.
  start_at timestamptz not null,
  end_at timestamptz not null,
  registration_open_at timestamptz,
  registration_close_at timestamptz,

  status text not null default 'draft' check (status in ('draft', 'open', 'active', 'complete', 'archived')),

  -- 'session_count' is the only type actually implemented in MVP (22 For
  -- the 22) — 'distance', 'duration', 'fundraising', 'multi_day', 'team',
  -- 'race', 'recurring' are reserved for later challenge types per the
  -- future-proofing requirement; the app must not hardcode logic assuming
  -- 'session_count' is the only value that will ever exist.
  event_type text not null default 'session_count' check (
    event_type in ('session_count', 'distance', 'duration', 'fundraising', 'multi_day', 'team', 'race', 'recurring')
  ),

  required_sessions integer,
  minimum_session_minutes integer,
  minimum_total_minutes integer,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists events_slug_idx on public.events (slug);
create index if not exists events_series_year_idx on public.events (series_slug, event_year);

comment on table public.events is
  'The app''s challenge-engine event catalog. "22 For the 22" is a row here (challenge_type=session_count), not hardcoded logic.';

-- ---------------------------------------------------------------------------
-- registrations
--
-- A participant's registration for an app event. Distinct from the public,
-- anonymous public.event_registrations table (the sweepstakes-entry form on
-- the marketing site) — linked_event_registration_id optionally connects
-- the two once a participant's verified account email is matched against a
-- pre-existing anonymous registration (see the "link my registration"
-- flow), but an app registration never itself grants or affects giveaway
-- eligibility — that stays entirely governed by public.event_registrations
-- and the Official Rules.
-- ---------------------------------------------------------------------------
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,

  registration_type text not null default 'solo' check (registration_type in ('solo', 'team')),
  team_name text,

  waiver_version text,
  waiver_accepted_at timestamptz,

  -- Set once, the first time a matching public.event_registrations row is
  -- found for this user's verified email — see 22ForTheApp's link flow.
  -- Never set from an unverified name match.
  linked_event_registration_id uuid references public.event_registrations (id) on delete set null,

  created_at timestamptz not null default now(),

  constraint registrations_team_name_required check (
    registration_type = 'solo' or (team_name is not null and length(trim(team_name)) > 0)
  )
);

create unique index if not exists registrations_event_user_idx on public.registrations (event_id, user_id);
create index if not exists registrations_user_id_idx on public.registrations (user_id);

-- ---------------------------------------------------------------------------
-- activities
--
-- One row per logged movement session. Every stored row already satisfies
-- its event's minimum-session-minutes requirement — enforced by the
-- inserting API route's Zod validation (event-configurable, so it can't
-- live as a fixed table-level check), not just this table's basic sanity
-- floor. "Only one completion credit per recorded session, never split a
-- longer session into multiple credits" (per the session-logging spec) is
-- structural here: session count toward a challenge is simply
-- count(activities), regardless of how long any individual row is.
-- ---------------------------------------------------------------------------
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null references public.registrations (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  event_id uuid not null references public.events (id) on delete cascade,

  activity_type text not null check (
    activity_type in ('run', 'ruck', 'ride', 'walk', 'row', 'swim', 'hike', 'strength', 'mobility', 'adaptive', 'other')
  ),
  duration_minutes integer not null check (duration_minutes > 0),
  distance numeric,
  distance_unit text check (distance_unit is null or distance_unit in ('miles', 'kilometers', 'yards', 'meters')),
  activity_date date not null,
  started_at time,
  notes text,
  photo_url text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists activities_user_event_idx on public.activities (user_id, event_id);
create index if not exists activities_registration_id_idx on public.activities (registration_id);

-- ---------------------------------------------------------------------------
-- milestones
--
-- Global reference data — the thresholds/copy/share-template for one
-- event's milestone states (1, 5, 11, 17, 22 sessions for 22 For the 22).
-- Public-read, admin-managed, same trust model as giveaway_prizes.
-- ---------------------------------------------------------------------------
create table if not exists public.milestones (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  threshold integer not null,
  title text not null,
  message text not null,
  share_template text,
  display_order integer not null default 0
);

create index if not exists milestones_event_id_idx on public.milestones (event_id, display_order);
create unique index if not exists milestones_event_threshold_idx on public.milestones (event_id, threshold);

-- ---------------------------------------------------------------------------
-- milestone_completions
--
-- Written exclusively by the handle_activity_milestone_check() trigger
-- below (security definer), never by a client-facing insert policy — a
-- participant reporting they "hit" a milestone must be backed by an actual
-- qualifying-session count, not a value the client could fabricate.
-- ---------------------------------------------------------------------------
create table if not exists public.milestone_completions (
  id uuid primary key default gen_random_uuid(),
  milestone_id uuid not null references public.milestones (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  registration_id uuid not null references public.registrations (id) on delete cascade,
  completed_at timestamptz not null default now()
);

create unique index if not exists milestone_completions_unique_idx on public.milestone_completions (milestone_id, user_id);
create index if not exists milestone_completions_user_id_idx on public.milestone_completions (user_id);

-- ---------------------------------------------------------------------------
-- handle_activity_milestone_check — after each activity insert, counts the
-- user's qualifying sessions for that event and inserts a
-- milestone_completions row for any threshold newly reached that doesn't
-- already have one. security definer for the same reason as
-- handle_new_user() — a participant has no direct insert grant on
-- milestone_completions.
-- ---------------------------------------------------------------------------
create or replace function public.handle_activity_milestone_check()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  session_count integer;
  reg_id uuid;
begin
  select count(*) into session_count
  from public.activities
  where user_id = new.user_id and event_id = new.event_id;

  select id into reg_id
  from public.registrations
  where user_id = new.user_id and event_id = new.event_id
  limit 1;

  if reg_id is null then
    return new;
  end if;

  insert into public.milestone_completions (milestone_id, user_id, registration_id)
  select m.id, new.user_id, reg_id
  from public.milestones m
  where m.event_id = new.event_id and m.threshold <= session_count
  on conflict (milestone_id, user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_activity_milestone_check on public.activities;
create trigger on_activity_milestone_check
  after insert on public.activities
  for each row execute function public.handle_activity_milestone_check();

-- ---------------------------------------------------------------------------
-- notifications
--
-- In-app notification records — no push/email delivery mechanism yet (see
-- src/lib/notifications.ts's "TODO: not yet delivered" pattern for how
-- this codebase handles that gap elsewhere). Written server-side only; a
-- participant may read and mark their own as read, never insert.
-- ---------------------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  type text not null,
  title text not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists notifications_user_id_idx on public.notifications (user_id, created_at desc);

-- ---------------------------------------------------------------------------
-- For the 22 app — Row Level Security
--
-- Real per-user policies (auth.uid()-scoped), not the public-read/
-- Structured source of truth for progressive resource enrichment.
create table if not exists public.resource_records (
  id uuid primary key default gen_random_uuid(),
  resource_key text not null unique,
  name text not null,
  url text not null,
  description text not null,
  organization_type text check (organization_type in ('nonprofit','government','commercial','peer-community','education','other')),
  verification_status text not null default 'pending-review' check (verification_status in ('verified','reviewed','community-recommended','pending-review','information-incomplete')),
  why_included text,
  need_category_ids text[] not null default '{}',
  audience_tags text[] not null default '{}',
  situational_tags text[] not null default '{}',
  service_tags text[] not null default '{}',
  service_type text,
  delivery_methods text[] not null default '{}',
  application_status text not null default 'unknown' check (application_status in ('open','closed','scheduled','ongoing','unknown')),
  review_due date,
  verification_url text check (verification_url is null or verification_url ~ '^https://'),
  cost text not null,
  geographic_scope text not null,
  state text,
  crisis_resource boolean not null default false,
  crisis_audience text check (crisis_audience is null or crisis_audience in ('veterans','first-responders','general')),
  phone text,
  text_contact text,
  hours text,
  veteran_led boolean,
  first_responder_led boolean,
  faith_based boolean,
  faith_affiliation_source text check (faith_affiliation_source is null or faith_affiliation_source ~ '^https://'),
  peer_led boolean,
  virtual_available boolean,
  in_person_available boolean,
  self_referral boolean,
  employer_involvement_required boolean,
  anonymous_initial_contact boolean,
  outside_agency_provider boolean,
  insurance_required boolean,
  referral_required boolean,
  application_required boolean,
  documentation_required boolean,
  confidentiality_policy_url text,
  eligibility text,
  availability text,
  is_active boolean not null default false,
  last_verified_at date,
  verification_source text,
  verification_notes text,
  last_contact_attempt_at date,
  reviewer_id uuid references auth.users(id) on delete set null,
  needs_re_review boolean not null default false,
  broken_link boolean not null default false,
  community_complaint boolean not null default false,
  organization_response text,
  organization_confirmed_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists resource_records_active_idx on public.resource_records (is_active) where is_active;
create index if not exists resource_records_state_idx on public.resource_records (state) where is_active;
create index if not exists resource_records_need_categories_idx on public.resource_records using gin (need_category_ids);
create index if not exists resource_records_audience_tags_idx on public.resource_records using gin (audience_tags);
create index if not exists resource_records_situational_tags_idx on public.resource_records using gin (situational_tags);
create index if not exists resource_records_service_tags_idx on public.resource_records using gin (service_tags);

alter table public.resource_records enable row level security;
drop policy if exists "active resource records are publicly readable" on public.resource_records;
create policy "active resource records are publicly readable" on public.resource_records for select to anon, authenticated using (is_active);
revoke all on table public.resource_records from anon, authenticated;
grant select on table public.resource_records to anon, authenticated;

-- Veteran Ops Watch overlap (kept current by the monthly VOW sync; see
-- 2026-12-09-resource-records-vow-overlap.sql and scripts/sync-vow-overlap.ts).
alter table public.resource_records add column if not exists vow_slug text;
alter table public.resource_records add column if not exists vow_matched_at timestamptz;

-- service-role-write model used throughout the rest of this file.
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.events enable row level security;
alter table public.registrations enable row level security;
alter table public.activities enable row level security;
alter table public.milestones enable row level security;
alter table public.milestone_completions enable row level security;
alter table public.notifications enable row level security;

drop policy if exists "users can read their own profile" on public.profiles;
create policy "users can read their own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "participants-only profiles are readable by any authenticated user" on public.profiles;
create policy "participants-only profiles are readable by any authenticated user"
  on public.profiles for select
  to authenticated
  using (visibility = 'participants_only');

drop policy if exists "public profiles are readable by anyone" on public.profiles;
create policy "public profiles are readable by anyone"
  on public.profiles for select
  to anon, authenticated
  using (visibility = 'public');

drop policy if exists "users can update their own profile" on public.profiles;
create policy "users can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);
-- No insert policy on public.profiles: rows are created only by the
-- handle_new_user() trigger (security definer), never client-inserted.
-- No delete policy: profile rows are removed via the auth.users cascade
-- when an account is deleted, not directly.

drop policy if exists "events are publicly readable" on public.events;
create policy "events are publicly readable"
  on public.events for select
  to anon, authenticated
  using (true);
-- No insert/update/delete policy on public.events: managed only via the
-- admin app using the service-role client.

drop policy if exists "users can read their own registrations" on public.registrations;
create policy "users can read their own registrations"
  on public.registrations for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "users can create their own registrations" on public.registrations;
create policy "users can create their own registrations"
  on public.registrations for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "users can update their own registrations" on public.registrations;
create policy "users can update their own registrations"
  on public.registrations for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "users can read their own activities" on public.activities;
create policy "users can read their own activities"
  on public.activities for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "users can create their own activities" on public.activities;
create policy "users can create their own activities"
  on public.activities for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "users can update their own activities" on public.activities;
create policy "users can update their own activities"
  on public.activities for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "users can delete their own activities" on public.activities;
create policy "users can delete their own activities"
  on public.activities for delete
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "milestones are publicly readable" on public.milestones;
create policy "milestones are publicly readable"
  on public.milestones for select
  to anon, authenticated
  using (true);

drop policy if exists "users can read their own milestone completions" on public.milestone_completions;
create policy "users can read their own milestone completions"
  on public.milestone_completions for select
  to authenticated
  using (auth.uid() = user_id);
-- No insert/update/delete policy on public.milestone_completions: written
-- exclusively by the handle_activity_milestone_check() trigger.

drop policy if exists "users can read their own notifications" on public.notifications;
create policy "users can read their own notifications"
  on public.notifications for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "users can mark their own notifications read" on public.notifications;
create policy "users can mark their own notifications read"
  on public.notifications for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
-- No insert policy on public.notifications: written server-side only, once
-- a real delivery mechanism exists (see this table's own comment above).

+-- Human navigation requests and private resource outcome feedback.
create table if not exists public.resource_navigation_requests (
  id uuid primary key default gen_random_uuid(),
  seeking_for text not null, population text not null, state text, need text not null,
  priorities text, privacy_concerns text, avoid text, email text not null,
  status text not null default 'new' check (status in ('new','in-progress','resolved','closed')),
  admin_notes text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.resource_feedback (
  id uuid primary key default gen_random_uuid(), resource_name text not null, helpful boolean not null,
  contacted text not null check (contacted in ('yes','not-yet','prefer-not-to-say')),
  connection text not null check (connection in ('yes','no','waiting','prefer-not-to-say','not-applicable')),
  note text, reviewed boolean not null default false, created_at timestamptz not null default now()
);
create index if not exists resource_navigation_requests_status_idx on public.resource_navigation_requests (status, created_at desc);
create index if not exists resource_feedback_reviewed_idx on public.resource_feedback (reviewed, created_at desc);
alter table public.resource_navigation_requests enable row level security;
alter table public.resource_feedback enable row level security;
revoke all on table public.resource_navigation_requests from anon, authenticated;
revoke all on table public.resource_feedback from anon, authenticated;


-- ===========================================================================
-- Voices For The 22 talent portal — mirrored from supabase/2026-11-19-voices-talent-portal.sql
-- ===========================================================================
-- ===========================================================================
-- Voices For The 22 — talent participation portal
--
-- Apply by hand (SQL Editor or `supabase db query`), like every other dated
-- file in this folder. Idempotent: safe to re-run. Mirrored into schema.sql.
--
-- Trust model (same as inquiries/triathlon_team_applications):
--   * RLS is enabled with NO anon/authenticated policies on every table
--     except voices_publications, which anon may read only when a row is
--     published and its go-live time has passed — and even then only the
--     public columns granted below. Everything else is service-role only,
--     reached through /api/voices/* (public submissions) and /admin/voices
--     (requireAdminUser()).
--   * Four separate status columns (talent.outreach_status,
--     submission.review_status, permission.status, publication.status) so
--     an email reply can never stand in for a publication approval.
--   * Enum-like CHECK lists mirror src/lib/voices/model.ts — change both.
-- ===========================================================================

create extension if not exists pgcrypto;

-- Shared updated_at trigger function (created here if schema.sql's isn't present).
create or replace function public.voices_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Talent: participant identity, category, public attribution, outreach state.
-- ---------------------------------------------------------------------------
create table if not exists public.voices_talent (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  name text not null check (char_length(name) between 1 and 200),
  category text not null default 'other' check (category in (
    'entertainment', 'music', 'athletics', 'military', 'first_responder',
    'public_figure', 'organizational_partner', 'other'
  )),
  professional_title text,
  -- Only used publicly once a permission agreement approves it.
  public_attribution text,

  outreach_status text not null default 'identified' check (outreach_status in (
    'identified', 'researching_contact', 'ready_for_outreach', 'contacted',
    'delivery_failed', 'awaiting_response', 'referred', 'interested',
    'participation_offered', 'declined', 'follow_up_later',
    'recording_received', 'permissions_pending', 'approved', 'published', 'withdrawn'
  )),
  contact_source text,
  source_verified_on date,
  outreach_on date,
  last_contact_on date,
  follow_up_on date,
  response_summary text,
  internal_notes text
);

create index if not exists voices_talent_outreach_status_idx on public.voices_talent (outreach_status);
create index if not exists voices_talent_follow_up_on_idx on public.voices_talent (follow_up_on) where follow_up_on is not null;
create index if not exists voices_talent_category_idx on public.voices_talent (category);

-- ---------------------------------------------------------------------------
-- Talent contacts: representatives / organizations / verified contact methods.
-- Professional contact details only — never personal phone numbers.
-- ---------------------------------------------------------------------------
create table if not exists public.voices_talent_contacts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  talent_id uuid not null references public.voices_talent (id) on delete cascade,

  contact_name text not null check (char_length(contact_name) between 1 and 200),
  role text not null default 'representative' check (role in (
    'self', 'representative', 'manager', 'publicist', 'agent', 'organization', 'other'
  )),
  organization text,
  email text,
  other_method text,
  source text,
  verified_on date,
  is_primary boolean not null default false
);

create index if not exists voices_talent_contacts_talent_idx on public.voices_talent_contacts (talent_id);

-- ---------------------------------------------------------------------------
-- Outreach activity: one row per touchpoint. Logged by an admin; the portal
-- never sends outreach on its own.
-- ---------------------------------------------------------------------------
create table if not exists public.voices_outreach_activities (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  talent_id uuid not null references public.voices_talent (id) on delete cascade,
  contact_id uuid references public.voices_talent_contacts (id) on delete set null,

  occurred_on date not null default current_date,
  channel text not null default 'email' check (channel in ('email', 'phone', 'social', 'in_person', 'referral', 'other')),
  direction text not null default 'outbound' check (direction in ('outbound', 'inbound')),
  delivery_status text not null default 'not_applicable' check (delivery_status in (
    'not_applicable', 'sent', 'delivered', 'bounced', 'failed', 'no_response'
  )),
  summary text not null check (char_length(summary) between 1 and 4000),
  response text,
  follow_up_on date,
  created_by text
);

create index if not exists voices_outreach_activities_talent_idx on public.voices_outreach_activities (talent_id, occurred_on desc);
create index if not exists voices_outreach_activities_delivery_idx on public.voices_outreach_activities (delivery_status);

-- ---------------------------------------------------------------------------
-- Video submissions: metadata + PRIVATE storage paths (bucket voices-submissions).
-- ---------------------------------------------------------------------------
create table if not exists public.voices_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  reference_code text not null unique,
  source text not null default 'portal' check (source in ('portal', 'admin')),
  talent_id uuid references public.voices_talent (id) on delete set null,

  review_status text not null default 'awaiting_upload' check (review_status in (
    'awaiting_upload', 'received', 'under_review', 'needs_changes', 'approved', 'rejected', 'withdrawn'
  )),

  participant_name text not null check (char_length(participant_name) between 1 and 200),
  submitter_name text not null check (char_length(submitter_name) between 1 and 200),
  submitter_email text not null check (char_length(submitter_email) between 3 and 320),
  relationship text not null,
  professional_title text,
  representative_agency text,
  preferred_attribution text,
  social_handles text,
  website text,
  suggested_publication_date date,
  embargo_until date,
  usage_restrictions text,
  additional_instructions text,

  -- Untrusted; stored and displayed as text, never fetched server-side.
  video_link text,
  video_path text,
  video_original_name text,
  video_size_bytes bigint,
  headshot_path text,
  release_path text,
  -- Results of the post-upload magic-byte check, per file.
  file_check jsonb not null default '{}'::jsonb,

  authorized_confirmed boolean not null,
  terms_acknowledged boolean not null,

  -- SHA-256 of the one-time token the browser uses to finalize its upload.
  finalize_token_hash text,
  finalize_expires_at timestamptz,
  submitted_at timestamptz,

  reviewer_notes text,
  reviewed_at timestamptz,
  reviewed_by text,
  -- Set when an admin purges the stored files (retention/withdrawal); the
  -- metadata row stays as a minimal record. "Has a video" is enforced by the
  -- API's validation rather than a CHECK, since purging/rejecting clears it.
  files_deleted_at timestamptz
);

create index if not exists voices_submissions_status_idx on public.voices_submissions (review_status, created_at desc);
create index if not exists voices_submissions_talent_idx on public.voices_submissions (talent_id);

-- ---------------------------------------------------------------------------
-- Permission agreements: the release, as recorded. A signed document (if any)
-- lives in the private bucket. Revocation is a status, never a delete.
-- ---------------------------------------------------------------------------
create table if not exists public.voices_permission_agreements (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  talent_id uuid not null references public.voices_talent (id) on delete cascade,
  submission_id uuid references public.voices_submissions (id) on delete set null,

  release_version text not null,
  status text not null default 'draft' check (status in ('draft', 'sent', 'signed', 'revoked', 'expired')),
  signatory_name text,
  signatory_capacity text check (signatory_capacity is null or signatory_capacity in ('participant', 'authorized_representative')),
  representative_authority text,

  permitted_channels text[] not null default array['website']::text[] check (
    permitted_channels <@ array['website', 'organic_social', 'approved_mission_channel']::text[]
  ),
  approved_mission_channels text,
  permitted_edits text[] not null default array['length', 'captions', 'accessibility', 'audio_normalization', 'aspect_ratio']::text[] check (
    permitted_edits <@ array['length', 'captions', 'accessibility', 'audio_normalization', 'aspect_ratio', 'campaign_branding']::text[]
  ),
  approved_attribution text,
  restrictions text,
  requires_participant_approval boolean not null default false,
  usage_starts_on date,
  usage_ends_on date,
  signed_on date,
  signed_document_path text,
  revoked_at timestamptz,
  revocation_reason text,

  constraint voices_permission_usage_window check (usage_ends_on is null or usage_starts_on is null or usage_ends_on >= usage_starts_on)
);

create index if not exists voices_permission_agreements_talent_idx on public.voices_permission_agreements (talent_id);
create index if not exists voices_permission_agreements_status_idx on public.voices_permission_agreements (status);

-- ---------------------------------------------------------------------------
-- Publications: the approved, public-facing record of a video.
-- ---------------------------------------------------------------------------
create table if not exists public.voices_publications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  talent_id uuid not null references public.voices_talent (id) on delete restrict,
  submission_id uuid references public.voices_submissions (id) on delete restrict,
  permission_id uuid references public.voices_permission_agreements (id) on delete restrict,

  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and slug <> 'talent'),
  display_name text not null,
  attribution text,
  category text not null default 'other',
  summary text,
  transcript text,
  video_url text,
  video_type text not null default 'video/mp4',
  poster_url text,
  captions_url text,
  external_url text,
  channels text[] not null default array['website']::text[] check (
    channels <@ array['website', 'organic_social', 'approved_mission_channel']::text[]
  ),

  status text not null default 'draft' check (status in ('draft', 'published', 'unpublished')),
  publish_at timestamptz,
  is_featured boolean not null default false,
  display_order integer not null default 0,
  participant_approved_at timestamptz,
  published_by text,
  unpublished_at timestamptz,
  unpublish_reason text,

  constraint voices_publications_published_has_video check (status <> 'published' or (video_url is not null and publish_at is not null))
);

create index if not exists voices_publications_public_idx on public.voices_publications (status, publish_at desc);
create index if not exists voices_publications_talent_idx on public.voices_publications (talent_id);

-- ---------------------------------------------------------------------------
-- Audit trail: permission changes, publication decisions, withdrawals, etc.
-- Append-only by convention (the app never updates or deletes these rows).
-- ---------------------------------------------------------------------------
create table if not exists public.voices_audit_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  actor_email text,
  entity_type text not null check (entity_type in ('talent', 'contact', 'outreach', 'submission', 'permission', 'publication')),
  entity_id uuid,
  talent_id uuid references public.voices_talent (id) on delete set null,
  action text not null,
  details jsonb not null default '{}'::jsonb
);

create index if not exists voices_audit_events_created_idx on public.voices_audit_events (created_at desc);
create index if not exists voices_audit_events_talent_idx on public.voices_audit_events (talent_id, created_at desc);

-- updated_at triggers
do $$
declare t text;
begin
  foreach t in array array[
    'voices_talent', 'voices_talent_contacts', 'voices_outreach_activities',
    'voices_submissions', 'voices_permission_agreements', 'voices_publications'
  ] loop
    execute format('drop trigger if exists %I on public.%I', t || '_updated_at', t);
    execute format(
      'create trigger %I before update on public.%I for each row execute function public.voices_set_updated_at()',
      t || '_updated_at', t
    );
  end loop;
end $$;

-- ---------------------------------------------------------------------------
-- RLS: default-deny everywhere; anon may read published publications only,
-- and only the public columns.
-- ---------------------------------------------------------------------------
alter table public.voices_talent enable row level security;
alter table public.voices_talent_contacts enable row level security;
alter table public.voices_outreach_activities enable row level security;
alter table public.voices_submissions enable row level security;
alter table public.voices_permission_agreements enable row level security;
alter table public.voices_publications enable row level security;
alter table public.voices_audit_events enable row level security;

revoke all on public.voices_talent, public.voices_talent_contacts, public.voices_outreach_activities,
  public.voices_submissions, public.voices_permission_agreements, public.voices_audit_events
  from anon, authenticated;

revoke all on public.voices_publications from anon, authenticated;
grant select (
  id, slug, display_name, attribution, category, summary, transcript,
  video_url, video_type, poster_url, captions_url, external_url,
  publish_at, is_featured, display_order
) on public.voices_publications to anon, authenticated;

drop policy if exists "Published voices are public" on public.voices_publications;
create policy "Published voices are public"
  on public.voices_publications
  for select
  to anon, authenticated
  using (status = 'published' and publish_at is not null and publish_at <= now());

-- ---------------------------------------------------------------------------
-- Storage buckets.
--   voices-submissions: PRIVATE. Raw uploads, headshots, signed releases.
--     No storage.objects policies → only the service role (server code) can
--     read/write; browsers upload with short-lived signed upload URLs and
--     admins download with short-lived signed URLs.
--   voices-public: PUBLIC read. Only admin-prepared, permission-cleared
--     publication assets (final video, poster, captions) go here.
-- file_size_limit must not exceed the project's global upload limit
-- (Dashboard → Storage → Settings). 500 MB requires a paid plan; on the Free
-- plan lower both this and VOICES_UPLOAD_MAX_MB to 50.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'voices-submissions', 'voices-submissions', false, 524288000,
  array['video/mp4', 'video/quicktime', 'image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'voices-public', 'voices-public', true, 524288000,
  array['video/mp4', 'video/quicktime', 'image/jpeg', 'image/png', 'image/webp', 'text/vtt']
)
on conflict (id) do update set
  public = true,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- ---------------------------------------------------------------------------
-- memorials
--
-- Names and short bios of service members and first responders, submitted at
-- /memorial (MemorialForm) through /api/memorials with the service-role key,
-- and reviewed at /admin/memorials before appearing on the public wall.
-- Submitter name/email are private: the column grant below leaves them out.
-- ---------------------------------------------------------------------------
create table if not exists public.memorials (
  id uuid primary key default gen_random_uuid(),
  honoree_name text not null check (char_length(honoree_name) between 1 and 120),
  service_type text not null check (service_type in ('military', 'first_responder')),
  service_detail text check (char_length(service_detail) <= 160),
  hometown text check (char_length(hometown) <= 120),
  birth_year smallint check (birth_year between 1900 and 2100),
  death_year smallint check (death_year between 1900 and 2100),
  bio text not null check (char_length(bio) between 1 and 1500),
  -- Shown publicly when set, e.g. "His sister, Amy".
  remembered_by text check (char_length(remembered_by) <= 120),
  -- Private: for follow-up before publishing. Never granted to anon/authenticated.
  submitter_name text not null,
  submitter_email text not null,
  consent boolean not null default false,
  approved boolean not null default false,
  submitted_at timestamptz not null default now(),
  approved_at timestamptz
);

create index if not exists memorials_approved_idx on public.memorials (approved, approved_at desc);

alter table public.memorials enable row level security;

-- Column-level grant so the public role can never read submitter details,
-- whatever a query asks for.
revoke all on public.memorials from anon, authenticated;
grant select (
  id, honoree_name, service_type, service_detail, hometown, birth_year,
  death_year, bio, remembered_by, approved, approved_at
) on public.memorials to anon, authenticated;

drop policy if exists "approved memorials are publicly readable" on public.memorials;
create policy "approved memorials are publicly readable"
  on public.memorials for select
  to anon, authenticated
  using (approved = true);

-- No insert policy: submissions are written by /api/memorials with the
-- service-role key, and moderated at /admin/memorials.
