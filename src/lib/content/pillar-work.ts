/**
 * What each mission pillar actually does today, in plain language, with its
 * key links, for /about. Update here when a program launches or ends.
 */
export interface PillarWork {
  id: "connection" | "mobilization" | "impact";
  pillar: string;
  title: string;
  body: string;
  links: readonly { label: string; href: string }[];
}

export const PILLAR_WORK: readonly PillarWork[] = [
  {
    id: "connection",
    pillar: "Connection",
    title: "Find Support",
    body: "Reviewed programs, crisis lines, a private depression check-in, and messages of support from public figures.",
    links: [
      { label: "Resource directory", href: "/resources" },
      { label: "Depression check-in", href: "/resources/check-in" },
      { label: "Voices For The 22", href: "/voices" },
    ],
  },
  {
    id: "mobilization",
    pillar: "Mobilization",
    title: "Get Involved",
    body: "Campaigns with a finish line, ongoing initiatives, and volunteers to carry them.",
    links: [
      { label: "Campaigns & initiatives", href: "/campaigns" },
      { label: "ROOTS For The 22", href: "/roots" },
      { label: "Volunteer", href: "/volunteer" },
    ],
  },
  {
    id: "impact",
    pillar: "Impact",
    title: "See the Impact",
    body: "Every campaign raises money for confirmed nonprofits. Donors give to them directly, and we publish the totals.",
    links: [
      { label: "Impact report", href: "/impact" },
      { label: "The $70K Mission", href: "/70k" },
      { label: "Transparency", href: "/transparency" },
    ],
  },
];
