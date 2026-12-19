/**
 * Voices For The 22 — short messages of support from public figures to
 * veterans, first responders, and their families. Messages *to* the people
 * For The 22 serves, not endorsements of the organization, so copy here never
 * implies a speaker backs, partners with, or fundraises for For The 22.
 *
 * Publishing a new message is a content edit: re-encode the video into
 * public/media/ (H.264 + AAC, faststart), add it to the FILMS allowlist in
 * src/app/video/[file]/route.ts, and append an entry at the **end** — the last
 * entry is the "latest" one featured on the homepage. `id` becomes the
 * /voices#<id> anchor and must never change after publishing.
 *
 * An entry stays hidden until midnight US Central on its `publishedOn` date
 * (src/lib/data/voices.ts), so it can ship ahead of its release day.
 */
export interface VoiceMessage {
  id: string;
  /** Speaker's name as it should appear on the site. */
  name: string;
  /** Short descriptor under the name, e.g. "Comedian and veterans advocate". */
  descriptor: string;
  /** Publish date, YYYY-MM-DD. */
  publishedOn: string;
  /** One or two sentences introducing the message — never a quote unless verbatim from the video. */
  summary: string;
  video: {
    src: string;
    /** Full MIME type with codecs, so browsers can skip sources they can't play. */
    type: string;
    poster: string;
    /** WebVTT captions in public/media/. Omit until a reviewed transcript exists. */
    captions?: string;
  };
  /** Reviewed, verbatim transcript paragraphs, shown under the video. Omit until reviewed. */
  transcript?: readonly string[];
}

export const VOICES_SERIES_NAME = "Voices For The 22";

export const VOICES_SERIES_DESCRIPTION =
  "Messages of support from public figures to veterans, first responders, and their families — because your life matters.";

export const VOICE_MESSAGES: readonly VoiceMessage[] = [
  {
    id: "jon-stewart",
    name: "Jon Stewart",
    descriptor: "Comedian, host, and longtime advocate for veterans and first responders",
    publishedOn: "2026-11-18",
    summary:
      "The first message in the series: Jon Stewart speaks directly to veterans, first responders, and their families.",
    video: {
      src: "/video/voices-jon-stewart.mp4",
      type: 'video/mp4; codecs="avc1.64001f, mp4a.40.2"',
      poster: "/media/voices-jon-stewart-poster.webp",
    },
  },
  {
    id: "huntsville-havoc",
    name: "Huntsville Havoc",
    descriptor: "Professional hockey team (SPHL), Huntsville, Alabama",
    publishedOn: "2026-12-09",
    summary:
      "A special holiday message from the Huntsville Havoc: captain Connor Fries and assistant captain Gio Procopio speak to veterans, first responders, and their families.",
    video: {
      src: "/video/voices-huntsville-havoc.mp4",
      type: 'video/mp4; codecs="avc1.64001f, mp4a.40.2"',
      poster: "/media/voices-huntsville-havoc-poster.webp",
    },
  },
  {
    id: "johnny-gandy",
    name: "Johnny Gandy",
    descriptor: "Chief of Police, Madison Police Department (Madison, Alabama)",
    publishedOn: "2026-12-11",
    summary:
      "Madison Police Chief Johnny Gandy speaks directly to veterans, first responders, and their families.",
    video: {
      src: "/video/voices-johnny-gandy.mp4",
      type: 'video/mp4; codecs="avc1.64001f, mp4a.40.2"',
      poster: "/media/voices-johnny-gandy-poster.webp",
    },
  },
  {
    id: "scooter-brown",
    name: "Scooter Brown",
    descriptor: "Marine Corps veteran and frontman of the Scooter Brown Band",
    publishedOn: "2026-12-18",
    summary:
      "Scooter Brown speaks directly to veterans, first responders, and their families.",
    video: {
      src: "/video/voices-scooter-brown.mp4",
      type: 'video/mp4; codecs="avc1.64001f, mp4a.40.2"',
      poster: "/media/voices-scooter-brown-poster.webp",
    },
  },
  {
    id: "james-spann",
    name: "James Spann",
    descriptor: "Chief meteorologist, Alabama Weather Network and ABC 33/40 (Birmingham, Alabama)",
    publishedOn: "2026-12-19",
    summary: "Meteorologist James Spann speaks directly to veterans, first responders, and their families.",
    video: {
      src: "/video/voices-james-spann.mp4",
      type: 'video/mp4; codecs="avc1.64001f, mp4a.40.2"',
      poster: "/media/voices-james-spann-poster.webp",
    },
  },
];

/** The most recently published message — featured on the homepage. */
export const LATEST_VOICE_MESSAGE: VoiceMessage | undefined = VOICE_MESSAGES[VOICE_MESSAGES.length - 1];
