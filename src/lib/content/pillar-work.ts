/**
 * What each mission pillar actually does today, in plain language, with its
 * key links. Shared by /mission and /about so both describe the work the
 * same way. Update here when a program launches or ends.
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
    body: "A directory of reviewed programs for veterans, first responders, and their families, crisis lines, a private depression check-in, and Voices For The 22: messages of support from public figures.",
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
    body: "Campaigns with a finish line, like Tri For The 22, and ongoing initiatives: ROOTS For The 22 for the children of those who serve, STAGES For the 22, and For The 22: SEEN. Plus volunteers and a founding team to build it.",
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
    body: "Every campaign raises money for confirmed nonprofits doing the work, toward one shared goal. Donors give directly to those organizations, and the totals are published.",
    links: [
      { label: "Impact report", href: "/impact" },
      { label: "The $70K Mission", href: "/70k" },
      { label: "Transparency", href: "/transparency" },
    ],
  },
];
