/**
 * The /resources/check-in depression screen: the PHQ-9, word for word, with
 * its standard scoring and severity bands, plus which directory listings to
 * suggest for each audience.
 *
 * Ground rules (don't relax these in an edit):
 * - Item wording, answer options, and bands are the published PHQ-9. Never
 *   paraphrase an item or change a cutoff; that invalidates the screen.
 * - Any answer above "Not at all" on item 9 shows crisis help immediately,
 *   whatever the total score.
 * - Answers stay in the browser: no network calls, storage, or analytics.
 * - It's a screen, not a diagnosis, and the page says so.
 */

export const PHQ9_PROMPT = "Over the last 2 weeks, how often have you been bothered by any of the following problems?";

export const PHQ9_ITEMS = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
  "Poor appetite or overeating",
  "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
  "Trouble concentrating on things, such as reading the newspaper or watching television",
  "Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
  "Thoughts that you would be better off dead or of hurting yourself in some way",
] as const;

/** Index of the self-harm item. Any score above 0 here triggers the crisis panel. */
export const PHQ9_SAFETY_ITEM = 8;

export const PHQ9_OPTIONS = [
  { value: 0, label: "Not at all" },
  { value: 1, label: "Several days" },
  { value: 2, label: "More than half the days" },
  { value: 3, label: "Nearly every day" },
] as const;

export const PHQ9_ATTRIBUTION =
  "PHQ-9 developed by Drs. Robert L. Spitzer, Janet B.W. Williams, Kurt Kroenke and colleagues, with an educational grant from Pfizer Inc. No permission required to reproduce, translate, display or distribute.";

export type Phq9Band = "minimal" | "mild" | "moderate" | "moderately-severe" | "severe";

export interface Phq9BandInfo {
  band: Phq9Band;
  label: string;
  /** Plain-language meaning of the score. */
  meaning: string;
  /** What to do next. */
  nextStep: string;
  /** Moderate and above lead with counseling instead of peer support. */
  leadWithCare: boolean;
}

const BANDS: readonly (Phq9BandInfo & { min: number })[] = [
  {
    band: "severe",
    min: 20,
    label: "Severe",
    meaning: "Your answers point to severe symptoms of depression.",
    nextStep: "Please talk with a doctor or mental health professional as soon as you can, today if possible. You don't have to wait until things get worse, and you don't have to figure this out alone.",
    leadWithCare: true,
  },
  {
    band: "moderately-severe",
    min: 15,
    label: "Moderately severe",
    meaning: "Your answers point to moderately severe symptoms of depression.",
    nextStep: "This is worth acting on now. Make an appointment with a doctor or counselor this week. Treatment works, and the programs below can help you start.",
    leadWithCare: true,
  },
  {
    band: "moderate",
    min: 10,
    label: "Moderate",
    meaning: "Your answers point to moderate symptoms of depression.",
    nextStep: "It's a good time to talk with a doctor or counselor. Many people at this level feel better with counseling, and the programs below are a good place to start.",
    leadWithCare: true,
  },
  {
    band: "mild",
    min: 5,
    label: "Mild",
    meaning: "Your answers point to mild symptoms of depression.",
    nextStep: "Keep an eye on how you're doing, and talk to someone you trust. If these feelings stick around or get heavier, reach out to a counselor. Peer support lines are a low-pressure place to start.",
    leadWithCare: false,
  },
  {
    band: "minimal",
    min: 0,
    label: "Minimal",
    meaning: "Your answers don't point to depression right now.",
    nextStep: "That's good news. Check in with yourself again if things change, and keep these lines handy for yourself or someone you serve with.",
    leadWithCare: false,
  },
];

/** Standard PHQ-9 total: the sum of all nine items, 0–27. */
export function phq9Score(answers: readonly number[]): number {
  return answers.reduce((total, value) => total + value, 0);
}

export function phq9Band(score: number): Phq9BandInfo {
  const match = BANDS.find((band) => score >= band.min) ?? BANDS[BANDS.length - 1];
  return { band: match.band, label: match.label, meaning: match.meaning, nextStep: match.nextStep, leadWithCare: match.leadWithCare };
}

/**
 * Signs beyond the nine screening questions. Anger, pulling away, and
 * drinking more are common ways depression shows up in people trained to
 * push through, so they're named explicitly.
 */
export const DEPRESSION_SIGNS: readonly string[] = [
  "Feeling sad, empty, or numb most of the day",
  "Losing interest in things you used to enjoy, including people",
  "Irritability, a short fuse, or anger that's out of proportion",
  "Pulling away from family, friends, or your team",
  "Sleeping much more or much less than usual",
  "Being tired all the time, even after rest",
  "Changes in appetite or weight",
  "Trouble focusing, remembering, or making decisions",
  "Feeling worthless, guilty, or like a burden",
  "Drinking or using more to get through the day or night",
  "Thoughts of death or suicide",
];

export type CheckInAudience = "veteran" | "military" | "first-responder" | "family" | "other";

export const CHECK_IN_AUDIENCES: readonly { id: CheckInAudience; label: string }[] = [
  { id: "veteran", label: "Veteran" },
  { id: "military", label: "Active duty, Guard, or Reserve" },
  { id: "first-responder", label: "First responder" },
  { id: "family", label: "Family member or caregiver" },
  { id: "other", label: "Someone else" },
];

/**
 * Directory listing ids (/resources/:id) to suggest, in order. `talk` is
 * someone to talk to (peer and support lines); `care` is counseling and
 * treatment. Ids missing from the published directory are dropped at render,
 * so a retired listing never shows up as a broken link.
 */
export const CHECK_IN_RECOMMENDATIONS: Record<CheckInAudience, { talk: readonly string[]; care: readonly string[] }> = {
  veteran: {
    talk: ["vets4warriors", "make-the-connection"],
    care: ["va-vet-centers", "cohen-veterans-network", "give-an-hour", "the-headstrong-project"],
  },
  military: {
    talk: ["military-onesource", "vets4warriors", "real-warriors-campaign"],
    care: ["give-an-hour", "cohen-veterans-network"],
  },
  "first-responder": {
    talk: ["responder-health-safe-call-now", "copline", "nvfc-share-the-load-first-responder-helpline"],
    care: ["give-an-hour", "first-responder-support-network-wcpr"],
  },
  family: {
    talk: ["nami-helpline", "military-onesource"],
    care: ["give-an-hour", "cohen-veterans-network"],
  },
  other: {
    talk: ["nami-helpline", "crisis-text-line"],
    care: ["give-an-hour"],
  },
};

/** Directory deep link for "see all mental health programs" per audience (first responders span several audience ids, so no filter). */
export const CHECK_IN_DIRECTORY_WHO: Record<CheckInAudience, string | null> = {
  veteran: "veteran",
  military: "military",
  "first-responder": null,
  family: "family",
  other: null,
};
