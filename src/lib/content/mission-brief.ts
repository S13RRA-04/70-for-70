/**
 * /newsletter: the For The 22 Mission Brief, the organization-wide email
 * update. Signups go to the same list as the campaign pages' "Get on the
 * list" forms (/api/subscribe → email_subscribers, synced to Resend when
 * RESEND_AUDIENCE_ID is set), so there is one list, not one per campaign.
 *
 * Keep these promises true: if the cadence or contents change, change them
 * here, and keep src/lib/content/privacy.ts in step.
 */

export const MISSION_BRIEF_PATH = "/newsletter";
export const MISSION_BRIEF_NAME = "The Mission Brief";
export const MISSION_BRIEF_HEADLINE = "Stay close to the mission";
export const MISSION_BRIEF_LEAD =
  "The Mission Brief is For The 22's email update, about once a month: what we've done, what's next, and how to be part of it.";

/** What each issue covers. */
export const MISSION_BRIEF_CONTENTS: readonly { title: string; body: string }[] = [
  { title: "Progress", body: "Milestones, fundraising totals, and what the money is doing." },
  { title: "A resource worth knowing", body: "One reviewed program from the directory, and who it helps." },
  { title: "Voices", body: "New messages of support from people who have something to say to those who serve." },
  { title: "What's coming", body: "Upcoming events, campaigns, and partner news." },
  { title: "Ways to help", body: "Volunteer openings, ambassador needs, and the one thing that would help most this month." },
];

export const MISSION_BRIEF_PROMISES: readonly string[] = [
  "Only For The 22 updates. Your address is never sold or shared.",
  "Unsubscribe any time by replying to any issue.",
];

/**
 * The postal address printed in every Mission Brief email's footer. US
 * anti-spam law (CAN-SPAM) expects a valid physical address in bulk email,
 * so the signup welcome email (the latest issue) is NOT sent while this is
 * null — signups are still recorded. A P.O. box or registered mailbox is fine.
 */
export const MISSION_BRIEF_MAILING_ADDRESS: string | null = null;
