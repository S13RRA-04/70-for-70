import type { NavLink } from "@/types/content";
import { HAS_LISTED_AUCTION_ITEMS } from "@/lib/content/live-auction";

/**
 * The three mission pillars — the single source of truth for how the org
 * site is organized. The header/mobile nav, footer, homepage pillar cards,
 * and the cross-pillar links at the bottom of each hub page all read from
 * ORG_PILLARS, so renaming a pillar or moving a page between pillars is a
 * one-line change here.
 *
 * Page membership mirrors the `pillar` each page already passes to
 * PageHero (src/components/shared/page-hero.tsx) — keep the two in step.
 */
export type MissionPillar = "connection" | "mobilization" | "impact";

/** A page's pillar, or "neutral" for pages outside the three (About, Mission, legal). */
export type Pillar = MissionPillar | "neutral";

export const PILLAR_TEXT: Record<Pillar, string> = {
  connection: "text-help",
  mobilization: "text-olive",
  impact: "text-impact",
  neutral: "text-steel",
};

export const PILLAR_BORDER: Record<Pillar, string> = {
  connection: "border-help",
  mobilization: "border-olive",
  impact: "border-impact",
  neutral: "border-steel",
};

export interface OrgPillar {
  id: MissionPillar;
  number: "01" | "02" | "03";
  /** The pillar's own name — used in eyebrows ("01 · Connection"). */
  title: string;
  /** What a visitor wants from this pillar — used as the nav label. */
  navLabel: string;
  /** One line describing what the visitor finds here. */
  summary: string;
  /** The pillar's hub page; always the first entry in `links`. */
  hub: NavLink;
  links: NavLink[];
}

function pillar(config: Omit<OrgPillar, "links"> & { more: NavLink[] }): OrgPillar {
  const { more, ...rest } = config;
  return { ...rest, links: [rest.hub, ...more] };
}

export const ORG_PILLARS: readonly OrgPillar[] = [
  pillar({
    id: "connection",
    number: "01",
    title: "Connection",
    navLabel: "Find Support",
    summary: "Trusted resources for veterans, first responders, and their families — matched to who you are.",
    hub: { label: "Resource directory", href: "/resources" },
    more: [
      { label: "Crisis support", href: "/crisis" },
      { label: "First responder support", href: "/crisis#first-responders" },
      // What anyone can do for someone they're worried about (moved off /about).
      { label: "How to help someone", href: "/advocacy" },
      { label: "Memorial wall", href: "/memorial" },
      // The published Voices messages. Taking part (the talent portal) is
      // under Get Involved → Initiatives.
      { label: "Voices For The 22", href: "/voices" },
    ],
  }),
  pillar({
    id: "mobilization",
    number: "02",
    title: "Mobilization",
    navLabel: "Get Involved",
    summary: "Campaigns, volunteering, and everyday ways to turn awareness into action.",
    hub: { label: "Campaigns", href: "/campaigns" },
    more: [
      // Every way to give time, collapsed under Volunteer: organizations
      // (Resource partners), community representatives (Ambassadors), and
      // defined weekly roles (Founding Team).
      { label: "Volunteer", href: "/volunteer" },
      { label: "Resource partners", href: "/resource-partners", nested: true },
      { label: "Ambassadors", href: "/ambassadors", nested: true },
      { label: "Founding Team", href: "/founding-team", nested: true },
      // Initiatives: ongoing programs, as opposed to time-bound campaigns.
      // The Voices participation side (talent portal); the messages
      // themselves are under Find Support.
      { label: "Voices: Talent & Media", href: "/voices/talent", section: "Initiatives" },
      { label: "ROOTS For The 22", href: "/roots", section: "Initiatives" },
      { label: "STAGES For the 22", href: "/campaigns/stages", section: "Initiatives" },
      { label: "For The 22: SEEN", href: "/campaigns/seen", section: "Initiatives" },
    ],
  }),
  pillar({
    id: "impact",
    number: "03",
    title: "Impact",
    navLabel: "See the Impact",
    summary: "The fundraising behind the mission and the organizations it funds — Mighty Oaks and Veterans and Athletes United.",
    hub: { label: "Impact report", href: "/impact" },
    more: [
      { label: "Who we fund", href: "/impact#beneficiaries" },
      { label: "Donate", href: "/donate" },
      { label: "The $70K Mission", href: "/70k" },
      { label: "Transparency", href: "/transparency" },
    ],
  }),
];

export function getOrgPillar(id: MissionPillar): OrgPillar {
  const found = ORG_PILLARS.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown pillar: ${id}`);
  return found;
}

/**
 * Splits a dropdown's links into its ungrouped links followed by each
 * `section` (e.g. "Initiatives") in first-appearance order, for the desktop
 * and mobile menus. Link order within each part is preserved.
 */
export function navSections(links: NavLink[]): { section: string | null; links: NavLink[] }[] {
  const order: (string | null)[] = [null];
  const bySection = new Map<string | null, NavLink[]>([[null, []]]);
  for (const link of links) {
    const key = link.section ?? null;
    if (!bySection.has(key)) {
      bySection.set(key, []);
      order.push(key);
    }
    bySection.get(key)!.push(link);
  }
  return order.map((section) => ({ section, links: bySection.get(section)! })).filter((part) => part.links.length > 0);
}

/** "01 · Connection" — the eyebrow every pillar surface uses. */
export function pillarEyebrow(p: OrgPillar): string {
  return `${p.number} · ${p.title}`;
}

/**
 * Whether `pathname` is at or under `href` — ignores any #fragment on the
 * href, so "/crisis#first-responders" marks /crisis as current.
 */
export function isPathWithin(pathname: string, href: string): boolean {
  const base = href.split("#")[0] || "/";
  if (base === "/") return pathname === "/";
  return pathname === base || pathname.startsWith(`${base}/`);
}

/**
 * The single most specific nav href containing `pathname` (compared without
 * #fragments), or null. Nested sections can live in different pillars —
 * /voices is Connection while /voices/talent is Mobilization — so the header
 * marks only the group owning the longest match, never both.
 */
export function currentNavSection(pathname: string): string | null {
  const hrefs = [...ORG_PILLARS.flatMap((p) => p.links), ...ORG_SHOP_LINKS, ...ORG_ABOUT_LINKS].map((link) => link.href.split("#")[0] || "/");
  return hrefs.filter((href) => isPathWithin(pathname, href)).sort((a, b) => b.length - a.length)[0] ?? null;
}

/** The top-bar "Shop" group: For The 22's own store, the veteran-owned brand directory, and the guitar auction while it runs. Outside the three pillars. */
export const ORG_SHOP_LINKS: NavLink[] = [
  { label: "For The 22 Store", href: "/store" },
  { label: "Shop With Purpose", href: "/veteran-brands" },
  // The STAGES signed-guitar auction lives here, not on the homepage. Shown only
  // while items are listed: the auction page 404s otherwise.
  ...(HAS_LISTED_AUCTION_ITEMS ? [{ label: "Signed Guitar Auction", href: "/campaigns/stages/auction" }] : []),
];

/** The org nav/footer group that sits outside the three pillars. */
export const ORG_ABOUT_LINKS: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Partners & network", href: "/network" },
  // How the resource directory is vetted — an org policy page, so it sits
  // with About rather than under Find Support.
  { label: "Resource Standards", href: "/standards" },
  { label: "Press & Media", href: "/press" },
  { label: "Speaking", href: "/speaking" },
  // Every past Mission Brief issue (the signup itself is /newsletter, linked from the footer).
  { label: "Mission Brief archive", href: "/newsletter/issues" },
  // The observances For The 22 builds campaigns and stories around: what press and partners plan against.
  { label: "Awareness calendar", href: "/awareness" },
  { label: "Contact", href: "/contact" },
];
