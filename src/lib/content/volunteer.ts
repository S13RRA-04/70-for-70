/**
 * /volunteer: Cody's open call for volunteers to help build For The 22.
 * The letter is first person and in his words; keep edits light.
 *
 * Sign-ups post to the shared /api/inquiries pipeline with interest
 * "Volunteer"; the areas someone ticks are prepended to their message.
 */

export const VOLUNTEER_PATH = "/volunteer";

export const VOLUNTEER_HEADLINE = "Help us build what comes next";
export const VOLUNTEER_LEAD = "I'm looking for people who want to make a difference.";

/** The founder's letter, one paragraph per item. */
export const VOLUNTEER_LETTER: readonly string[] = [
  "When I founded For The 22, I did so with a simple belief: those who dedicate their lives to serving others should never have to fight their battles alone.",
  "What began as a personal mission has grown into something much bigger.",
  "We're building a national resource directory, raising funds for veteran support organizations, connecting with musicians and public figures, developing community partnerships, and now exploring ways to bring mental health education to the children of military personnel, veterans, and first responders.",
  "But I can't build this alone.",
  "And perhaps there's something fitting about that. An organization founded on the principle that we shouldn't fight our battles alone shouldn't be built by someone trying to do exactly that.",
  "I'm looking for people who believe in this mission and are willing to contribute their time, talents, and experience to help build For The 22.",
];

export const VOLUNTEER_SIGNATURE = { name: "Cody Hitson", title: "Founder, For The 22" } as const;

/** Areas we most need help in. Also the form's checkbox options. */
export const VOLUNTEER_AREAS: readonly string[] = [
  "Organizational leadership and administration",
  "Community outreach",
  "Fundraising and sponsorships",
  "Marketing and communications",
  "Education and mental health",
  "Nonprofit development",
  "Event coordination",
];

export const VOLUNTEER_REASSURANCE =
  "You don't have to be a veteran or first responder. You don't have to have all the answers. You just have to care enough to show up.";
