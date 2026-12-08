/**
 * ROOTS For The 22 (/roots): mental health education and support for the
 * children of service members, veterans, and first responders.
 *
 * Ground rules for editing:
 * - Outreach is not partnership. Organizations contacted go in
 *   ROOTS_OUTREACH and are shown as "Initial community outreach". Move one
 *   into ROOTS_PARTNERS only once it has formally agreed, in writing.
 * - Partners, participating schools, and metrics start empty and their
 *   sections stay hidden until there's something real to show. Never add a
 *   testimonial, figure, or logo without the source's permission.
 * - ROOTS facilitates education and resource connections; it does not
 *   provide clinical mental health services, and the page says so.
 * - Copy spells out "children of military personnel, veterans, and first
 *   responders" once (ROOTS_MISSION) and says "service-connected kids" or
 *   "these families" after that.
 */

export const ROOTS_NAME = "ROOTS For The 22";
export const ROOTS_PATH = "/roots";
export const ROOTS_TAGLINE = "Stronger Roots. Stronger Futures.";

/** The one place the full audience is spelled out. */
export const ROOTS_MISSION =
  "ROOTS helps the children of military personnel, veterans, and first responders understand their emotions, build resilience, and ask for help, by connecting their schools and families with trusted mental health education and support.";

/** Short stage tag in the hero. Update as partnerships are confirmed. */
export const ROOTS_STATUS_TAG = "Early stage · Building partnerships in Huntsville";

/** Five short items, shown in two columns. */
export const ROOTS_CHALLENGES: readonly string[] = [
  "Deployments and long absences",
  "A parent's PTSD, injury, or occupational trauma",
  "Worry about a parent's safety",
  "Frequent moves and lost friendships",
  "Grief, loss, and pressure to stay strong",
];

export const ROOTS_EDUCATION_TOPICS: readonly string[] = [
  "Emotional literacy",
  "Anxiety and depression",
  "Healthy coping",
  "Creative expression",
  "Empathy and self-compassion",
  "Normalizing vulnerability",
  "Knowing when to seek support",
  "Supportive relationships",
];

/** What ROOTS does, as three action cards. Educate also shows ROOTS_EDUCATION_TOPICS as tags. */
export const ROOTS_ACTIONS: readonly { id: "connect" | "convene" | "educate"; title: string; body: string }[] = [
  {
    id: "connect",
    title: "Connect",
    body: "Link schools, counselors, and families with trusted mental health education, organizations, and support.",
  },
  {
    id: "convene",
    title: "Convene",
    body: "Bring school districts, military installations, first responder agencies, and community organizations together to strengthen the support already there.",
  },
  {
    id: "educate",
    title: "Educate",
    body: "Expand access to age-appropriate lessons that build emotional skills and make asking for help normal.",
  },
];

/** The education partner ROOTS is exploring with. Linked, never shown with its logo (no permission). */
export const ROOTS_EDUCATION_ORG = {
  name: "Kevin Love Fund",
  url: "https://kevinlovefund.org/about-the-curriculum/",
} as const;

export interface RootsOrganization {
  name: string;
  /** Optional public site, linked as text. Never a logo without written permission. */
  url?: string;
}

/** Contacted, not committed. Rendered under "Initial community outreach" with that caveat. */
export const ROOTS_OUTREACH: readonly RootsOrganization[] = [
  { name: "Huntsville City Schools" },
  { name: "Madison City Schools" },
  { name: "Madison County Schools" },
  { name: "Redstone Arsenal School Liaison Office" },
  { name: "Military Child Education Coalition", url: "https://militarychild.org/" },
];

/** Formally confirmed partners (written agreement on file). Empty hides the section. */
export const ROOTS_PARTNERS: readonly RootsOrganization[] = [];

/** Schools actively using ROOTS-connected programming. Empty hides the section. */
export const ROOTS_PARTICIPATING_SCHOOLS: readonly RootsOrganization[] = [];

/** Verified impact figures only, each with where the number comes from. Empty hides the section. */
export const ROOTS_METRICS: readonly { value: string; label: string; source: string }[] = [];
