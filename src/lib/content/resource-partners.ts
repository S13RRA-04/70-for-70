/**
 * /resource-partners: the For The 22 Resource Access Network — a free,
 * no-obligation program for organizations (departments, installations,
 * VSOs, hospitals, employers, churches, universities, clinicians) that want
 * to put the resource directory in front of the people they serve.
 *
 * Enrollment posts to the shared /api/inquiries pipeline as "Mission
 * Partnership" with a "Resource Access Network enrollment" header in the
 * message (the same pattern as the Ambassador and Founding Team forms), so no
 * new inquiries.interest value or migration is needed.
 *
 * Audience links are plain directory filters (?who=, ?need=, /resources/<state>)
 * — no new data. QR codes on the printable kit (/resource-partners/kit) add
 * utm_* params so the admin analytics UTM breakdown shows aggregate scans per
 * partner and audience. Never anything about an individual's searches.
 */

import type { AudienceId } from "@/lib/resources/directory";

export const RESOURCE_PARTNERS_PATH = "/resource-partners";
export const RESOURCE_PARTNERS_KIT_PATH = "/resource-partners/kit";

export const RESOURCE_NETWORK_NAME = "Resource Access Network";
export const RESOURCE_PARTNERS_HEADLINE = "Put trusted support within reach";
export const RESOURCE_PARTNERS_LEAD =
  "The For The 22 Resource Access Network is a free program for organizations that serve veterans, first responders, and their families. We give you the materials. You put our reviewed resource directory where your people will find it.";

/** The short promise repeated on the page and in the kit copy. */
export const RESOURCE_NETWORK_PROMISE = "Together, we make trusted support easier to find for those who serve and the families who serve beside them.";

/** One-line terms, shown as chips under the hero. */
export const RESOURCE_NETWORK_TERMS: readonly string[] = ["Free to join", "No fundraising asks", "No exclusivity", "No endorsement required"];

/* ---------------------------------------------------------------------------
 * Who it's for
 * ------------------------------------------------------------------------- */

export const RESOURCE_PARTNER_ORG_TYPES: readonly string[] = [
  "Police or sheriff's office",
  "Fire department",
  "EMS agency",
  "Dispatch or 911 center",
  "Corrections agency",
  "Military installation or unit",
  "Veterans service office",
  "Veteran service organization",
  "Hospital or health system",
  "Mental health practice",
  "Employer or employee assistance program",
  "Church or faith community",
  "College or university",
  "School or district",
  "Community organization",
  "Other",
];

/** Who the page addresses, with the person who usually says yes. */
export const RESOURCE_PARTNER_AUDIENCES: readonly { title: string; contact: string }[] = [
  { title: "Police, fire, EMS & dispatch", contact: "Chiefs, wellness and peer support coordinators" },
  { title: "Military installations", contact: "Family readiness, chaplains, installation support" },
  { title: "Veterans service offices & VSOs", contact: "Service officers, post and chapter leaders" },
  { title: "Hospitals & clinicians", contact: "Case management, discharge planning, social work" },
  { title: "Employers & EAPs", contact: "HR, benefits, veteran employee groups" },
  { title: "Churches & universities", contact: "Care ministries, veteran services, counseling centers" },
];

/* ---------------------------------------------------------------------------
 * Participation levels — levels of involvement, not sponsorship tiers.
 * ------------------------------------------------------------------------- */

export interface ParticipationLevel {
  id: "distributor" | "access" | "strategic";
  name: string;
  commitment: string;
  body: string;
  examples: readonly string[];
}

export const PARTICIPATION_LEVELS: readonly ParticipationLevel[] = [
  {
    id: "distributor",
    name: "Resource Distributor",
    commitment: "Minimal commitment",
    body: "Share the directory once or whenever it fits, in print, by email, on social media, or on your website.",
    examples: ["Post a flyer in a breakroom or lobby", "Keep pocket cards at the front desk", "Send one announcement email"],
  },
  {
    id: "access",
    name: "Resource Access Partner",
    commitment: "Ongoing",
    body: "Make the directory a standing part of how you support your people, from onboarding to wellness programs.",
    examples: ["Link it from your intranet or website", "Include cards in new-hire or discharge packets", "Add it to wellness and peer support materials"],
  },
  {
    id: "strategic",
    name: "Strategic Resource Partner",
    commitment: "Active collaboration",
    body: "Work with us to find missing resources, improve listings for your community, and plan outreach together.",
    examples: ["Flag gaps and outdated listings", "Co-host a resource fair or briefing", "Help reach similar organizations"],
  },
];

/* ---------------------------------------------------------------------------
 * What partners receive
 * ------------------------------------------------------------------------- */

export const KIT_CONTENTS: readonly { title: string; body: string }[] = [
  { title: "Awareness poster", body: "Letter-size poster for breakrooms, lobbies, and common areas, with a QR code to the directory." },
  { title: "Pocket resource cards", body: "Business-card size, ten to a sheet. A general card plus versions for each audience you serve." },
  { title: "Audience QR sheet", body: "Every audience link on one page, for bulletin boards, binders, and briefings." },
  { title: "Social & signage graphics", body: "A square social media graphic and a widescreen slide for lobby screens, each with its own QR code." },
  { title: "Ready-to-send copy", body: "Announcement email, social post, and website text you can paste and send." },
  { title: "Website link", body: "A link and badge for your website or intranet that opens the directory, pre-filtered if you like." },
  { title: "Audience-specific links", body: "Direct links to resources for officers, firefighters, veterans, families, and more." },
];

/* ---------------------------------------------------------------------------
 * Audience-specific directory links
 * ------------------------------------------------------------------------- */

export interface AudienceLink {
  /** Stable id; used in QR utm_campaign values, so never rename one after printing. */
  id: string;
  label: string;
  /** Card headline ("Support for firefighters"). */
  cardLabel: string;
  description: string;
  /** Site-relative directory path. */
  path: string;
}

function audiencePath(who: AudienceId) {
  return `/resources?who=${who}`;
}

export const GENERAL_AUDIENCE_LINK: AudienceLink = {
  id: "general",
  label: "Everyone",
  cardLabel: "Support for those who serve",
  description: "The full directory, for veterans, first responders, and families alike.",
  path: "/resources",
};

export const AUDIENCE_LINKS: readonly AudienceLink[] = [
  { id: "veteran", label: "Veterans", cardLabel: "Support for veterans", description: "Health care, benefits, peer support, housing, and careers after service.", path: audiencePath("veteran") },
  { id: "military", label: "Active military", cardLabel: "Support for service members", description: "Active duty, Guard, and Reserve: confidential counseling, family and transition help.", path: audiencePath("military") },
  { id: "le", label: "Law enforcement", cardLabel: "Support for law enforcement", description: "Officer wellness, peer support, and confidential counseling.", path: audiencePath("le") },
  { id: "fire", label: "Fire service", cardLabel: "Support for firefighters", description: "Firefighter behavioral health, peer support, and treatment programs.", path: audiencePath("fire") },
  { id: "ems", label: "EMS", cardLabel: "Support for EMS", description: "Programs for paramedics and EMTs carrying the weight of the call.", path: audiencePath("ems") },
  { id: "dispatch", label: "Dispatch", cardLabel: "Support for dispatchers", description: "Support for 911 telecommunicators, the first of the first responders.", path: audiencePath("dispatch") },
  { id: "corrections", label: "Corrections", cardLabel: "Support for corrections", description: "Wellness and peer support for corrections officers and staff.", path: audiencePath("corrections") },
  { id: "family", label: "Families", cardLabel: "Support for families", description: "Spouses, partners, caregivers, and survivors.", path: audiencePath("family") },
  { id: "children", label: "Children & dependents", cardLabel: "Support for military kids", description: "Programs for service-connected children: school, camps, counseling.", path: "/resources?need=children" },
];

export const STATE_LINKS: readonly AudienceLink[] = [
  { id: "al", label: "Alabama", cardLabel: "Support in Alabama", description: "Alabama programs plus nationwide resources.", path: "/resources/al" },
  { id: "tn", label: "Tennessee", cardLabel: "Support in Tennessee", description: "Tennessee programs plus nationwide resources.", path: "/resources/tn" },
];

export const ALL_KIT_LINKS: readonly AudienceLink[] = [GENERAL_AUDIENCE_LINK, ...AUDIENCE_LINKS, ...STATE_LINKS];

export function findKitLink(id: string | undefined | null): AudienceLink {
  return ALL_KIT_LINKS.find((link) => link.id === id) ?? GENERAL_AUDIENCE_LINK;
}

/** Optional partner code on the kit URL (?partner=madison-pd). Lowercase letters, digits, dashes; anything else is dropped. */
export function parsePartnerCode(raw: string | string[] | undefined): string | null {
  const value = (Array.isArray(raw) ? raw[0] : raw)?.trim().toLowerCase() ?? "";
  return /^[a-z0-9][a-z0-9-]{0,39}$/.test(value) ? value : null;
}

export type KitMedium = "qr" | "web" | "email" | "social" | "widget" | "signage";

/**
 * The URL a QR code or printed link opens. Counted only in aggregate: the
 * analytics UTM breakdown groups page views by source (network or partner),
 * medium, and campaign (audience).
 */
export function trackedLinkUrl(siteUrl: string, link: AudienceLink, { partner, medium }: { partner: string | null; medium: KitMedium }): string {
  const url = new URL(link.path, siteUrl);
  url.searchParams.set("utm_source", partner ? `ran-${partner}` : "ran");
  url.searchParams.set("utm_medium", medium);
  url.searchParams.set("utm_campaign", link.id);
  return url.toString();
}

/** What's printed under a QR code: short, typeable, untracked. */
export function displayUrl(siteUrl: string, link: AudienceLink): string {
  const url = new URL(link.path, siteUrl);
  return `${url.host}${url.pathname}${url.search}`;
}

/* ---------------------------------------------------------------------------
 * Participating organizations
 *
 * Add an organization ONLY after it has said yes, in writing, to being named
 * (the enrollment form's "may name our organization publicly" box, or an
 * email). The list renders nothing while empty.
 *
 * `landingPage: true` also publishes /resource-partners/<slug>, a page for
 * that organization's people with its name on it. That needs its own
 * explicit approval: the organization should see the page before it is
 * shared. `slug` doubles as the kit's partner code (?partner=<slug>), so QR
 * scans from its materials are counted under the same name. Never rename a
 * slug after materials are printed.
 * ------------------------------------------------------------------------- */

export interface NetworkParticipant {
  slug: string;
  name: string;
  /** One of RESOURCE_PARTNER_ORG_TYPES. */
  type: string;
  area: string;
  url?: string;
  /** YYYY-MM-DD. */
  joined: string;
  /** Publish /resource-partners/<slug>. Needs the organization's explicit approval. */
  landingPage?: boolean;
  /** For the landing page: who its people are, as AUDIENCE_LINKS / STATE_LINKS ids, most relevant first. */
  audiences?: readonly string[];
  /** For the landing page: "personnel and their families", "members", "students", ... */
  peopleLabel?: string;
}

export const NETWORK_PARTICIPANTS: readonly NetworkParticipant[] = [];

export function getParticipant(slug: string): NetworkParticipant | undefined {
  return NETWORK_PARTICIPANTS.find((participant) => participant.slug === slug);
}

export function participantLandingPages(): NetworkParticipant[] {
  return NETWORK_PARTICIPANTS.filter((participant) => participant.landingPage);
}

/* ---------------------------------------------------------------------------
 * Privacy commitments
 * ------------------------------------------------------------------------- */

export const RESOURCE_NETWORK_PRIVACY: readonly string[] = [
  "No account, sign-in, or personal information is needed to use the directory.",
  "Nothing a person types into the directory search is saved.",
  "We measure reach only in aggregate (how many visits came from a partner's materials), never who searched or what they looked for.",
  "We never report an individual's use of the directory to an employer, agency, or anyone else.",
];

/** Form options. */
export const DISTRIBUTION_METHODS: readonly string[] = [
  "Posters or flyers",
  "Pocket cards",
  "Email or newsletter",
  "Website or intranet",
  "Social media",
  "Digital signage",
  "Briefings, roll call, or trainings",
  "Onboarding or discharge packets",
];

export const POPULATIONS_SERVED: readonly string[] = [
  "Veterans",
  "Active duty, Guard, or Reserve",
  "Law enforcement",
  "Fire service",
  "EMS",
  "Dispatch",
  "Corrections",
  "Families and caregivers",
  "Children and students",
  "General public",
];

/* ---------------------------------------------------------------------------
 * Ready-to-send copy for the kit page. `{link}` is replaced with the partner's
 * tracked directory link.
 * ------------------------------------------------------------------------- */

export const KIT_COPY: readonly { id: string; title: string; medium: KitMedium; text: string }[] = [
  {
    id: "email",
    medium: "email",
    title: "Announcement email",
    text: `Subject: Free, confidential support resources for you and your family

We've joined the For The 22 Resource Access Network to make it easier to find trusted support when you or someone you love needs it.

For The 22 maintains a free directory of reviewed programs for veterans, first responders, and their families, covering mental health, peer support, family assistance, financial help, physical wellness, and more.

No account is needed and nothing you search is saved.

Find support: {link}

If you or someone you know is in crisis, call or text 988, then press 1 for the Veterans Crisis Line.`,
  },
  {
    id: "social",
    medium: "social",
    title: "Social media post",
    text: `We're proud to join the For The 22 Resource Access Network. Free, reviewed support for veterans, first responders, and their families, from mental health and peer support to family and financial help. No account needed.

{link}

In crisis? Call or text 988, press 1.`,
  },
  {
    id: "website",
    medium: "web",
    title: "Website or intranet text",
    text: `Support for those who serve
Find free, reviewed resources for veterans, first responders, and their families through the For The 22 resource directory. No account needed, and nothing you search is saved.
{link}`,
  },
];
