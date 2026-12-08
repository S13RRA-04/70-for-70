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
 */

export const ROOTS_NAME = "ROOTS For The 22";
export const ROOTS_PATH = "/roots";
export const ROOTS_TAGLINE = "Stronger Roots. Stronger Futures.";

export const ROOTS_MISSION =
  "ROOTS For The 22 supports the mental health and emotional well-being of children of military personnel, veterans, and first responders through education, emotional resilience, community connection, and access to trusted support resources.";

export const ROOTS_HERO_LINES = [
  "Those who serve are not the only ones who sacrifice.",
  "Their children deserve the tools to understand their emotions, navigate adversity, develop resilience, and confidently seek support.",
] as const;

export const ROOTS_STATUS =
  "Launched for community engagement and exploratory outreach. Formal educational partnerships, participating schools, and program implementation are still in development.";

export const ROOTS_CHALLENGES: readonly string[] = [
  "Parental deployments and extended absences",
  "Exposure to the effects of parental PTSD and occupational trauma",
  "Anxiety about a parent's safety",
  "Frequent relocations and disrupted friendships",
  "Parental injuries, disabilities, and changes in family dynamics",
  "Grief, loss, and uncertainty",
  "Difficulty expressing emotions or asking for help",
  "Pressure to stay strong for their families",
];

export const ROOTS_APPROACH: readonly { pillar: "connection" | "mobilization" | "impact"; title: string; body: string }[] = [
  {
    pillar: "connection",
    title: "Connection",
    body: "Connect schools, educators, counselors, and service-connected families with trusted mental health education, organizations, and support resources.",
  },
  {
    pillar: "mobilization",
    title: "Mobilization",
    body: "Bring together school districts, military installations, first responder agencies, community organizations, and mental health education partners to strengthen existing support networks.",
  },
  {
    pillar: "impact",
    title: "Impact",
    body: "Expand access to educational opportunities that foster emotional literacy, healthy coping, empathy, resilience, and help-seeking.",
  },
];

export const ROOTS_EDUCATION_TOPICS: readonly string[] = [
  "Emotional awareness and literacy",
  "Understanding anxiety and depression",
  "Healthy coping strategies",
  "Creative expression",
  "Empathy and self-compassion",
  "Normalizing vulnerability",
  "Recognizing when to seek support",
  "Building supportive relationships",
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
