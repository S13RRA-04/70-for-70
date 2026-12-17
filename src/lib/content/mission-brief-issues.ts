/**
 * The Mission Brief archive: every published issue, as data. One issue feeds
 * both its web page (/newsletter/issues/<slug>, listed under About) and its
 * email (src/lib/email/mission-brief-email.ts — the latest issue is what a new
 * subscriber gets on signup).
 *
 * Publishing an issue = append it to the END of MISSION_BRIEF_ISSUES (the last
 * entry is "latest"). Slugs become URLs: never change one after publishing.
 * Links are site paths ("/resources") or absolute URLs; the email renderer
 * makes site paths absolute. Images live in public/newsletter/ as PNGs (email
 * clients block inline base64 and most don't render WebP).
 */

export type IssueLink = { label: string; href: string };

export type IssueBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  /** A single inline "Read more →" style link. */
  | { type: "link"; link: IssueLink }
  /** Button row: the first is the primary (navy) button. */
  | { type: "buttons"; links: IssueLink[] }
  | { type: "stats"; stats: { value: string; label: string }[]; note: string }
  | { type: "signature"; name: string; title: string };

export type IssueSection =
  | { kind: "section"; kicker: string; heading: string; tone?: "white" | "sand"; blocks: IssueBlock[] }
  /** A full-width brand image band between sections. */
  | { kind: "banner"; image: string; alt: string; width: number; height: number };

export type MissionBriefIssue = {
  slug: string;
  /** ISO date the issue went out. */
  publishedOn: string;
  /** Header line under the masthead, e.g. "December 2026 | Launch edition". */
  edition: string;
  /** Issue headline; also the email subject after "The Mission Brief | ". */
  title: string;
  /** One-sentence summary: email preheader and archive/meta description. */
  summary: string;
  sections: IssueSection[];
};

export const MISSION_BRIEF_ISSUES_PATH = "/newsletter/issues";

export const MISSION_BRIEF_ISSUES: readonly MissionBriefIssue[] = [
  {
    slug: "2026-12",
    publishedOn: "2026-12-17",
    edition: "December 2026 | Launch edition",
    title: "From awareness to action",
    summary: "2,500 resources, a new way to put support within reach, fresh voices, and what we’re building for 2027.",
    sections: [
      {
        kind: "section",
        kicker: "Founder's note",
        heading: "From awareness to action",
        blocks: [
          { type: "p", text: "I started For the 22 with a question: what can one person do to make life a little easier for the people who have spent theirs serving others?" },
          { type: "p", text: "As a Navy combat veteran and former law enforcement operator, I know firsthand that asking for help isn't always easy. That's why this mission has grown beyond a race or a fundraising goal. It's about making support easier to find, building community around the people who serve, and helping the organizations already doing the work." },
          { type: "p", text: "December has been a month of building. Here is where we stand, what is taking shape, and how you can help us carry the mission into 2027." },
        ],
      },
      {
        kind: "section",
        kicker: "Progress",
        heading: "Mission at a glance",
        tone: "sand",
        blocks: [
          {
            type: "stats",
            stats: [
              { value: "2,500", label: "Reviewed resources" },
              { value: "$1,403", label: "Raised / $70K" },
              { value: "21", label: "Campaign partners" },
              { value: "3", label: "Published voices" },
            ],
            note: "Figures verified December 17, 2026",
          },
        ],
      },
      {
        kind: "section",
        kicker: "Connection",
        heading: "Putting support within reach",
        blocks: [
          { type: "p", text: "Our resource directory has grown to 2,500 reviewed programs, covering mental health, peer support, housing, financial assistance, family support and more. The next step is getting those resources off a screen and into the hands of people who need them." },
          { type: "p", text: "We've launched the Resource Access Network, a free initiative for departments, service organizations, churches, employers, schools and health care teams. Participating organizations can use ready-to-print posters, pocket cards and digital materials to share the directory." },
          { type: "p", text: "This month, we introduced the program to 12 prospective organizations and began discussing an initial pilot. Our goal is simple: make help easier to find before someone has to ask for it." },
          { type: "buttons", links: [{ label: "Find support", href: "/resources" }, { label: "Share resources", href: "/resource-partners" }] },
        ],
      },
      {
        kind: "section",
        kicker: "A resource worth knowing",
        heading: "VA Vet Centers",
        tone: "sand",
        blocks: [
          { type: "p", text: "If you're an eligible veteran, service member or family member looking for a place to talk, a VA Vet Center is worth exploring. These community-based centers offer free, confidential counseling and referrals in a non-medical setting. Eligibility varies; enrollment in VA health care is not required to use eligible services." },
          { type: "p", text: "Know someone who might benefit? Pass this along. One conversation or connection can make a difference." },
          { type: "buttons", links: [{ label: "Explore VA Vet Centers", href: "https://www.vetcenter.va.gov/" }] },
        ],
      },
      {
        kind: "section",
        kicker: "Voices",
        heading: "Encouragement from people who care",
        blocks: [
          { type: "p", text: "Our VOICES For the 22 series added two new messages in December: the Huntsville Havoc and Madison Police Chief Johnny Gandy. They join Jon Stewart, whose November message helped launch the series." },
          { type: "p", text: "Thank you to everyone willing to use their platform to remind veterans, first responders and their families that their lives matter. Watch a message, share it with someone who needs it, or introduce us to someone who would like to lend their voice." },
          { type: "buttons", links: [{ label: "Watch and share VOICES", href: "/voices" }] },
        ],
      },
      { kind: "banner", image: "/newsletter/movement-creates-momentum.png", alt: "Movement creates momentum", width: 960, height: 384 },
      {
        kind: "section",
        kicker: "Mobilization",
        heading: "What we're building for 2027",
        blocks: [
          { type: "h3", text: "Tri For the 22" },
          { type: "p", text: "The road to IRONMAN 70.3 Chattanooga on May 16, 2027, continues. I'm also grateful to share that Tri For the 22 is a 2026 USA Triathlon Together We Thrive Grant recipient. Every training mile is another opportunity to tell the story, build awareness and support the $70K Mission." },
          { type: "link", link: { label: "Follow Tri For the 22", href: "/campaigns/tri" } },
          { type: "h3", text: "ROOTS For the 22" },
          { type: "p", text: "The children of those who serve deserve support of their own. Following an introductory meeting with the Kevin Love Fund, we're exploring how to connect North Alabama educators and families with its free mental health education resources. This is still in the development and outreach stage, and we're looking forward to continuing these conversations in the new year." },
          { type: "link", link: { label: "Explore ROOTS", href: "/roots" } },
          { type: "h3", text: "STAGES For the 22" },
          { type: "p", text: "We're working toward a flagship benefit concert in Huntsville in April 2027. Venue discussions, artist outreach and sponsorship planning are underway. The venue, date and lineup are not yet confirmed, but we're building something that brings people together through music and purpose." },
          { type: "link", link: { label: "Get STAGES updates", href: "/campaigns/stages" } },
          { type: "h3", text: "For the 22: SEEN" },
          { type: "p", text: "Art can tell a story that words sometimes cannot. SEEN will pair the personal stories of veterans, first responders and families with visual artists, with artwork and exhibitions helping support the mission. We're inviting artists, storytellers and potential exhibition partners to help shape this initiative." },
          { type: "link", link: { label: "Get involved with SEEN", href: "/campaigns/seen" } },
        ],
      },
      {
        kind: "section",
        kicker: "Impact",
        heading: "The $70K Mission",
        blocks: [
          { type: "p", text: "Our verified fundraising total stands at $1,403 of our $70,000 goal: $1,093 for Mighty Oaks Foundation and $310 for Veterans and Athletes United. We're grateful for every contributor and for the 21 campaign partners helping move this work forward." },
          { type: "p", text: "Our two online guitar auctions are open: a Whiskey Myers-signed electric guitar and a Muscadine Bloodline-signed acoustic guitar donated through Gibson Gives. Bidding closes May 17, 2027, at noon Central, the day after Chattanooga." },
          { type: "buttons", links: [{ label: "See the impact", href: "/impact" }, { label: "Explore the auctions", href: "/campaigns/stages/auction" }] },
        ],
      },
      {
        kind: "section",
        kicker: "Ways to help",
        heading: "The one thing that would help most",
        tone: "sand",
        blocks: [
          { type: "p", text: "Introduce us to one organization that serves veterans, first responders or their families. A police department, veterans service office, church care ministry, school counselor or employee wellness team can help put our resource directory in front of the right people." },
          { type: "p", text: "Want to do more? Our Ambassador Program is open to people who want to represent the mission in their own communities. We're also building a volunteer and founding team to help turn good intentions into real work." },
          { type: "buttons", links: [{ label: "Become an ambassador", href: "/ambassadors" }, { label: "Volunteer", href: "/volunteer" }] },
        ],
      },
      {
        kind: "section",
        kicker: "A personal note",
        heading: "From my family to yours",
        blocks: [
          { type: "p", text: "As we head into Christmas and the new year, please remember that the holidays can be difficult for some of the people around us. Check in on someone. Make time for a conversation. Let them know they're not alone." },
          { type: "p", text: "Thank you for being part of For the 22. There's a long way to go, but we are moving in the right direction." },
          { type: "signature", name: "Cody Hitson", title: "Founder, For the 22" },
          { type: "buttons", links: [{ label: "Find help now", href: "/crisis" }, { label: "Invite a friend to subscribe", href: "/newsletter" }] },
        ],
      },
    ],
  },
];

/** Newest first, for the archive list. */
export function issuesNewestFirst(): MissionBriefIssue[] {
  return [...MISSION_BRIEF_ISSUES].reverse();
}

export function latestIssue(): MissionBriefIssue | undefined {
  return MISSION_BRIEF_ISSUES[MISSION_BRIEF_ISSUES.length - 1];
}

export function getIssue(slug: string): MissionBriefIssue | undefined {
  return MISSION_BRIEF_ISSUES.find((issue) => issue.slug === slug);
}

export function issuePath(issue: MissionBriefIssue): string {
  return `${MISSION_BRIEF_ISSUES_PATH}/${issue.slug}`;
}

/** "December 17, 2026", fixed to UTC so the server and browser agree. */
export function formatIssueDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}
