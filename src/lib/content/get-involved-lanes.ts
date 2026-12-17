/**
 * The three ways to give time to For The 22, defined side by side so the
 * Volunteer, Ambassador, and Founding Team pages never overlap. Volunteer =
 * flexible, as-available help. Ambassador = an ongoing presence for the
 * mission in your own community, on your own schedule. Founding Team = a
 * defined role with a set weekly commitment (or as-needed advising). Shown
 * on all three pages.
 */
export interface InvolvementLane {
  id: "volunteer" | "ambassador" | "founding-team";
  title: string;
  tagline: string;
  href: string;
  points: readonly { label: string; value: string }[];
  cta: string;
}

export const INVOLVEMENT_LANES: readonly InvolvementLane[] = [
  {
    id: "volunteer",
    title: "Volunteer",
    tagline: "Help when you can",
    href: "/volunteer",
    points: [
      { label: "Time", value: "As available. No weekly commitment." },
      { label: "What you do", value: "Events, one-off projects, expertise when questions come up, and introductions." },
      { label: "How to start", value: "Tell us what you'd like to help with." },
    ],
    cta: "Volunteer",
  },
  {
    id: "ambassador",
    title: "Ambassador",
    tagline: "Represent where you live",
    href: "/ambassadors",
    points: [
      { label: "Time", value: "Ongoing, on your own schedule." },
      { label: "What you do", value: "Share resources, open local doors, and rally your community around the campaigns." },
      { label: "How to start", value: "Apply, then a short conversation with Cody." },
    ],
    cta: "Become an ambassador",
  },
  {
    id: "founding-team",
    title: "Founding Team",
    tagline: "Own a part of the work",
    href: "/founding-team",
    points: [
      { label: "Time", value: "A set weekly commitment (2–8 hours), or as-needed advising." },
      { label: "What you do", value: "A defined coordinator or advisor role that can grow into a director role." },
      { label: "How to start", value: "Express interest in a role, then talk it through with Cody." },
    ],
    cta: "See the roles",
  },
];
