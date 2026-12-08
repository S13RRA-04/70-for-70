/**
 * /volunteer: Cody's open call for volunteers to help build For The 22.
 * The letter is first person and in his words; keep edits light.
 *
 * Sign-ups post to the shared /api/inquiries pipeline with interest
 * "Volunteer"; the areas someone ticks are prepended to their message.
 */

export const VOLUNTEER_PATH = "/volunteer";

export const VOLUNTEER_HEADLINE = "Help us build what comes next";
export const VOLUNTEER_LEAD = "I'm looking for people who want to make a difference. Help when you can, with what you know. No weekly commitment.";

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

/**
 * Ways to volunteer: flexible, as-available help. Standing weekly roles
 * belong on /founding-team (see INVOLVEMENT_LANES in get-involved-lanes.ts), so nothing
 * here is a title or a weekly commitment. Titles are also the form's
 * checkbox options.
 */
export const VOLUNTEER_WAYS: readonly { title: string; body: string }[] = [
  { title: "Events", body: "Set up, staff a table, and help out at campaign events and community gatherings." },
  { title: "Skills-based projects", body: "Lend your professional skills to a specific, time-boxed project." },
  { title: "Professional expertise", body: "Education, mental health, legal, or nonprofit professionals: answer questions as they come up." },
  { title: "Outreach and introductions", body: "Open doors to schools, businesses, and community organizations near you." },
];

/** Experience we especially need (from the founder's letter), shown as chips under the ways to help. */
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
