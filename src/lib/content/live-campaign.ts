import { LIVE_REGISTRATION_URL } from "@/lib/constants";

/**
 * STAGES For the 22 copy (formerly "For The 22: Live" — renamed Dec 2026;
 * the LIVE_* export names are kept so imports didn't churn). Evergreen
 * initiative copy plus the flagship-concert status. Per-show details
 * (performers, dates, tickets) are real DB rows, see src/lib/data/live-events.ts.
 */

export const LIVE_CAMPAIGN_TAGLINE = "A Night of Community and Connection Through Music";

/** Short hero paragraph under the tagline. */
export const LIVE_HERO_INTRO =
  "Live music that brings veterans, first responders, their families, and the communities that support them together, starting with a flagship benefit concert.";

export const LIVE_CAMPAIGN_DESCRIPTION =
  "STAGES For the 22 harnesses the power of live music to bring veterans, first responders, their families, and the communities that support them together — starting with a flagship benefit concert targeted for April 2027 in Huntsville, Alabama.";

/** The closing line from the initiative's own materials. */
export const LIVE_SIGNOFF = "For those who serve. For what comes next.";

/**
 * The inaugural flagship concert, before it has a DB show row. Only what the
 * Dec 15, 2026 initiative update states publicly — venue, date, and lineup are
 * NOT announced, so none are named here. Once the show is published in
 * /admin/live, set `announced: true` (or delete this) so it isn't listed twice.
 */
export const FLAGSHIP_CONCERT = {
  announced: false,
  dateLabel: "Apr 2027",
  headliner: "Flagship benefit concert",
  detail: "Huntsville, Alabama · Venue, date, and lineup to be announced",
  /** Hero fact strip. */
  facts: [
    { label: "Flagship concert", value: "Targeted for April 2027" },
    { label: "Location", value: "Huntsville, Alabama" },
    { label: "Audience goal", value: "5,000+" },
  ],
} as const;

/** "Where things stand" — the initiative update, as of the date below. Edit in place as it progresses. */
export const LIVE_STATUS_AS_OF = "December 15, 2026";
export const LIVE_STATUS_ITEMS = [
  "Active discussions with major regional entertainment venues",
  "Engagement with nationally recognized recording artists and their representatives, with encouraging initial responses",
  "A prospective lineup of established and emerging musical talent",
  "Preliminary event production, logistics, and financial planning",
  "Corporate sponsorship and strategic partnership outreach",
  "Exploration of charitable beneficiary arrangements to maximize the event's impact",
] as const;

/** The "more than a concert" statement under the status list. */
export const LIVE_VISION =
  "STAGES is about considerably more than a concert. It is a space where those who dedicate their lives to serving others can experience belonging, community, and connection — a chance to celebrate service, raise awareness, mobilize communities, and generate meaningful support for organizations serving veterans, first responders, and their families. Our ambition is to make STAGES For the 22 a recurring initiative with lasting regional and, ultimately, national impact.";

/**
 * Funds disclosure for STAGES For the 22 — covers ticket proceeds, the
 * online silent auction, and any in-person/event giving alike. Shared by the
 * campaign page, the auction page, and /transparency rather than restated,
 * so they can't drift into different claims about the same money.
 *
 * Settled (Dec. 17, 2026): For The 22 retains no net proceeds; all net
 * proceeds go to the fundraising partners. Not settled: the proceeds model
 * itself. Don't describe a split or a money path until it is.
 */
export const LIVE_FUNDS_DISCLOSURE =
  "The proceeds model for STAGES For the 22 hasn't been finalized yet. What is settled: For The 22 retains no net proceeds from ticket sales, the online silent auction, or event-day giving. All net proceeds will be distributed to the campaign's fundraising partners, and the final arrangement will be published here before tickets go on sale.";

export interface UpcomingLivePerformer {
  name: string;
  details: string;
  /** Short format line for the home page ticket stub, e.g. "Virtual benefit concert". */
  format: string;
  registrationUrl?: string;
}

export const UPCOMING_LIVE_PERFORMERS: UpcomingLivePerformer[] = [
  {
    name: "Scooter Brown Band",
    details:
      "Featured in the first STAGES For the 22 virtual benefit concert (announced as For The 22: LIVE). The event date and streaming details will be announced as they are confirmed.",
    format: "Virtual benefit concert · Streaming online",
    registrationUrl: LIVE_REGISTRATION_URL,
  },
];

export interface LiveContributionMethod {
  label: string;
  description: string;
}

/** The home page's "Where it goes" cards, in order. LIVE_FUNDS_DISCLOSURE is the fine print under them. */
export const LIVE_CONTRIBUTION_METHODS: LiveContributionMethod[] = [
  { label: "Tickets", description: "Ticket proceeds from every show." },
  { label: "Sponsorships", description: "Brands that put their name behind a show." },
  { label: "Silent auction", description: "Signed gear and one-of-a-kind experiences." },
  { label: "Merch", description: "Wear black. Because 22 ≠ 0." },
];

export interface LiveJoinPath {
  title: string;
  description: string;
  cta: string;
}

/** "Turn up" cards. Hrefs are wired in the page (mailto/cross-domain/route). */
export const LIVE_JOIN_PATHS = {
  storytellers: {
    title: "Share your story",
    description:
      "Veterans and first responders: join us on camera and share only what you are comfortable sharing for STAGES For the 22.",
    cta: "Start a conversation",
  },
  artists: {
    title: "Artists & bands",
    description: "Play for a crowd of veterans, first responders, and families who will remember the night. Artists and representatives: we'd like to hear from you.",
    cta: "Bring your band",
  },
  sponsors: {
    title: "Sponsors & brands",
    description: "Corporate sponsors and community organizations: put your name on the stage, next to the people you showed up for.",
    cta: "Sponsor STAGES",
  },
  auction: {
    title: "Auction items",
    description: "Signed guitars, meet-and-greets, experiences. Donate one, or bid while the auction is open.",
    cta: "See the auction",
  },
} satisfies Record<string, LiveJoinPath>;
