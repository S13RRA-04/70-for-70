/**
 * /founding-team: the leadership structure For The 22 is recruiting into,
 * the first positions to fill, and an interest form partner organizations
 * can point candidates to.
 *
 * When a role is filled, set its `filledBy` (a name the person has agreed
 * to show) and the page swaps "Recruiting" for that name. Never list a
 * person without their permission.
 */

export const FOUNDING_TEAM_PATH = "/founding-team";

export const FOUNDER = {
  title: "Founder & Executive Director",
  name: "Cody Hitson",
  scope: "Vision, strategic partnerships, and organizational leadership",
} as const;

export interface LeadershipRole {
  id: "operations" | "outreach" | "development" | "communications";
  title: string;
  scope: string;
  /** Set once someone has accepted the role and agreed to be named. */
  filledBy?: string;
}

export const DIRECTOR_ROLES: readonly LeadershipRole[] = [
  { id: "operations", title: "Operations Director", scope: "Calendar, administration, logistics, and accountability" },
  { id: "outreach", title: "Community Outreach Director", scope: "Schools, ROOTS, resource providers, and community relationships" },
  { id: "development", title: "Development Director", scope: "Fundraising, sponsorships, grants, and donor relationships" },
  { id: "communications", title: "Communications Director", scope: "Voices For The 22, social media, press, and marketing" },
];

export type Priority = "Critical" | "High" | "Ongoing";

export interface FirstPosition {
  title: string;
  priority: Priority;
  commitment: string;
  /** Which leadership area it grows into, or "Advisor" / "Volunteer". */
  area: string;
  summary: string;
}

/** Who we need first, in priority order. */
export const FIRST_POSITIONS: readonly FirstPosition[] = [
  {
    title: "Operations Coordinator",
    priority: "Critical",
    commitment: "5–8 hours a week",
    area: "Operations",
    summary: "Keep the calendar, administration, logistics, and follow-through on track.",
  },
  {
    title: "Community Outreach Coordinator",
    priority: "Critical",
    commitment: "4–6 hours a week",
    area: "Community Outreach",
    summary: "Build relationships with schools, resource providers, and community partners, including ROOTS outreach.",
  },
  {
    title: "Fundraising Coordinator",
    priority: "High",
    commitment: "4–6 hours a week",
    area: "Development",
    summary: "Support fundraising, sponsorships, grants, and donor relationships.",
  },
  {
    title: "Social Media Coordinator",
    priority: "High",
    commitment: "3–5 hours a week",
    area: "Communications",
    summary: "Run our social channels and help share the mission, including Voices For The 22.",
  },
  {
    title: "Nonprofit Legal Advisor",
    priority: "High",
    commitment: "As needed",
    area: "Advisor",
    summary: "Advise on nonprofit formation, governance, and compliance.",
  },
  {
    title: "Financial Advisor / Treasurer",
    priority: "High",
    commitment: "2–3 hours a week",
    area: "Advisor",
    summary: "Help set up sound budgeting, financial controls, and reporting.",
  },
  {
    title: "Mental Health Education Advisor",
    priority: "High",
    commitment: "As needed",
    area: "Advisor",
    summary: "Guide ROOTS and our mental health resources with professional expertise.",
  },
  {
    title: "Event Volunteers",
    priority: "Ongoing",
    commitment: "Per event",
    area: "Volunteer",
    summary: "Help at campaign events and community gatherings.",
  },
];

/** Where For The 22 is headed as an organization, one paragraph per item. */
export const NONPROFIT_VISION: readonly string[] = [
  "For The 22 started as one veteran's mission. It's grown into a national resource directory, fundraising campaigns for veteran support organizations, Voices For The 22, and now ROOTS. Work like that needs more than one person to carry it.",
  "Today For The 22 is an independent initiative. Donations go directly to established nonprofits, and For The 22 doesn't receive or handle them.",
  "Building something that lasts means putting the right foundation in place: clear leadership roles, sound governance and finances, legal guidance, and programs that can outlast any one person. The founding team will build that foundation together.",
];
