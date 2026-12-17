/**
 * /ambassadors: recruiting For The 22 Ambassadors — people who represent the
 * mission in their own community. Sits between Volunteer (help when you can)
 * and Founding Team (a defined weekly role); see INVOLVEMENT_LANES in
 * get-involved-lanes.ts.
 *
 * Applications post to the shared /api/inquiries pipeline as "Volunteer"
 * with an "Ambassador application" header in the message (the same pattern
 * as the Founding Team form), so no new inquiries.interest value is needed.
 */

export const AMBASSADORS_PATH = "/ambassadors";

export const AMBASSADORS_HEADLINE = "Carry the mission where you live";
export const AMBASSADORS_LEAD =
  "Ambassadors are For The 22 in their own community. You share trusted resources, open doors to local partners, and rally people around the campaigns, on your own schedule.";

/** What an ambassador does. */
export const AMBASSADOR_DUTIES: readonly { title: string; body: string }[] = [
  {
    title: "Share trusted resources",
    body: "Put the resource directory and crisis support in front of the veterans, first responders, and families around you.",
  },
  {
    title: "Open local doors",
    body: "Introduce us to posts, departments, schools, businesses, and venues that want to support those who serve.",
  },
  {
    title: "Rally for the campaigns",
    body: "Share campaign news, bring people to events, and help each campaign reach further than it could alone.",
  },
  {
    title: "Represent at events",
    body: "Talk about For The 22 at community events, meetings, and gatherings you're already part of.",
  },
];

/** What we ask of every ambassador. */
export const AMBASSADOR_EXPECTATIONS: readonly string[] = [
  "Share For The 22 in your community regularly, in the ways that fit your life.",
  "Point people to vetted resources. Ambassadors aren't counselors: if someone is in crisis, connect them to 988 (press 1 for the Veterans Crisis Line).",
  "Represent For The 22 with care, honesty, and respect for everyone's story.",
  "Stay in touch, so we know what's happening in your community and how to help.",
];

/** Who we're looking for; the form's "Your connection to the mission" options. */
export const AMBASSADOR_CONNECTIONS: readonly string[] = [
  "Veteran",
  "Active duty, Guard, or Reserve",
  "First responder",
  "Military or first responder family",
  "Supporter",
];

export const AMBASSADOR_REASSURANCE =
  "You don't need a title, a platform, or a big network. You just need to care about the people around you and be willing to speak up for them.";
