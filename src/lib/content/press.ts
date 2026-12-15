import { LIVE_CAMPAIGN_URL, SITE_URL, TRI_PAGE_URL } from "@/lib/constants";
import { ROOTS_PATH } from "@/lib/content/roots";
import { HAS_LISTED_AUCTION_ITEMS } from "@/lib/content/live-auction";

/** Reusable, approved organizational press copy. */
export const FOUNDER_BIO_SHORT =
  "Cody Hitson is a Navy veteran, husband, and father who served seven years on active duty as a Mass Communication Specialist, including a 2011 deployment to Afghanistan as a combat journalist. He founded For The 22 to help veterans and first responders find trusted resources—and to mobilize communities behind the organizations serving them.";

export const FOUNDER_BIO_LONG = [
  "Cody Hitson is a Navy veteran, husband, father, and endurance athlete who spent seven years on active duty as a Mass Communication Specialist, deploying to Afghanistan in 2011 in support of Operation Enduring Freedom as a combat journalist. After returning home, he spent years learning to function without dealing with what was underneath—a season that included major back surgery in 2016 and no clear sense of what came next. A 2023 retreat with the Mighty Oaks Warrior Program became a turning point, redirecting his recovery around faith, responsibility, and purpose.",
  "Cody founded For The 22 to make that search easier for the next person: a directory of established programs, services, and communities serving veterans, first responders, and their families—paired with campaigns that mobilize communities and raise direct support for confirmed beneficiary organizations. He was featured as the VA's #VeteranOfTheDay.",
] as const;

/** One-sentence intro a host or emcee can read on air. */
export const FOUNDER_INTRO =
  "Cody Hitson is a Navy veteran and former combat journalist who founded For The 22 to connect veterans, first responders, and their families with trusted resources—and to rally communities behind the organizations serving them.";

/** Subjects Cody can speak to — every one grounded in the approved bios above. */
export const INTERVIEW_TOPICS = [
  "Seven years as a Navy Mass Communication Specialist, including a 2011 deployment to Afghanistan as a combat journalist",
  "Coming home, a 2016 back surgery, and the Mighty Oaks retreat that turned his recovery around",
  "Why finding the right help at the right time is so hard—and how the For The 22 resource directory makes it easier",
  "Endurance as mission: training for IRONMAN 70.3 Chattanooga and rucking for the 22",
  "How listeners can get involved, and the vetted organizations every campaign supports",
] as const;

export interface PressPhoto {
  src: string;
  alt: string;
  caption: string;
  credit: string;
}

/** Shown beside the photos and repeated in the downloadable kit's README. */
export const PHOTO_USAGE_TERMS =
  "Free to use in editorial coverage of For The 22 and Cody Hitson. Please include the credit listed with each photo. Not for advertising or endorsement use.";

/**
 * Metadata-stripped JPEG exports in public/press/photos/ (EXIF/GPS removed,
 * bystanders cropped out). Only photos For The 22 holds the rights to — a
 * race photographer's shot needs their permission before it goes here.
 */
export const PRESS_PHOTOS: readonly PressPhoto[] = [
  {
    src: "/press/photos/cody-hitson-headshot.jpg",
    alt: "Headshot of Cody Hitson smiling in a dark button-up shirt in front of weathered wood",
    caption: "Cody Hitson, Navy veteran and founder of For The 22.",
    credit: "Courtesy of Cody Hitson",
  },
  {
    src: "/press/photos/cody-hitson-founder-portrait.jpg",
    alt: "Cody Hitson smiling outdoors wearing a ruck and a camouflage cap",
    caption: "Cody Hitson, founder of For The 22, during RuckUp22 Huntsville, October 24, 2026.",
    credit: "Courtesy of For The 22",
  },
  {
    src: "/press/photos/cody-hitson-ruckup22-finish.jpg",
    alt: "Cody Hitson in a For The 22 shirt holding a 22-mile challenge coin under the RuckUp22 tent",
    caption: "Cody Hitson with his 22-mile coin after completing the 11th Annual RuckUp22 in Huntsville, Alabama.",
    credit: "Courtesy of For The 22",
  },
  {
    src: "/press/photos/cody-hitson-afghanistan-2011.jpg",
    alt: "Navy Petty Officer 2nd Class Cody Hitson reporting on camera in Afghanistan",
    caption: "PO2 Cody Hitson reporting as a combat journalist in Afghanistan, 2011.",
    credit: "AFN Afghanistan / U.S. Department of Defense",
  },
  {
    src: "/press/photos/cody-hitson-afghanistan-deployment.jpg",
    alt: "Cody Hitson in combat helmet, sunglasses, and body armor in the Afghan desert",
    caption: "Cody Hitson deployed to Afghanistan in support of Operation Enduring Freedom, 2011.",
    credit: "Courtesy of Cody Hitson",
  },
  {
    src: "/press/photos/cody-hitson-navy-service.jpg",
    alt: "Cody Hitson in Navy working uniform aboard ship",
    caption: "Cody Hitson on active duty as a U.S. Navy Mass Communication Specialist.",
    credit: "Courtesy of Cody Hitson",
  },
];

/** Logos, photos, bios, and fact sheet in one file — rebuild it whenever any of those change. */
export const MEDIA_KIT_ZIP_PATH = "/press/for-the-22-media-kit.zip";

export interface StoryAngle {
  label: string;
  headline: string;
  pitch: string;
  /** Where a reporter can verify the facts in the pitch. */
  sources: readonly { label: string; href: string }[];
}

/**
 * Ready-made pitches for regional reporters. Each claim must stay checkable
 * against the linked pages — and the music angle must describe exactly what
 * each band gave, never imply an endorsement or ongoing partnership.
 */
export const STORY_ANGLES: readonly StoryAngle[] = [
  {
    label: "Veteran profile",
    headline: "From Combat to Community: A Veteran's Mission to Reconnect Those Who Served",
    pitch:
      "A former Navy combat journalist who struggled to find the right help after coming home built a nationwide directory of vetted resources for veterans, first responders, and their families—and a set of community campaigns that raise money for the nonprofits serving them.",
    sources: [
      { label: "Founder story", href: `${SITE_URL}/about` },
      { label: "Resource directory", href: `${SITE_URL}/resources` },
      { label: "VA #VeteranOfTheDay profile", href: "https://news.va.gov/91792/veteranoftheday-navy-veteran-cody-hitson/" },
    ],
  },
  {
    label: "Chattanooga · IRONMAN 70.3",
    headline: "70.3 Miles, $70,000, One Mission",
    pitch:
      "A Navy combat veteran is training for IRONMAN 70.3 Chattanooga on May 16, 2027, using the race to rally donations toward a $70,000 goal for two veteran-serving nonprofits: Mighty Oaks Foundation and Veterans and Athletes United.",
    sources: [
      { label: "Tri For The 22", href: TRI_PAGE_URL },
      { label: "The $70K Mission", href: `${SITE_URL}/70k` },
      { label: "Official race page", href: "https://www.ironman.com/races/im703-chattanooga" },
    ],
  },
  {
    label: "Music & community",
    headline: "When Music Becomes a Mission: Country Artists Rally Behind Veterans",
    pitch:
      "Whiskey Myers donated and signed a guitar, and Muscadine Bloodline's Gary Stanton and Charlie Muncaster signed an Epiphone J-45 acoustic guitar donated through Gibson Gives—both up for bid in For The 22's online silent auction through May 17, 2027, benefiting Tri For The 22.",
    sources: [
      HAS_LISTED_AUCTION_ITEMS
        ? { label: "Silent auction items", href: `${LIVE_CAMPAIGN_URL}/auction` }
        : { label: "STAGES For the 22", href: LIVE_CAMPAIGN_URL },
    ],
  },
  {
    // Outreach only, never partnership: name no school system as a partner.
    label: "Huntsville · Schools",
    headline: "Stronger Roots: Supporting the Kids of Those Who Serve",
    pitch:
      "ROOTS For The 22 is a new, early-stage initiative to connect North Alabama schools and service-connected families with mental health education and trusted support for the children of military personnel, veterans, and first responders. Outreach has begun; formal partnerships are still in development.",
    sources: [{ label: "ROOTS For The 22", href: `${SITE_URL}${ROOTS_PATH}` }],
  },
  {
    label: "Community · Volunteers",
    headline: "A Veteran-Founded Initiative Is Recruiting Its Founding Team",
    pitch:
      "For The 22 is looking for volunteers and founding team members in operations, community outreach, fundraising, communications, and nonprofit legal, financial, and mental health education roles to help turn one veteran's mission into a lasting organization.",
    sources: [
      { label: "Founding team roles", href: `${SITE_URL}/founding-team` },
      { label: "Volunteer", href: `${SITE_URL}/volunteer` },
    ],
  },
];

export interface PressQuote {
  /** Verbatim as approved by the speaker — never edit beyond capitalization or obvious typos. */
  quote: string;
  name: string;
  title: string;
  organization: string;
  organizationUrl: string;
  /** When the speaker provided it for press use. */
  providedOn: string;
}

/**
 * Quotes their speakers have approved for press use, for reporters to run
 * as written. Beneficiary voices only describe their own work — they're
 * not endorsements of For The 22.
 */
export const PRESS_QUOTES: readonly PressQuote[] = [
  {
    quote:
      "Adaptive sports has been life-changing for so many of us. Honestly, many of us might not be here today without the opportunities, support, and community these programs provide. Our ability to help provide VAU Sports grants towards travel to events and equipment needed to participate can be the decisive point for many veterans to continue to move forward with their disabilities.",
    name: "James Howard",
    title: "President",
    organization: "Veterans and Athletes United",
    organizationUrl: "https://www.vetsau.org/",
    // Midday UTC, so the date reads as Nov. 9 in every U.S. time zone.
    providedOn: "2026-11-09T12:00:00Z",
  },
  {
    quote:
      "As I look back on my transition out of the Marine Corps, I know that I would not have made it without a community of faith and those who were willing to step into my life during some of my darkest days. While it may have looked like I was trying to burn down everything I cared about, it was the authentic relationships with those who cared about me and my family that helped us get right with each other, right with God, and find renewed purpose after military service. What I understand now, in light of my own transition and the transition stories of thousands of men and women who have come through Mighty Oaks Programs, is that restoration and renewed purpose happen when the community of faith steps into the darkness so many are living in and shines the light of hope found in a relationship with our Creator.",
    name: "Jeremy Stalnecker",
    title: "CEO and U.S. Marine Corps veteran",
    organization: "Mighty Oaks Foundation",
    organizationUrl: "https://www.mightyoaksprograms.org/",
    // Sent by Mighty Oaks donor relations for the media kit, Nov. 18, 2026.
    providedOn: "2026-11-18T12:00:00Z",
  },
];

export interface BeneficiaryFactFile {
  organization: string;
  url: string;
  /** One-line description, in the organization's own terms. */
  about: string;
  /** Figures as the organization reported them — each must appear in `source`. */
  facts: readonly string[];
  /** Where the figures come from, named on the page so reporters attribute them to the organization, not to For The 22. */
  source: string;
  /** The organization's own media point of contact, for questions about its programs. */
  mediaContact?: { name: string; title: string; email: string; phone?: string };
  /** A document the organization supplied about this partnership, served from /public. Also linked on its partner page. */
  partnershipDocument?: { href: string; label: string; size: string };
}

/**
 * Fact files the beneficiary organizations supplied for press use. Figures
 * are theirs, quoted as reported — never rounded up, combined, or restated
 * as For The 22's own impact.
 */
export const BENEFICIARY_FACT_FILES: readonly BeneficiaryFactFile[] = [
  {
    organization: "Mighty Oaks Foundation",
    url: "https://www.mightyoaksprograms.org/",
    about:
      "A Christian faith-based 501(c)(3) nonprofit, founded in 2010 and based in Montgomery, Texas, running recovery and resiliency programs for military and first responder communities and their spouses — at no cost to participants. EIN 45-3159170.",
    facts: [
      "1,085 graduates from 42 recovery programs in 2025: 761 military veterans and service members, 287 first responders (police, fire, and EMS), and 37 Special Immigrant Visa recipients",
      "$4,240,470 spent on programs in 2025 — an average of $3,500 per participant, covering travel, lodging, meals, materials, and aftercare",
      "2,332 program applications received in 2025, with 2,025 applicants on the waiting list",
      "93 resiliency events in 2025, reaching roughly 80,000 attendees",
      "79 local Outposts providing aftercare to an average of 430 people",
      "74% of 2025 expenses went to program services, 14% to fundraising, and 12% to management and general",
    ],
    source: "Mighty Oaks 2025 Supporter Annual Report (January 1 – December 31, 2025)",
    mediaContact: {
      name: "Michael Cameron",
      title: "Chief Marketing Officer",
      email: "michael@mightyoaksprograms.org",
      phone: "832-422-7361",
    },
    // Their own one-pager on the partnership, supplied Nov. 2026.
    partnershipDocument: {
      href: "/press/mighty-oaks-for-the-22-partnership.pdf",
      label: "Mighty Oaks x For The 22 partnership one-pager",
      size: "PDF, 350 KB",
    },
  },
];

export interface MediaLink {
  label: string;
  url: string;
  kind: "article" | "audio" | "video" | "social";
}

/** One interview or feature, with every place it can be read, heard, or watched. */
export interface MediaAppearance {
  outlet: string;
  title: string;
  date: string;
  /** What kind of coverage it is — e.g. "Radio interview", or "Founder background" for anything predating For The 22. */
  format: string;
  summary: string;
  links: readonly MediaLink[];
}

/**
 * Real earned coverage only, newest first. Shared by the org and campaign
 * press pages; an empty array hides the section on both.
 */
export const MEDIA_APPEARANCES: readonly MediaAppearance[] = [
  {
    outlet: "Chattanoogan.com",
    title: "Navy Combat Veteran To Race IRONMAN 70.3 Chattanooga In $70,000 Fundraising Campaign",
    date: "2026-11-18",
    format: "News article",
    summary:
      "Cody's road to IRONMAN 70.3 Chattanooga on May 16, 2027, and Tri For The 22's $70,000 campaign for Mighty Oaks Foundation and Veterans and Athletes United.",
    links: [
      {
        label: "Read on Chattanoogan.com",
        url: "https://www.chattanoogan.com/2026/11/18/526310/Navy-Combat-Veteran-To-Race-IRONMAN.aspx",
        kind: "article",
      },
      // Wisevoter's Huntsville "Business Desk" rewrite, sourced to this Chattanoogan story — a pickup, not separate coverage.
      {
        label: "Also on Wisevoter (Huntsville)",
        url: "https://wisevoter.com/world/us/al/huntsville/2026/11/18/hitson-ironman-70-3-veteran-fundraising-campaign",
        kind: "article",
      },
    ],
  },
  {
    outlet: "Huntsville Business Journal",
    title: "Veteran building For the 22 initiative through partnerships and community action",
    date: "2026-11-11",
    format: "News feature",
    summary:
      "Bud McLaughlin profiles Cody and For The 22 — connecting veterans, first responders, and families with vetted support, and the campaigns raising The $70K Mission for Mighty Oaks Foundation and Veterans and Athletes United.",
    links: [
      {
        label: "Read on Huntsville Business Journal",
        url: "https://huntsvillebusinessjournal.com/news/2026/11/11/veteran-building-for-the-22-initiative-through-partnerships-and-community-action/",
        kind: "article",
      },
    ],
  },
  {
    outlet: "Military Broadcast Radio",
    title: "The H-Train Show: Cody Hitson, For the 22 Joins Us",
    date: "2026-11-06",
    format: "Radio interview",
    summary: "Cody discusses founding For The 22 and how communities can rally behind veterans, first responders, and the organizations serving them.",
    links: [
      // Starts at the For the 22 segment of the full show.
      { label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=kLAcmPzcVQc&t=2997s", kind: "video" },
      { label: "Listen on Spotify", url: "https://open.spotify.com/episode/3Yi3sSxf7byVNE8DHxY9VD", kind: "audio" },
      { label: "Facebook", url: "https://www.facebook.com/DVRadioNetwork/videos/4602773216611957/", kind: "social" },
    ],
  },
  {
    outlet: "DV Radio Network",
    title: "Rucking Through Veteran PTSD",
    date: "2026-10-10",
    format: "Podcast and video interview",
    summary: "A conversation about veteran mental health, PTSD, rucking, and rebuilding purpose after service.",
    links: [
      { label: "Watch on Rumble", url: "https://rumble.com/embed/v7ei15s/?pub=3buze8", kind: "video" },
      { label: "Listen on Podbean", url: "https://dvradionetwork.podbean.com/e/rucking-through-veteran-ptsd/", kind: "audio" },
      { label: "Facebook", url: "https://www.facebook.com/photo/?fbid=1753352850124579", kind: "social" },
      { label: "Instagram", url: "https://www.instagram.com/p/DeaZ_saGxl2/", kind: "social" },
    ],
  },
  {
    outlet: "U.S. Department of Veterans Affairs",
    title: "#VeteranOfTheDay: Navy Veteran Cody Hitson",
    date: "2021-08-06",
    format: "Founder background",
    summary: "An independently published VA profile of Cody's Navy service and military journalism career. It predates For The 22 and does not cover the organization.",
    links: [
      { label: "Read on VA News", url: "https://news.va.gov/91792/veteranoftheday-navy-veteran-cody-hitson/", kind: "article" },
    ],
  },
];
