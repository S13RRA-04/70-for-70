-- One-time migration: adds public.memorials — names and short bios of
-- service members and first responders, submitted by visitors at /memorial
-- and reviewed at /admin/memorials before they appear on the public wall.
-- Mirrors the canonical, idempotent block at the end of supabase/schema.sql.
-- Run this manually, once, against the live Supabase project.

begin;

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

commit;
