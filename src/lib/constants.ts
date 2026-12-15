import type { NavLink, NavEntry } from "@/types/content";
import type { CampaignStatus, MovementCampaign } from "@/types/organization";
import type { CampaignSlug } from "@/lib/site-mode";
import { HAS_LISTED_AUCTION_ITEMS } from "@/lib/content/live-auction";
import { formatCurrency } from "@/lib/utils";
import { ORG_ABOUT_LINKS, ORG_PILLARS, ORG_SHOP_LINKS } from "@/lib/pillars";

/** The project's name — used in the header, footer, legal copy, and site-wide metadata. Not an organization name; see PROJECT_POSITIONING. */
export const SITE_NAME = "For The 22";
/**
 * The org's primary positioning statement.
 */
export const ORG_TAGLINE = "For Those Who Serve. For What Comes Next.";
/**
 * The org's one-sentence core mission statement — the non-negotiable
 * definition of what For The 22 is, used verbatim in the homepage hero,
 * /mission, and press copy. Two arms of the same mission: the resource
 * directory (connect) and the campaigns (mobilize). Campaign names, race
 * goals, and beneficiaries stay out of it — this names the function, not
 * the current vehicles.
 */
export const ORG_SUPPORTING_STATEMENT =
  "For The 22 connects veterans, first responders, and their families with trusted resources—and mobilizes communities through campaigns that support the organizations serving them.";
/**
 * Short supporting organizational line — where a compact three-beat
 * summary fits (mission page's Connect/Mobilize section, press copy,
 * network page). Pairs with ORG_TAGLINE; never a replacement for the
 * full supporting statement above.
 */
export const ORG_SUPPORTING_LINE = "Connect people. Mobilize communities. Support the organizations doing the work.";
/**
 * Required employer/government independence disclosure — shown in the
 * footer on every page, plus the legal/disclosure page. Reworded under
 * written approval to drop "personal, off-duty project" framing (which read
 * as a side-project disclaimer) while preserving the same substantive
 * ethics content. Do not remove or further soften without written approval
 * covering the change.
 */
export const PERSONAL_PROJECT_DISCLOSURE =
  "For The 22 is an independent initiative and is not sponsored, endorsed, operated by, or affiliated with any employer or government entity. No government authority, resources, or nonpublic information are used in its operation.";
/**
 * The specific fundraising campaign/race effort — distinct from SITE_NAME.
 * Individual campaigns follow a "[Mission] For The 22" naming convention
 * (see MOVEMENT_CAMPAIGNS below); this is the current one. Used in the
 * hero, mission copy, and anywhere the campaign itself (not the
 * organization) is being named.
 */
export const CAMPAIGN_NAME = "Tri For The 22";

/**
 * The canonical mission fundraising target — see the doc comment on
 * MISSION_NAME below for why this is a single, shared, org-level goal
 * rather than a per-campaign one. Declared up here (not further down) so
 * SITE_TAGLINE can read it instead of retyping "$70,000" as an independent
 * literal that could silently drift out of sync with it.
 */
export const FUNDRAISING_GOAL = 70_000;

export const SITE_TAGLINE = `70.3 miles. One campaign in For The 22's shared ${formatCurrency(FUNDRAISING_GOAL)} mission.`;

/**
 * Unified mission branding — the $70,000 goal belongs to For The 22 (the
 * org), not to any single campaign. Tri For The 22 inspired the number via
 * its 70.3-mile distance, but Tri, Ruck For The 22, STAGES For the 22, For The
 * 22: SEEN, 22 For
 * the 22, auctions, merchandise, sponsorships, and direct giving are all
 * framed as mechanisms contributing to this one shared goal — never as
 * owners of their own separate fundraising target. See /70k for the
 * authoritative mission framing and /campaigns for the campaign ecosystem.
 */
export const MISSION_NAME = "The $70K Mission";
export const MISSION_SUPPORTING_LINE = "One Goal. Multiple Campaigns. One Mission.";
export const MISSION_ORIGIN_LINE = "70.3 miles inspired the number. A community will reach it.";
export const MISSION_MOTION_LINE = "Movement Creates Momentum.";
export const MISSION_FORWARD_LINE = "Every campaign moves the mission forward.";

/**
 * Fixed note donors add to a gift on a beneficiary platform that has no
 * way to attribute the gift to this campaign on its own (e.g. a generic
 * PayPal button) — see DonationTrackingNote and PartnerRow.requires_donation_note.
 * Cross-referenced against the beneficiary's own records on a schedule.
 */
export const DONATION_TRACKING_CODE = "TRIFORTHE22";
/** Same idea as DONATION_TRACKING_CODE, scoped to Ruck For The 22 — a shared beneficiary (e.g. VAU) needs a different note per campaign so gifts reconcile to the right one. */
export const RUCK_DONATION_TRACKING_CODE = "RUCKFORTHE22";

/**
 * The org root — forthe22.org in production. Movement/mission pages
 * (home, My Story, Resources, Join, Merch, Press, legal) live here.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Tri For The 22's former site — tri.forthe22.org in production. Retired:
 * every page request there redirects to the org site (see applyTriRedirect
 * in src/middleware.ts). Only kept because the WHOOP and Strava OAuth
 * callbacks are registered on this host (src/lib/whoop/config.ts,
 * src/lib/strava/config.ts) — never link visitors here; use TRI_PAGE_URL.
 */
export const CAMPAIGN_URL = process.env.NEXT_PUBLIC_CAMPAIGN_URL ?? "http://localhost:3000";

/** Tri For The 22's one page — a Mobilization campaign on the org site. */
export const TRI_PAGE_PATH = "/campaigns/tri";
export const TRI_PAGE_URL = `${SITE_URL}${TRI_PAGE_PATH}`;
/** Tri's two sub-pages: the training journal (Supabase journal_entries) and the bike build (src/lib/content/building-the-bike.ts). */
export const TRI_JOURNAL_PATH = `${TRI_PAGE_PATH}/journal`;
export const TRI_JOURNAL_URL = `${SITE_URL}${TRI_JOURNAL_PATH}`;
export const TRI_BIKE_BUILD_PATH = `${TRI_PAGE_PATH}/bike-build`;
export const TRI_BIKE_BUILD_URL = `${SITE_URL}${TRI_BIKE_BUILD_PATH}`;

/**
 * The org's donate page (Impact pillar) — the one place every Donate CTA
 * points. Use this absolute form outside the org site (emails, the app);
 * org pages can use DONATE_LINK's relative href.
 */
export const DONATE_URL = `${SITE_URL}/donate`;

/**
 * Every campaign lives on the org site under /campaigns (Mobilization). They
 * each used to have their own subdomain (ruck., live., seen., 22.); those
 * hosts now 308 every page here — see applyRetiredCampaignHostRedirect in
 * src/middleware.ts. The *_CAMPAIGN_URL constants keep their old names so
 * `${EVENT22_CAMPAIGN_URL}/rules`-style links resolve to the matching org
 * route (src/app/campaigns/<slug>/...); *_PATH is the same-site form.
 */

/** Ruck For The 22 — Cody's rucking missions (src/app/campaigns/ruck), driven by RUCK_MISSIONS in src/lib/content/ruck-missions.ts. */
export const RUCK_CAMPAIGN_PATH = "/campaigns/ruck";
export const RUCK_CAMPAIGN_URL = `${SITE_URL}${RUCK_CAMPAIGN_PATH}`;
export const RUCK_CAMPAIGN_NAME = "Ruck For The 22";

/**
 * STAGES For the 22 — the live-music initiative (src/app/campaigns/stages),
 * formerly "STAGES For the 22" (renamed Dec 2026; /campaigns/stages 308s here —
 * see applyLegacyPathRedirect in src/middleware.ts). Internal identifiers
 * (LIVE_*, the `live` slug, live_events tables, data-property="live") keep
 * the old name so DB rows, partner tags, and styles carry over untouched.
 */
export const LIVE_CAMPAIGN_PATH = "/campaigns/stages";
export const LIVE_CAMPAIGN_URL = `${SITE_URL}${LIVE_CAMPAIGN_PATH}`;
export const LIVE_CAMPAIGN_NAME = "STAGES For the 22";
export const LIVE_REGISTRATION_URL =
  "https://www.zeffy.com/en-US/ticketing/for-the-22-presents-the-scooter-brown-band";

/**
 * For The 22: SEEN art initiative (src/app/campaigns/seen) — LIVE's
 * companion: the same veteran/first-responder stories, interpreted by visual
 * artists instead of musicians. Its copy is data in src/lib/content/seen-campaign.ts.
 */
export const SEEN_CAMPAIGN_PATH = "/campaigns/seen";
export const SEEN_CAMPAIGN_URL = `${SITE_URL}${SEEN_CAMPAIGN_PATH}`;
export const SEEN_CAMPAIGN_NAME = "For The 22: SEEN";

/** 22 For the 22 — the movement challenge (src/app/campaigns/22-for-the-22: home, /promokit, /rules). */
export const EVENT22_CAMPAIGN_PATH = "/campaigns/22-for-the-22";
export const EVENT22_CAMPAIGN_URL = `${SITE_URL}${EVENT22_CAMPAIGN_PATH}`;
export const EVENT22_CAMPAIGN_NAME = "22 For the 22";

/**
 * The "For the 22" participant app — app.forthe22.org in production. A
 * different product surface from every campaign above: authenticated,
 * cross-campaign, installable (see src/app/manifest.ts, src/lib/site-mode.ts's
 * isAppHost). Defaults to the same local dev origin as SITE_URL.
 */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";


/**
 * On-brand fallback photo for a journal entry with no image_url — used
 * anywhere a post's image would otherwise be shown (card, detail hero,
 * social share/JSON-LD image), so text-only entries still get a real,
 * on-brand image instead of MediaPlaceholder's abstract mark. Root-relative;
 * build an absolute URL (prefix with CAMPAIGN_URL) for contexts like
 * JSON-LD that aren't resolved through Next's metadataBase.
 */
export const JOURNAL_PLACEHOLDER_IMAGE = "/journal/placeholder.png";

/**
 * Every campaign currently contributing to MISSION_NAME (The $70K Mission) —
 * powers the "[Mission] For The 22" explainer on /the-mission and the org
 * site's /campaigns landing page. `description`/`url` are only set for
 * active campaigns. `url` is same-site (a relative path, e.g. For The 22:
 * Live) for a campaign that lives on this domain, or cross-domain (an
 * absolute CAMPAIGN_URL-style constant) for one on its own subdomain —
 * /campaigns/page.tsx infers which by checking whether `url` starts with
 * "/". `status` drives the label shown on /campaigns (Active / Upcoming /
 * In Development) via CAMPAIGN_STATUS_LABELS, so status text lives with the
 * campaign data instead of being retyped per card.
 */
export const MOVEMENT_CAMPAIGNS: readonly MovementCampaign[] = [
  {
    id: "tri-for-the-22",
    name: "Tri For The 22",
    slug: "tri",
    type: "Triathlon",
    status: "active",
    description:
      "A 70.3-mile triathlon that inspired The $70K Mission — now one of several campaigns contributing to it, in support of confirmed veteran-focused nonprofit beneficiaries.",
    url: TRI_PAGE_PATH,
    startDate: "2027-05-16",
    location: "IRONMAN 70.3 Chattanooga",
    parentMission: MISSION_NAME,
    beneficiaries: ["Mighty Oaks Foundation", "Veterans and Athletes United"],
  },
  {
    id: "ruck-for-the-22",
    name: RUCK_CAMPAIGN_NAME,
    slug: "ruck",
    type: "Rucking",
    // Complete. Its missions live in src/lib/content/ruck-missions.ts.
    status: "complete",
    description:
      "A rucking campaign that carried For The 22 mile by mile, raising awareness and contributing to The $70K Mission: 22 miles at the 11th Annual RuckUp22 in Huntsville, Alabama, on October 24, 2026.",
    url: RUCK_CAMPAIGN_URL,
    parentMission: MISSION_NAME,
    beneficiaries: ["Mighty Oaks Foundation", "Veterans and Athletes United"],
  },
  {
    id: "for-the-22-live",
    name: LIVE_CAMPAIGN_NAME,
    slug: "live",
    type: "Live Music Initiative",
    kind: "initiative",
    status: "in-development",
    description:
      "A live-music initiative bringing veterans, first responders, their families, and the communities that support them together — starting with a flagship benefit concert targeted for April 2027 in Huntsville, Alabama.",
    url: LIVE_CAMPAIGN_URL,
    parentMission: MISSION_NAME,
  },
  {
    id: "for-the-22-seen",
    name: SEEN_CAMPAIGN_NAME,
    slug: "seen",
    type: "Art Initiative",
    kind: "initiative",
    status: "in-development",
    description:
      "An art initiative pairing the stories of veterans, first responders, and their families with visual artists — exhibitions, auctions, workshops, and art sales all contribute to The $70K Mission.",
    url: SEEN_CAMPAIGN_URL,
    parentMission: MISSION_NAME,
    beneficiaries: ["Mighty Oaks Foundation", "Veterans and Athletes United"],
  },
  {
    id: "22-for-the-22",
    name: EVENT22_CAMPAIGN_NAME,
    slug: "22",
    type: "Movement Challenge",
    status: "complete",
    description:
      "22 sessions of 22 minutes of movement, completed at your own pace across a 22-hour event window on November 21–22, 2026 — 806 minutes of movement across 28 sessions, raising public awareness of the veteran and first responder mental health crisis and contributing to The $70K Mission.",
    url: EVENT22_CAMPAIGN_URL,
    startDate: "2026-11-21",
    endDate: "2026-11-22",
    parentMission: MISSION_NAME,
    beneficiaries: ["Mighty Oaks Foundation", "Veterans and Athletes United"],
  },
  {
    // Ongoing, and deliberately NOT a fundraiser: no parentMission or
    // beneficiaries, so it stays off /70k and /impact's "raising for the
    // mission" lists. Speakers send messages of support; they don't endorse
    // or fundraise for For The 22 (see src/lib/content/voices.ts).
    id: "voices-for-the-22",
    name: "Voices For The 22",
    slug: "voices",
    type: "Message Series",
    kind: "initiative",
    status: "active",
    description:
      "Messages of support from public figures to veterans, first responders, and their families — because your life matters.",
    url: "/voices",
  },
  {
    // Also not a fundraiser (no parentMission): youth mental health
    // education for service-connected children. Content lives in
    // src/lib/content/roots.ts.
    id: "roots-for-the-22",
    name: "ROOTS For The 22",
    slug: "roots",
    type: "Youth Mental Health Initiative",
    kind: "initiative",
    status: "active",
    description:
      "Mental health education, emotional resilience, and trusted support for the children of military personnel, veterans, and first responders.",
    url: "/roots",
  },
];

/** A current campaign that raises money for a parent mission — what /70k and /impact list as feeding the total. */
export function isFundraisingCampaign(campaign: MovementCampaign): campaign is MovementCampaign & { url: string; parentMission: string } {
  return isCurrentCampaign(campaign) && Boolean(campaign.parentMission);
}

export const CAMPAIGN_STATUS_LABELS: Record<CampaignStatus, string> = {
  planned: "Planned",
  upcoming: "Upcoming",
  active: "Active",
  complete: "Complete",
  "in-development": "In Development",
};

export function isCurrentCampaign(
  campaign: MovementCampaign,
): campaign is MovementCampaign & { url: string } {
  return campaign.status !== "planned" && campaign.status !== "complete" && Boolean(campaign.url);
}

/**
 * Two separate nav sets, one per domain — see README's "Movement/Campaign
 * Domain Split". forthe22.org (org) and tri.forthe22.org (fundraising
 * campaign) each get their own header/footer nav; a visitor never sees
 * campaign nav on the org site or vice versa. The org nav's other-domain
 * touchpoints are "Campaigns" — an org-owned editorial page (/campaigns)
 * listing what For The 22 is currently engaged in and linking out to
 * tri.forthe22.org — and "Shop", which links to /store, an org-only
 * interstitial page that discloses how proceeds are used before sending
 * visitors out to the org's own non-fundraising Exray store (see
 * MISSION_STORE_URL). Distinct from the campaign's own /shop
 * (tri.forthe22.org only — see MERCH_STORE_URL), which is an actual
 * fundraiser for named beneficiaries, not a mission-cost store.
 */
/**
 * Render note: Header special-cases "/crisis" by href rather than adding a
 * "cta" flag to NavEntry — it renders as the reserved help-blue CTA ("Get
 * Help Now", CTAButton accent="emergency"), preceded by an outlined Donate
 * button, so the highest-intent actions sit apart from the plain links.
 * Order here is still the real display order for every entry.
 */
export const ORG_NAV_LINKS: NavEntry[] = [
  // One dropdown per mission pillar — see src/lib/pillars.ts.
  ...ORG_PILLARS.map((p) => ({ label: p.navLabel, pillar: p.id, children: p.links })),
  { label: "Shop", children: ORG_SHOP_LINKS },
  { label: "About", children: ORG_ABOUT_LINKS },
  { label: "Get Help Now", href: "/crisis" },
];

/**
 * "22 For the 22"'s own header/mobile nav — anchors into the single-scroll
 * event page (see the id="how-it-works"/"register"/"tracker" sections in
 * src/app/22forthe22/page.tsx) plus the one real subpage, /rules.
 */
export const EVENT22_NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Register", href: "/#register" },
  { label: "Tracker", href: "/#tracker" },
  { label: "Rules", href: "/rules" },
];

/** Mixes routes with anchors on the STAGES home page (#impact, #join, #list — see src/app/campaigns/stages/page.tsx). */
export const LIVE_NAV_LINKS: NavLink[] = [
  { label: "Shows", href: "/events" },
  { label: "Where It Goes", href: "/#impact" },
  ...(HAS_LISTED_AUCTION_ITEMS ? [{ label: "Silent Auction", href: "/auction" }] : []),
  { label: "Artists & Sponsors", href: "/#join" },
];

/** Anchors into the single-scroll SEEN page (see src/app/campaigns/seen/page.tsx). */
export const SEEN_NAV_LINKS: NavLink[] = [
  { label: "The Idea", href: "/#idea" },
  { label: "How It Works", href: "/#how" },
  { label: "Where It Goes", href: "/#impact" },
  { label: "Take Part", href: "/#join" },
];

/** Campaign header → org subdomain, styled as a CTA. */
export const ORG_HOME_LINK: NavLink = { label: SITE_NAME, href: SITE_URL };

export const DONATE_LINK: NavLink = { label: "Support the Mission", href: "/donate" };
/** Distinct parent-site text link in the campaign header (the logo/title still link to the campaign home). */
export const PARENT_INITIATIVE_LINK: NavLink = { label: "A For The 22 Campaign", href: SITE_URL };
export const PARENT_EVENT_LINK: NavLink = { label: "A For The 22 Event", href: SITE_URL };
/**
 * /crisis is org-only (see ORG_PATH_PREFIXES in middleware.ts), so every
 * campaign subdomain needs this as an absolute cross-domain link, same
 * convention as PARENT_INITIATIVE_LINK above — never a relative <Link>.
 * Added to every entry in CAMPAIGNS below; previously the crisis pathway
 * had no presence at all on tri/ruck/22 (nav, mobile menu, or footer).
 */
export const CRISIS_LINK: NavLink = { label: "Need Help Now", href: `${SITE_URL}/crisis` };

/** Official IRONMAN 70.3 leg distances, in miles. */
export const RACE_LEGS = {
  swim: 1.2,
  bike: 56,
  run: 13.1,
} as const;

export const RACE_TOTAL_DISTANCE = 70.3;

export const SPONSORSHIP_LEVELS = [
  {
    id: "mile",
    name: "Mile Sponsor",
    minimumContribution: 1_000,
    perks: [
      "Name/company recognition as a founding-tier campaign sponsor",
      "Name/logo listed on the website",
      "Campaign social media recognition",
    ],
  },
  {
    id: "supporting",
    name: "Supporting Sponsor",
    minimumContribution: 2_500,
    perks: [
      "Everything in Mile Sponsor",
      "Logo placement in the sponsor wall's Supporting tier",
      "Mention in a campaign update post",
    ],
  },
  {
    id: "mission",
    name: "Mission Sponsor",
    minimumContribution: 5_000,
    perks: [
      "Everything in Supporting Sponsor",
      "Featured placement in the Mission tier of the sponsor wall",
      "Direct link-out from the Partners page",
    ],
  },
  {
    id: "presenting",
    name: "Presenting Sponsor",
    minimumContribution: 10_000,
    perks: [
      "Top-tier logo placement across the site",
      "Dedicated recognition in race-day communications",
      "First right of refusal for future For The 22 campaigns",
    ],
  },
] as const;

/** Why sponsor Tri For The 22 — shown before pricing tiers on the Sponsors page. */
export const SPONSOR_VALUE_PROPS = [
  {
    id: "veteran-impact",
    title: "Veteran Impact",
    body: "Every dollar raised supports organizations helping veterans rebuild purpose, community, and a path forward after service.",
  },
  {
    id: "endurance-story",
    title: "An Endurance Story Worth Telling",
    body: "70.3 miles of swimming, biking, and running gives your brand a real, ongoing story to be part of — not just a logo on a page.",
  },
  {
    id: "community-visibility",
    title: "Community Visibility",
    body: "Training updates, campaign milestones, and race day all carry your name forward to a community that shows up for veterans.",
  },
  {
    id: "tangible-impact",
    title: "A Tangible Way to Give",
    body: `Every dollar you contribute moves the campaign visibly closer to its ${formatCurrency(FUNDRAISING_GOAL)} goal — a concrete, trackable way to give.`,
  },
  {
    id: "sponsor-recognition",
    title: "Recognition That Lasts",
    body: "Sponsor logos and recognition live on the site's Sponsor Wall and in campaign updates — not just a one-time mention.",
  },
  {
    id: "race-day-storytelling",
    title: "Race-Day Storytelling",
    body: "As race day approaches, sponsors are woven into the story — training milestones, countdown updates, and race-day coverage.",
  },
] as const;

/** In-kind categories offered on the Sponsors page's custom partnership tier. */
export const CUSTOM_PARTNERSHIP_CATEGORIES = [
  "Bicycle / Equipment",
  "Apparel",
  "Nutrition",
  "Travel",
  "Lodging",
  "Race Services",
  "Media",
  "Photography",
  "Community Events",
] as const;

/**
 * Live, public recognition levels for mission_partners.tier — shown on
 * /sponsors' "Become a Tri For the 22 Partner" section and used to group
 * current partners by tier. Distinct from (and does not replace) the dead
 * SPONSORSHIP_LEVELS/SPONSOR_VALUE_PROPS above, which belong to the
 * separate, still-dormant sponsors-table/SponsorWall/sponsorship_requests
 * cash-application pipeline — see src/app/sponsors/page.tsx's doc comment.
 * Levels reflect cumulative fair-market value of cash + in-kind support,
 * not cash contribution alone.
 */
export const MISSION_PARTNER_TIERS = [
  {
    id: "presenting-partner" as const,
    name: "Presenting Partner",
    range: "$5,000+",
    benefits: [
      "Premier website recognition",
      "Premier campaign-material recognition",
      "Featured recognition leading into IRONMAN 70.3 Chattanooga",
      "Race-day and post-race recognition",
      "Logo placement on Cody's race kit for IRONMAN 70.3 Chattanooga",
      "Everything included at Campaign Partner level",
    ],
    note: "Race-kit placement is reserved for Presenting Partners and is subject to available space, artwork/production deadlines, and applicable event rules. Presenting Partner opportunities may be limited.",
  },
  {
    id: "mission-sponsor" as const,
    name: "Campaign Partner",
    range: "$2,500–$4,999",
    benefits: [
      "Priority website placement",
      "Logo on major campaign collateral",
      "Logo on campaign event signage/banners",
      "Multiple dedicated social features",
      "Recognition in appropriate campaign/community outreach",
      "Everything included at Supporting Partner level",
    ],
  },
  {
    id: "mission-partner" as const,
    name: "Supporting Partner",
    range: "$1,000–$2,499",
    benefits: [
      "Prominent website logo placement",
      "Logo on select printed campaign collateral",
      "Dedicated social-media sponsor spotlight",
      "Everything included at In-Kind Partner level",
    ],
  },
  {
    id: "advocate" as const,
    name: "In-Kind Partner",
    range: "$500–$999",
    benefits: [
      "Enhanced/prominent website recognition",
      "Recurring sponsor recognition",
      "Everything included at Community Partner level",
    ],
  },
  {
    id: "ally" as const,
    name: "Community Partner",
    range: "$250–$499",
    benefits: ["Website logo/name recognition", "Social-media acknowledgment"],
  },
  {
    id: "campaign-supporter" as const,
    name: "Campaign Supporter",
    range: "Under $250",
    benefits: ["Website supporter recognition", "Social-media acknowledgment"],
  },
] as const;

export const RACE_INFO = {
  // IRONMAN 70.3 Chattanooga, confirmed for May 16, 2027. 07:00 ET is the
  // typical 70.3 Chattanooga rolling-start time — adjust once IRONMAN
  // publishes the official athlete guide with a confirmed start time.
  raceDate: "2027-05-16T07:00:00-04:00" as string | null,
  raceYear: "2027" as string | null,
  raceLocation: "Chattanooga, Tennessee" as string | null,
  courseInfoUrl: "https://www.ironman.com/races/im703-chattanooga" as string | null,
  registrationUrl: "https://www.ironman.com/races/im703-chattanooga/register" as string | null,
  // Placement goal, not a fixed split time — see RACE_GOAL in
  // src/lib/content/race-goal.ts for the target split ranges behind it.
  athleteGoalTime: "Podium finish (Top 3), M35–39" as string | null,
  trainingStartDate: null as string | null, // e.g. "2026-03-01T00:00:00-05:00" — TODO, used to compute weeks completed/remaining
};

export const CONTACT_EMAIL: string | null = "cody@forthe22.org";



/**
 * Volunteer roles shown on /get-involved, keyed to
 * GET_INVOLVED_INTEREST_TYPES (src/lib/validation/inquiry.ts) so the sign-up
 * form's dropdown matches the roles described on the page one-to-one.
 */
export const GET_INVOLVED_ROLES = [
  {
    id: "Race Crew",
    title: "Race Crew",
    description:
      "Help on the ground race weekend — aid station support, gear transport, and other hands-on tasks that keep race day running.",
    details: [
      "Available for some or all of race weekend in Chattanooga",
      "Comfortable with hands-on tasks — setup, gear transport, aid station support",
      "No experience required, just reliable and ready to help where needed",
    ],
  },
  {
    id: "Campaign Tent",
    title: "Campaign Tent",
    description:
      "Staff the campaign tent near the course — greet supporters, share the mission, and help collect donations in person.",
    details: [
      "Comfortable talking with strangers about the mission and the campaign",
      "Available for a shift near the course on race weekend",
      "Helps greet supporters and track in-person donations",
    ],
  },
  {
    id: "Cheer Squad",
    title: "Cheer Squad",
    description:
      "Show up along the course to cheer — no experience required, just energy for the swim, bike, and run legs.",
    details: [
      "No experience or advance commitment required — just show up",
      "Pick a spot along the swim, bike, or run course",
      "Bring energy, signs, and noise",
    ],
  },
  {
    id: "Social Media Team",
    title: "Social Media Team",
    description:
      "Help get the word out — sharing updates, creating content, and growing the campaign's reach online before and during race weekend.",
    details: [
      "Comfortable posting and sharing on Instagram, Facebook, or similar platforms",
      "Can help before race weekend (spreading the word) and/or during (real-time updates)",
      "No professional experience required, just willingness to help amplify",
    ],
  },
  {
    id: "Invite For The 22",
    title: "Invite For The 22",
    description:
      "Already training for, riding, or hosting your own athletic event? Invite For The 22 to be part of it — extending the mission beyond race weekend.",
    details: [
      "Works with any race, ride, ruck, or other athletic event you're already doing",
      "For The 22 can show up as a table, a mention, or a named partner",
      "Helps extend awareness and fundraising for veteran- and first-responder-focused causes",
    ],
  },
] as const;

/**
 * A room block is being arranged at The Chattanoogan for race weekend for
 * anyone traveling in to help or cheer — null until the booking link is
 * live, at which point /get-involved switches from a "coming soon" note to
 * a real "Book Your Room" button (same pattern as RACE_INFO's
 * registrationUrl above).
 */
export const CHATTANOOGAN_HOTEL_BLOCK_URL: string | null = null;

/**
 * Bonfire fundraising store — linked from the campaign's /shop and directly
 * from the campaign homepage's MerchTicker
 * (src/components/campaign/merch-ticker.tsx). 100% of net profit is paid by
 * Bonfire directly to a recipient in MERCH_BENEFICIARIES; For The 22 never
 * takes possession of merchandise proceeds. Bonfire annotates which of the
 * two beneficiaries each individual item supports directly on the product
 * listing — this site doesn't track that split per item, only the two
 * organizations it can go to.
 */
export const MERCH_STORE_URL = "https://www.bonfire.com/store/for-the-22/";

/** Recipients of net Bonfire store profit, split per item on Bonfire — see MERCH_STORE_URL. */
export const MERCH_BENEFICIARIES = ["Mighty Oaks Foundation", "Veterans and Athletes United"];

/**
 * Generic category teasers for the campaign homepage's shop hotlink. No
 * per-item product data exists locally (Bonfire is a fully external store —
 * see MERCH_STORE_URL), so these are category-level labels rather than named
 * products, avoiding any drift from what's actually for sale.
 */
export const SHOP_CATEGORIES = [
  { label: "Apparel", description: "Tees, tanks, and hoodies" },
  { label: "Headwear", description: "Hats and beanies" },
  { label: "Accessories", description: "Stickers, bags, and more" },
] as const;

/**
 * The org's own non-fundraising store — sold through Exray, distinct from
 * MERCH_STORE_URL (the campaign's Bonfire store, which pays 100% of net
 * profit to MERCH_BENEFICIARIES). 100% of Exray proceeds go directly to
 * mission costs (equipment, training, campaign expenses) instead — never to
 * a named beneficiary. Linked from the org's /store page only — the
 * campaign's /shop is a real fundraiser (Bonfire) and doesn't carry this.
 */
export const MISSION_STORE_URL = "https://exray.cc/collections/for-the-22-store?code=VTTAUZ7Y";

/**
 * Social profile links for the footer's "Follow" list. Empty by default —
 * intentionally not a placeholder set of fake icons; add entries only with
 * real, confirmed profile URLs. See SocialLinks, which renders nothing
 * while this is empty (same "hide, don't fake" rule as the rest of the
 * site — see README's Eliminating Placeholder Content).
 */
export const SOCIAL_LINKS: { platform: string; label: string; url: string }[] = [
  { platform: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=61594694740294" },
  { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/triforthe22/" },
  { platform: "youtube", label: "YouTube", url: "https://www.youtube.com/@forthe22live" },
  { platform: "x", label: "X", url: "https://x.com/For_the_22" },
];

/**
 * Cody's own Strava athlete profile — not part of SOCIAL_LINKS/the footer's
 * "Follow" list (those are the campaign's own accounts), just linked
 * directly from the Strava section on /journal. See "Strava Training
 * Snapshot" in README for the live activity feed this athlete ID also
 * backs.
 */
export const STRAVA_PROFILE_URL = "https://www.strava.com/athletes/99955843";

/**
 * The current campaign as a data object rather than hard-coded page
 * markup — the code-level seam a future multi-campaign Supabase schema
 * would plug into. The `campaign` table itself is still single-row for
 * now; that's a real migration worth doing deliberately once a second
 * campaign (Run/Ride/Ruck For The 22) is actually being built, not
 * speculatively right before launch.
 */
export const CURRENT_CAMPAIGN = {
  movement: SITE_NAME,
  name: CAMPAIGN_NAME,
  goal: FUNDRAISING_GOAL,
  type: "triathlon",
  event: "IRONMAN 70.3 Chattanooga",
  eventUrl: RACE_INFO.courseInfoUrl,
  beneficiaries: ["Mighty Oaks Foundation", "Veterans and Athletes United"],
} as const;

/**
 * Everything specific to the RuckUp22 Huntsville event — the one real page
 * at /ruck-home reads entirely from this object. Deliberately a single
 * flexible community event, not a race: participants can ruck the full 22
 * miles, walk any distance, or do it at another location/date entirely —
 * see the description fields below, which are the actual event terms, not
 * a simplification of them.
 *
 * Important organizational distinction: RuckUp22 Huntsville itself is
 * organized by RuckUp 22, Inc. (see RUCK_EVENT_ORGANIZER below), a
 * separate 501(c)(3) — not by For The 22. Cody is registering to
 * participate in person, and "Ruck For The 22" is his own participation
 * and parallel fundraising effort alongside it, the same relationship
 * Tri For The 22 has to IRONMAN 70.3 Chattanooga (an event For The 22
 * doesn't organize either). Event registration/ticket proceeds go to
 * RUCK_EVENT_BENEFICIARIES, chosen by RuckUp 22, Inc. — separate from
 * `beneficiaries` below, Cody's own usual campaign causes.
 */
export const RUCK_EVENT_INFO = {
  name: "RuckUp22 Huntsville",
  year: "2026",
  // 08:00 local (Central) on October 24, 2026.
  eventDate: "2026-10-24T08:00:00-05:00" as string | null,
  eventDateDisplay: "October 24, 2026 · 0800",
  location: "Aldridge Creek Greenway, Huntsville, Alabama",
  locationDetail:
    "Huntsville-area participants are encouraged to use the Aldridge Creek Greenway, starting anywhere from Ditto Landing to Bailey Cove Road. The path is open to the public and accessible at multiple points.",
  formatNote:
    "Attempt to ruck the full 22 miles, or walk any distance with family and friends to raise awareness for the RuckUp22 cause. Other hiking/walking locations in your local area, and dates of your choosing, are also welcome.",
  personalNote:
    "Cody is registering to ruck the full 22 miles in person in Huntsville — join him there, or ruck/walk your own distance wherever you are.",
  ticketUrl:
    "https://www.eventbee.com/v/2026-ruckup22-huntsville/event?eid=218120732#/tickets",
  /** Cody's own usual campaign beneficiaries (same two as Tri For The 22's CURRENT_CAMPAIGN.beneficiaries) — see partners.ts for the shared record. Distinct from RUCK_EVENT_BENEFICIARIES below. */
  beneficiaries: ["Mighty Oaks Foundation", "Veterans and Athletes United"],
} as const;

/** RuckUp22 Huntsville's own organizing entity — see RUCK_EVENT_INFO's doc comment for why this is distinct from For The 22. */
export const RUCK_EVENT_ORGANIZER = {
  name: "RuckUp 22, Inc.",
  ein: "88-3844658",
} as const;

/**
 * Who RuckUp22 Huntsville's own registration/ticket proceeds support —
 * chosen by RuckUp 22, Inc., not by Cody or For The 22 (see
 * RUCK_EVENT_INFO's doc comment). Plain data, not a `partners` row: these
 * aren't Tri For The 22 beneficiaries, and that shared table's
 * `description` field hard-codes "part of Tri For The 22" copy that
 * wouldn't apply here. EIN/501(c)(3)/donate-page details confirmed
 * directly from each organization's own website.
 */
export const RUCK_EVENT_BENEFICIARIES = [
  {
    name: "The Battle Buddy Foundation",
    description:
      "Provides highly trained psychiatric and mobility service dogs, at no cost, to veterans of all eras living with PTSD, traumatic brain injury, and physical limitations.",
    websiteUrl: "https://www.tbbf.org",
    donationUrl: "https://www.tbbf.org/donate-now/",
    ein: "46-2069571",
  },
  {
    name: "Tunnel to Towers Foundation",
    description:
      "Provides mortgage-free homes to Gold Star and fallen first responder families with young children, and builds specially adapted smart homes for catastrophically injured veterans and first responders.",
    websiteUrl: "https://www.t2t.org",
    donationUrl: "https://dogood.t2t.org/give/320847/#!/donation/checkout",
    ein: "02-0554654",
  },
] as const;

/**
 * Ruck's header nav — the home page's Completed / Next Missions tabs (the
 * hash picks the tab, see MissionTabs) and its beneficiaries section. Each
 * completed mission's own page lives at /missions/<slug>.
 */
export const RUCK_NAV_LINKS: NavLink[] = [
  // The campaign is complete, so there's no "Next Missions" link.
  { label: "Completed Missions", href: "/#completed" },
  { label: "Beneficiaries", href: "/#beneficiaries" },
];

export const RUCK_DONATE_LINK: NavLink = { label: "Donate", href: "/#beneficiaries" };

/**
 * Per-campaign header/footer branding, keyed by the CampaignSlug that
 * src/lib/site-mode.ts derives from the request host. Header/Footer/
 * MobileMenu read from here instead of hard-coding one campaign's constants,
 * so a visitor on ruck.forthe22.org sees Ruck's own name/logo/nav.
 * Ruck only has a dark-background mark so far (white text, transparent —
 * see brand/ruck-logo-white-source.png) — logoLight falls back to the real
 * org mark (logo.png) until a light-background/black-text version exists,
 * rather than showing white-on-white in the header.
 */
export const CAMPAIGNS: Record<
  CampaignSlug,
  {
    name: string;
    url: string;
    /** Short, used in the app shell's <title> template and OG/Twitter cards. */
    tagline: string;
    /** One sentence, used as the app shell's default meta description. */
    description: string;
    navLinks: NavEntry[];
    logoLight: string;
    logoDark: string;
    /** The mark already spells out the campaign name (Live's badge) — header/footer show it larger and drop the redundant text name. */
    logoCarriesName?: boolean;
    /** Text lockup shown beside the logo instead of `name` — a small tracked eyebrow over a large Anton word (SEEN's "For The 22 / Seen"). */
    lockup?: { eyebrow: string; word: string };
    primaryCta: NavLink & { external?: boolean };
    /** A small text link back to the permanent For The 22 parent mission. */
    parentLink?: NavLink;
    /** Cross-domain link to the org's /crisis page — see CRISIS_LINK's doc comment above. Every campaign sets this to the same CRISIS_LINK constant. */
    crisisLink?: NavLink;
  }
> = {
  ruck: {
    name: RUCK_CAMPAIGN_NAME,
    url: RUCK_CAMPAIGN_URL,
    tagline: "Rucking for Veteran Suicide Awareness",
    description: `${RUCK_CAMPAIGN_NAME} — Cody Hitson's rucking missions raising awareness and funds for veteran-focused nonprofit organizations.`,
    navLinks: RUCK_NAV_LINKS,
    logoLight: "/logo.png",
    logoDark: "/ruck-logo-white.png",
    primaryCta: RUCK_DONATE_LINK,
    parentLink: PARENT_INITIATIVE_LINK,
    crisisLink: CRISIS_LINK,
  },
  live: {
    name: LIVE_CAMPAIGN_NAME,
    url: LIVE_CAMPAIGN_URL,
    tagline: "A Night of Community and Connection Through Music",
    description:
      "A live-music initiative bringing veterans, first responders, their families, and the communities that support them together — starting with a flagship benefit concert in Huntsville, Alabama.",
    navLinks: LIVE_NAV_LINKS,
    // The STAGES logo (public/brand/stages/logo-transparent.webp) has a glow made for
    // dark backgrounds, so it isn't usable as a header mark; the org logo stands in.
    logoLight: "/logo.png",
    logoDark: "/logo-white.png",
    primaryCta: { label: "Get on the List", href: "/#list" },
    parentLink: PARENT_EVENT_LINK,
    crisisLink: CRISIS_LINK,
  },
  seen: {
    name: SEEN_CAMPAIGN_NAME,
    url: SEEN_CAMPAIGN_URL,
    tagline: "Every Life Has a Story Worth Seeing",
    description:
      "An art initiative making the people behind the uniforms visible — veterans, first responders, and their families, their stories interpreted by visual artists.",
    navLinks: SEEN_NAV_LINKS,
    // No SEEN mark — the org ring plus a text lockup carries the name.
    logoLight: "/brand/ring-logo.webp",
    logoDark: "/brand/ring-logo.webp",
    lockup: { eyebrow: "For The 22", word: "Seen" },
    primaryCta: { label: "Get on the List", href: "/#list" },
    parentLink: PARENT_EVENT_LINK,
    crisisLink: CRISIS_LINK,
  },
  "22": {
    name: EVENT22_CAMPAIGN_NAME,
    url: EVENT22_CAMPAIGN_URL,
    tagline: "November 21–22, 2026 · 22 Minutes, 22 Times",
    description:
      "Join 22 For the 22: complete 22 sessions of 22 minutes of movement while raising awareness and support for veterans, first responders, and suicide prevention.",
    navLinks: EVENT22_NAV_LINKS,
    // No light-background mark exists yet (same situation Ruck is in) —
    // falls back to the real org mark rather than white-on-white.
    logoLight: "/logo.png",
    logoDark: "/22-for-the-22-logo-white.png",
    primaryCta: { label: "Register Free", href: "/#register" },
    parentLink: PARENT_EVENT_LINK,
    crisisLink: CRISIS_LINK,
  },
};

/**
 * mission_partners.associated_campaigns tag → human-readable campaign name.
 * "22-for-the-22" (not "22") matches the tag 22forthe22/page.tsx already
 * writes for giveaway supporters — see supabase/2026-10-08-tag-tri-mission-partners.sql.
 * Used anywhere a partner's raw tags would otherwise render verbatim (e.g.
 * "Supports: tri") instead of as finished public copy.
 */
export const ASSOCIATED_CAMPAIGN_LABELS: Record<string, string> = {
  tri: CAMPAIGN_NAME,
  ruck: CAMPAIGNS.ruck.name,
  live: CAMPAIGNS.live.name,
  seen: CAMPAIGNS.seen.name,
  "22-for-the-22": CAMPAIGNS["22"].name,
};

/** Maps each tag in `tags` through ASSOCIATED_CAMPAIGN_LABELS, falling back to the raw tag only for an unrecognized one (should not happen in practice). */
export function formatAssociatedCampaigns(tags: string[]): string {
  return tags.map((tag) => ASSOCIATED_CAMPAIGN_LABELS[tag] ?? tag).join(", ");
}
