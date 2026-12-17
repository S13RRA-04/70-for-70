/**
 * /speaking: requests for Cody to speak. Every talk stays inside what the
 * approved bios in press.ts support; don't add a topic the bios don't back.
 *
 * Requests post to the shared /api/inquiries pipeline as "Other" with a
 * "Speaking request" header in the message (the Ambassador/Founding Team
 * pattern), so no new inquiries.interest value is needed.
 *
 * SPEAKING_TERMS states the capacity Cody speaks in and that there is no fee.
 * It needs Cody's confirmation (federal ethics) before this page ships, and
 * any change to it needs the same.
 */

export const SPEAKING_PATH = "/speaking";
export const SPEAKING_HEADLINE = "Bring the mission to your people";
export const SPEAKING_LEAD =
  "Cody Hitson speaks to organizations, congregations, classrooms, and teams about service, recovery, and making help easier to find, and about what any community can do for those who serve.";

export const SPEAKING_TERMS =
  "Cody speaks as a private citizen and the founder of For The 22, not on behalf of any employer or government entity. There is no speaking fee.";

export interface Talk {
  id: string;
  title: string;
  summary: string;
  bestFor: string;
}

export const TALKS: readonly Talk[] = [
  {
    id: "weight",
    title: "The Weight We Carry",
    summary:
      "Seven years as a Navy combat journalist, coming home, and the recovery that changed everything. An honest look at the invisible cost of service and why reaching out is so hard.",
    bestFor: "Civic clubs, congregations, veteran organizations",
  },
  {
    id: "right-help",
    title: "The Right Help at the Right Time",
    summary:
      "Why finding support is harder than it should be, what good help looks like, and how For The 22's free resource directory puts it within reach.",
    bestFor: "First responder agencies, employers, HR and wellness teams, clinicians",
  },
  {
    id: "momentum",
    title: "Movement Creates Momentum",
    summary: "Endurance as mission: training for IRONMAN 70.3, rucking for the 22, and how shared effort turns awareness into action.",
    bestFor: "Gyms, running and tri clubs, schools, teams",
  },
  {
    id: "family",
    title: "Behind Every Uniform Is a Family",
    summary: "What service asks of spouses and kids, and how ROOTS For The 22 helps schools and communities support military-connected children.",
    bestFor: "Schools, PTAs, family readiness groups, churches",
  },
  {
    id: "action",
    title: "From Awareness to Action",
    summary:
      "Practical ways any organization can stand with those who serve, from sharing trusted resources to hosting an event or becoming a partner.",
    bestFor: "Businesses, employee resource groups, chambers, Rotary and Kiwanis",
  },
];

export const SPEAKING_FORMATS: readonly string[] = [
  "Keynote or talk (20 to 45 minutes)",
  "Panel or fireside conversation",
  "Staff briefing, roll call, or training",
  "Classroom or youth group",
  "Virtual session",
];

export const AUDIENCE_SIZES: readonly string[] = ["Under 25", "25 to 100", "100 to 500", "500+"];
