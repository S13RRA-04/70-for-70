import type {
  BikeBuildComponentRow,
  BikeBuildContributor,
  BikeBuildDiagramHotspot,
  BikeBuildPhoto,
  BikeBuildStatusSummaryItem,
  BikeBuildTimelineEntry,
} from "@/types/bike-build";
import { TRI_BIKE_BUILD_PATH } from "@/lib/constants";

/**
 * Content for /journal/building-the-bike — the living "bike-build
 * adventure" record of turning a donated frame into a race-ready bicycle
 * for IRONMAN 70.3 Chattanooga. Kept as plain structured data (the same
 * pattern as src/lib/content/the-story.ts) rather than a Supabase table:
 * this is one continuing story with a rich per-update shape (technical
 * specs, photos, contributor credit, stable anchors), not a stream of
 * independent posts, and it doesn't need admin CRUD.
 *
 * See the project README's "Bike Build Journal Content" section for a
 * worked example of adding a new update. Short version: append one object
 * to BIKE_BUILD_TIMELINE (oldest-first; the newest entry goes last) and,
 * if a component's status changed, edit its row in
 * BIKE_BUILD_COMPONENT_STATUS. Nothing else needs to change — the page
 * derives "last updated," the latest-update teaser, and the anchor list
 * from this file automatically.
 */

export const BIKE_BUILD_INTRO =
  "Step one was getting a bike. As it turns out, a bicycle frame is sometimes just a very attractive list of additional problems.";

export const BIKE_BUILD_HERO_PHOTO = {
  src: "/journal/building-the-bike/frame-hero.jpg",
  alt: "The donated 2012 Stradalli Sorrento carbon frame and fork, standing on its own in black, white, and red.",
  caption: "The donated 2012 Stradalli Sorrento frame — the current foundation of the build. Not yet a bicycle.",
  width: 2400,
  height: 1800,
};

/**
 * Current-status summary panel — the compact "where things stand" block
 * near the top of the page. Edit in place; this is separate from the
 * per-component board below because it answers "is the bike done yet?"
 * rather than "what's the state of every part."
 */
export const BIKE_BUILD_STATUS_SUMMARY: BikeBuildStatusSummaryItem[] = [
  {
    label: "Frame / Build",
    status: "complete",
    statusLabel: "Complete",
    detail: "Donated 2012 Stradalli carbon frame is now a complete race bike — wheels with tires and tubes, handlebar/tape, seatpost, bottom bracket, aerobars, brifters, crankset, pedals, saddle, headset, both derailleurs, chain, and both brake calipers are all installed and the first test ride is done.",
  },
  {
    label: "Fit Confirmation",
    status: "confirmed",
    statusLabel: "Confirmed",
    detail: "Confirmed by the completed build and first test ride, October 11, 2026.",
  },
  {
    label: "Major Component Gap",
    status: "confirmed",
    statusLabel: "Resolved",
    detail: "Shimano 105 ST-R7000 mechanical 2×11 brifters purchased August 26, 2026.",
  },
  {
    label: "Aerobars & Seatpost",
    status: "confirmed",
    statusLabel: "Confirmed",
    detail: "Redshift Sports is providing aero bars and a seatpost for the build.",
  },
  {
    label: "Parts Inventory",
    status: "confirmed",
    statusLabel: "Complete",
    detail: "Full inventory taken September 19, 2026 — frame, wheelset, cockpit, crankset, saddle, and controls all confirmed in hand.",
  },
  {
    label: "Race Tires",
    status: "needed",
    statusLabel: "Needed",
    detail: "The only item left on the build. Training tires are mounted and the bike is rideable — race tires (targeting Continental GP5000s) still need to be ordered and swapped on before race day.",
  },
  {
    label: "Final Assembly",
    status: "complete",
    statusLabel: "Complete",
    detail: "As of October 11, 2026, final tuning, cable finishing, drivetrain adjustments, brake checks, and torque checks are done — the Stradalli is a finished bicycle.",
  },
  {
    label: "First Outdoor Ride",
    status: "complete",
    statusLabel: "Complete",
    detail: "Done — the first test ride happened October 11, 2026.",
  },
  {
    label: "Post-Ride Fine-Tuning",
    status: "complete",
    statusLabel: "Dialed In",
    detail: "The October 13, 2026 training ride surfaced shifting (front derailleur chainring transitions, rear derailleur cable tension/indexing), stiff brake levers, and saddle height/fore-aft fit that still need dialing in before race day. October 14, 2026: front shift cable tension adjusted, cockpit torqued down, and aerobar position locked in. As of December 3, 2026, after several weeks of fine-tuning and riding, shifting, braking, and front alignment are dialed in; work now turns to practicing the aero position.",
  },
  {
    label: "Race-Day Tune-Up",
    status: "confirmed",
    statusLabel: "Pledged",
    detail: "Bicycle Cove has pledged labor several weeks before race day, parts excluded.",
  },
];

/**
 * Reusable component/part inventory board. `status` drives color+icon;
 * `statusLabel` is the exact accessible text shown (kept close to how MBC
 * and the mechanic actually describe it, even where that's more specific
 * than the 7-value status taxonomy — e.g. "Mostly Available").
 */
export const BIKE_BUILD_COMPONENT_STATUS: BikeBuildComponentRow[] = [
  {
    component: "Frame",
    status: "confirmed",
    statusLabel: "Complete",
    notes: "2012 Stradalli carbon frame, sourced through Betsy and the Montgomery Bicycle Club community — now a complete, ridden bicycle.",
  },
  {
    component: "Fit",
    status: "confirmed",
    statusLabel: "Confirmed",
    notes: "Stack and front-end height confirmed workable by the completed build and first test ride, October 11, 2026.",
  },
  {
    component: "Bottom Bracket",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "68 mm threaded; Praxis M30 bottom bracket — installed September 21, 2026.",
  },
  {
    component: "Crankset",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "170 mm Praxis Zayante Carbon crankset with 50/34 chainrings — arrived September 2, 2026, installed September 22, 2026.",
  },
  {
    component: "Chainrings",
    status: "confirmed",
    statusLabel: "Selected",
    notes: "50/34.",
  },
  {
    component: "Wheel & Cassette",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "700C quick-release rim-brake wheelset with a Shimano Ultegra CS-6800 11-speed cassette already mounted — both wheels attached to the frame September 21, 2026.",
  },
  {
    component: "Front Derailleur",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Shimano FD-R7000 clamp-on front derailleur — purchased for $59.40, sidestepping the earlier braze-on-plus-adapter plan since the Stradalli doesn't have an integrated braze-on mount; installed October 9, 2026 alongside the chain. The October 13, 2026 training ride showed chainring shifts are still a little clunky — further adjustment needed. Front shift cable tension adjusted October 14, 2026 — shifting improved but still not perfect; fine-tuning continues. Dialed in as of December 3, 2026.",
  },
  {
    component: "Rear Derailleur",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Shimano 105 RD-R7000-GS medium cage, 11-speed — ordered September 21, 2026 for $38.62, mounted the weekend of September 26-27, 2026. Not required by the current cassette, but leaves room for a wider-range cassette later. The October 13, 2026 training ride showed cable tension and indexing still need dialing in. Dialed in as of December 3, 2026.",
  },
  {
    component: "Brake Calipers",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Shimano 105 BR-R7000/R7010 dual-pivot calipers, front and rear — ordered September 19, 2026 for $62.12, both installed the weekend of September 26-27, 2026. The October 13, 2026 training ride found the levers feeling stiff — adjustment still needed for a more confidence-inspiring response.",
  },
  {
    component: "Handlebars & Stem",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Specialized Hover drop handlebar on a Specialized V13 stem — handlebar installed September 21, 2026. Cockpit/handlebar mounting torqued down October 14, 2026 so the bar no longer twists under pressure.",
  },
  {
    component: "Headset Spacers",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Saipe 9-piece aluminium alloy fork/stem spacer set (2/3/5/10 mm), for front-end stack height, surfaced during assembly — ordered September 21, 2026 for $9.71, installed September 23, 2026 along with the headset top cap.",
  },
  {
    component: "Brake Cables",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Covered by the same Boao Universal Bike Brake Cable Kit purchased for the shift cables/housing — ordered September 18, 2026, delivered September 20, 2026; run from the shifters to both brake calipers the weekend of September 26-27, 2026.",
  },
  {
    component: "Brifters",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Shimano 105 ST-R7000 mechanical rim-brake 2×11 pair; purchased August 26, 2026, installed September 21, 2026.",
  },
  {
    component: "Aerobars",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Quick-Release Clip-on Aerobars, provided by Redshift Sports — an estimated $220 in-kind; installed September 21, 2026. Position locked down October 14, 2026.",
  },
  {
    component: "Seatpost",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Redshift Sports Dual Position seatpost — an estimated $250 in-kind; installed September 21, 2026.",
  },
  {
    component: "Seatpost Shim",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Provided by Redshift Sports to adapt the Dual Position seatpost to the frame's seat tube — an estimated $25 in-kind; installed September 21, 2026.",
  },
  {
    component: "Seat Tube Collar",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Quick-release aluminium alloy seatpost collar, to clamp the Redshift Sports seatpost in the frame — the first order (September 21, 2026, $9.71) turned out to be the wrong size; the correct-size replacement ($9.67) is installed.",
  },
  {
    component: "Saddle",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "ISM PR 3.0 (60mm), provided by ISM Saddles — arrived August 28, 2026, installed September 22, 2026. The October 13, 2026 training ride showed height and fore-aft position still need dialing in — next up on the fine-tuning list.",
  },
  {
    component: "Pedals",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "RockBros clipless pedals with cleats, purchased online for $43.19 — arrived September 16, 2026, installed September 22, 2026. Still practicing with clipless pedals on training rides.",
  },
  {
    component: "Shifter Cables & Housing",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Boao Universal Bike Brake Cable Kit (a combined shift- and brake-cable housing set) — purchased September 18, 2026 for $10.76, delivered September 20, 2026; routed and connected to the rear derailleur the weekend of September 26-27, 2026, and to the front derailleur October 9, 2026. Final cable tension finished October 11, 2026; front shift cable tension re-adjusted October 14, 2026 after the first training ride.",
  },
  {
    component: "Handlebar Tape",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "ALIEN PROS Chameleon Tail bar tape (set of 2) — purchased September 18, 2026 for $14.40, delivered September 20, 2026, wrapped the weekend of September 26-27, 2026.",
  },
  {
    component: "Chain",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Shimano 105 CN-HG601-11, 11-speed, 116-link — ordered September 19, 2026 for $26.48, arrived September 25, 2026, installed October 9, 2026 alongside the front derailleur. Three pairs of quick links ($9.17) purchased alongside it.",
  },
  {
    component: "Assembly Grease",
    status: "confirmed",
    statusLabel: "In Hand",
    notes: "Peaty's Speed Grease, 100g — ordered September 21, 2026 for $14.03; arrived and used to install the crankset, September 22, 2026.",
  },
  {
    component: "Training Tires",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "Vittoria Zaffiro EVO, 700×25C, black — ordered September 22, 2026 for $82.71, specifically for training rides; mounted September 30, 2026.",
  },
  {
    component: "Race Tires",
    status: "needed",
    statusLabel: "Needed",
    notes: "Targeting Continental Grand Prix 5000s, likely 700×25C — pending a clearance check for 28s on this older frame/brake setup.",
  },
  {
    component: "Tubes",
    status: "confirmed",
    statusLabel: "Installed",
    notes: "An initial pair ($15.00) plus an additional two-pack ($6.48) — purchased for the training tires and as race-day spares; installed with the training tires September 30, 2026.",
  },
  {
    component: "Assembly",
    status: "complete",
    statusLabel: "Complete",
    notes: "As of October 11, 2026: final tuning, cable finishing, drivetrain adjustments, brake checks, and torque checks are done. The Stradalli is a complete, race-configured bicycle.",
  },
  {
    component: "Pre-Race Tune-Up",
    status: "confirmed",
    statusLabel: "Confirmed",
    notes: "Bicycle Cove labor pledged; parts excluded.",
  },
  {
    component: "First Outdoor Ride",
    status: "complete",
    statusLabel: "Complete",
    notes: "Completed October 11, 2026.",
  },
];

/** Text-only for now — structured so a `logoUrl`/`logoAlt` pair can be added later without a redesign. See ContributorsSection. */
export const BIKE_BUILD_CONFIRMED_CONTRIBUTORS: BikeBuildContributor[] = [
  {
    name: "Betsy & MBC",
    role: "Frame sourcing, component inventory, mechanical evaluation",
    note: "Identified the donated Stradalli frame, began cataloguing available components, and connected the build with Bruce and Praxis.",
  },
  {
    name: "Bruce",
    role: "Fit and mechanical assessment",
    note: "Raised the fit question early on and evaluated the frame and components in person — confirmed by the completed build and first test ride.",
  },
  {
    name: "Praxis",
    role: "Bottom bracket & crankset",
    note: "Provided a compatible bottom bracket and 170 mm crankset in the selected 50/34 chainring configuration.",
  },
  {
    name: "Bicycle Cove",
    role: "Pre-race tune-up",
    note: "Pledged complimentary labor for a pre-race tune-up, parts excluded, scheduled well ahead of race day.",
  },
  {
    name: "Redshift Sports",
    role: "Aero bars & seatpost",
    note: "Providing aero bars, a seatpost, and a seatpost shim for the race bike build — an estimated $495 in-kind.",
  },
  {
    name: "Feedback Sports",
    role: "Mechanic stand",
    note: "Donated a Pro Mechanic 2.0 repair stand for the build and everything after it.",
  },
  {
    name: "ISM Saddles",
    role: "Saddle",
    note: "Provided the saddle going on the race bike — and sent a shirt along with it.",
  },
];

/** Support being discussed but not yet confirmed — kept separate so nothing here reads as a locked-in sponsorship. */
export const BIKE_BUILD_CONVERSATIONS_IN_PROGRESS: BikeBuildContributor[] = [
  {
    name: "Redemptive Cycles",
    role: "Used brifters request concluded",
    note: "A request for a compatible used pair was submitted August 26, 2026. A suitable Shimano 105 ST-R7000 pair was subsequently sourced and purchased elsewhere, closing the immediate brifter requirement.",
  },
];

/**
 * Photo slots for moments the story hasn't reached yet. Real photos already
 * taken (the bare frame, its details, the front end) live inline on the
 * relevant BIKE_BUILD_TIMELINE entry instead of here — this list is only
 * for future moments so the page never has to fake a photo it doesn't have.
 * Move an item out of this list once a real photo exists for it.
 */
export const BIKE_BUILD_PHOTO_ROADMAP: { label: string; description: string }[] = [
  { label: "The Mechanic's Inspection", description: "Bruce evaluating the frame and components in person." },
  { label: "Final Race Configuration", description: "The bike as it lines up at IRONMAN 70.3 Chattanooga." },
];

/**
 * The living timeline. Oldest first, newest last — the page renders this
 * array in order and treats the last item as "the latest update." Each
 * entry's `id` becomes its anchor (/journal/building-the-bike#<id>), so
 * once published, don't change an existing entry's id.
 */
export const BIKE_BUILD_TIMELINE: BikeBuildTimelineEntry[] = [
  {
    id: "training-without-a-bike",
    date: "2026-08-01",
    displayDate: "August 2026",
    title: "Training Without a Bike",
    summary:
      "Cycling is the newest of Cody's three disciplines, and training began without a dedicated outdoor bike to develop it on.",
    status: "The search begins",
    body: [
      "When I committed to preparing for the 2027 IRONMAN 70.3 Chattanooga, there was one fairly important detail missing: I did not own an outdoor training or race bike.",
      "Cycling was already the newest of the three disciplines for me. I had no established outdoor power baseline, no validated FTP, no experience sustaining race effort for 56 miles — and no bicycle on which to begin developing any of those things.",
      "The first objective was simple: find a safe, properly sized bicycle that could carry me through training and eventually to the starting line.",
      "Simple objectives have a sense of humor.",
    ],
  },
  {
    id: "knocking-on-doors",
    date: "2026-08-23",
    displayDate: "August 20–23, 2026",
    title: "Knocking on Doors",
    summary: "An outreach campaign to manufacturers, shops, and cycling and veteran-support organizations turned up leads more than answers.",
    status: "Outreach underway",
    body: [
      "I began contacting bicycle manufacturers, component companies, local shops, cycling organizations, and veteran-support groups.",
      "The request was deliberately flexible. A complete bike would have been ideal, but a frameset, demo bike, season-long loaner, meaningful discount, used equipment, or component support could all help move the campaign forward.",
      "Most companies had already committed their sponsorship budgets or were unable to support an individual campaign. The responses were not always the answer I hoped for, but each conversation taught me more about bike sizing, compatibility, sponsorships, and what this build would actually require.",
      "The likely frame-size range appeared to be approximately 51–54 centimeters, but that still needed to be confirmed through an in-person evaluation or professional fitting.",
    ],
  },
  {
    id: "redshift-offers-to-check",
    date: "2026-08-24",
    displayDate: "August 24, 2026",
    title: "Redshift Offers to Check the Parts Shelf",
    summary: "Redshift Sports offered to check whether it has compatible aerobars — pending a bike that didn't exist yet to photograph.",
    status: "Aerobar support under review",
    contributors: ["Redshift Sports"],
    body: [
      "Erik, co-founder and engineer at Redshift Sports, offered to check whether Redshift had aerobars it could provide for the campaign.",
      "Before compatibility could be determined, Redshift needed the bike's make, model, year, handlebar information, and photographs showing the handlebar and stem.",
      "At that point, there was still a small technical obstacle: I did not yet have a completed bike — or even a fully identified cockpit — to photograph.",
      "Redshift's offer remained open while the rest of the bicycle took shape.",
    ],
  },
  {
    id: "a-stradalli-frame-appears",
    date: "2026-08-25",
    displayDate: "August 25, 2026",
    title: "A Stradalli Frame Appears",
    summary: "Betsy and the MBC community identified a donated 2012 Stradalli carbon frame as the possible foundation of the build.",
    status: "Donated frame identified",
    featured: false,
    contributors: ["Betsy & MBC"],
    photos: [
      {
        src: "/journal/building-the-bike/frame-hero.jpg",
        alt: "The donated 2012 Stradalli Sorrento carbon frame and fork standing upright in a garage.",
        caption: "The frame, standing on its own for the first time. Confirmed: it looks great. Unconfirmed: everything else.",
        width: 2400,
        height: 1800,
      },
      {
        src: "/journal/building-the-bike/frame-overhead.jpg",
        alt: "The bare Stradalli frame and fork laid out on the floor, showing the full silhouette from above.",
        caption: "The bare frame and fork, laid out in full. A frame is less a bicycle than a very attractive list of future decisions.",
        width: 2000,
        height: 1500,
      },
      {
        src: "/journal/building-the-bike/frame-front-end.jpg",
        alt: "The Stradalli frame's front end, showing the head tube and fork steerer.",
        caption: "The front end — head tube and fork steerer — which is exactly the part later put in question by the fit conversation below.",
        width: 2000,
        height: 1500,
      },
      {
        src: "/journal/building-the-bike/frame-serial-detail.jpg",
        alt: "Close-up of the frame's dropout area showing a stamped serial number plate.",
        caption: "Frame detail and serial marking, for the record.",
        width: 1600,
        height: 1200,
      },
    ],
    technicalDetails: {
      heading: "Frame Geometry",
      note: "Approximate measurements supplied with the donated frame — not a verified manufacturer geometry chart. Final fit still requires an in-person, preferably professional, assessment.",
      items: [
        { label: "RC", value: "410 mm" },
        { label: "O", value: "520 mm" },
        { label: "Reach", value: "approximately 460 mm" },
        { label: "S", value: "510 mm" },
        { label: "HS", value: "135 mm" },
        { label: "F", value: "370 mm" },
        { label: "FC", value: "580 mm" },
        { label: "WB", value: "1000 mm" },
      ],
    },
    body: [
      "The entire project changed when Betsy and the MBC community identified a donated 2012 Stradalli carbon frame that might serve as the foundation of the build.",
      "Even stripped down to the frame, it looked fantastic. Better yet, its black, white, and red appearance fit naturally with the campaign's visual identity. Apparently the bike had received the branding brief before I did.",
      "The frame appeared to be a road-oriented carbon platform that could potentially be configured for triathlon use. It was not yet possible to call it a complete bicycle, a proper fit, or a race-ready machine.",
      "A bare frame is less a bicycle than a very attractive list of future decisions.",
    ],
  },
  {
    id: "the-fit-question",
    date: "2026-08-25",
    displayDate: "August 25, 2026",
    title: "The Fit Question",
    summary: "Bruce raised the question that matters most: will the frame's stack and front end actually fit safely?",
    status: "Fit and stack unresolved",
    contributors: ["Bruce"],
    technicalDetails: {
      heading: "Approximate Body Measurements",
      note: "Used only to reason about probable fit — not a substitute for an in-person or professional fitting.",
      items: [
        { label: "Height", value: "5 ft 9.75 in" },
        { label: "Cycling Inseam", value: "31 in" },
        { label: "Torso", value: "26 in" },
        { label: "Arm", value: "26 in" },
        { label: "Shoulder Width", value: "20 in" },
        { label: "Femur", value: "24 in" },
      ],
    },
    body: [
      "Bruce raised the most important question of the entire build: would the frame actually fit me?",
      "The concern was not simply the nominal frame size. The approximate geometry and relatively low front end raised questions about stack, handlebar height, and whether I could maintain a comfortable and sustainable position during a 56-mile bike leg.",
      "Those measurements suggested that the frame might be workable, but “might” is not good enough when comfort, handling, and injury prevention are involved.",
      "The bike still required an in-person evaluation and preferably a professional fitting before significant money was spent completing it.",
      "Fit first. Components second.",
    ],
  },
  {
    id: "mbc-starts-taking-inventory",
    date: "2026-08-25",
    displayDate: "August 25, 2026",
    title: "MBC Starts Taking Inventory",
    summary: "Betsy and the MBC team began cataloguing what's on hand and confirmed the frame's bottom-bracket standard.",
    status: "Component inventory underway",
    contributors: ["Betsy & MBC"],
    technicalDetails: {
      heading: "Confirmed & Planned",
      items: [
        { label: "Bottom Bracket", value: "68 mm threaded (confirmed)" },
        { label: "Drivetrain Plan", value: "Shimano-compatible, double chainring" },
        { label: "Wheel & Cassette", value: "11-speed, available through MBC; expected 11–32" },
      ],
    },
    body: [
      "Betsy and the MBC team began evaluating the frame and identifying which components were already available.",
      "The frame uses a 68 mm threaded bottom bracket, resolving one major compatibility question.",
      "MBC also had an 11-speed wheel, an 11-speed cassette, a likely 11–32 cassette range, most of the remaining components needed for the build, and access to mechanics capable of assessing the frame and available parts.",
      "The planned drivetrain would be Shimano-compatible and use a double chainring.",
      "The exact build sheet remained subject to the mechanic's inspection, but the project had moved from searching for an entire bicycle to filling a much shorter component list.",
    ],
  },
  {
    id: "praxis-solves-the-crankset-problem",
    date: "2026-08-25",
    displayDate: "August 25, 2026",
    title: "Praxis Solves the Crankset Problem",
    summary: "Praxis offered a compatible bottom bracket and 170 mm crankset, and Cody chose a 50/34 chainring setup.",
    status: "Bottom bracket and crankset support offered",
    contributors: ["Praxis"],
    technicalDetails: {
      heading: "Crankset & Chainrings",
      items: [
        { label: "Crank Length", value: "170 mm" },
        { label: "Chainring Options Offered", value: "48/32, 50/34, 52/36" },
        { label: "Selected", value: "50/34" },
      ],
    },
    body: [
      "Praxis confirmed that it could provide a compatible bottom bracket and crankset in the preferred 170 mm crank length.",
      "I selected 50/34. That combination should provide a practical balance between usable speed, climbing range, training flexibility, and the demands of a first 70.3 bike leg.",
      "Praxis also asked to be included in the bike-build story and campaign updates. Its support transformed the crankset and bottom-bracket question from an unresolved technical problem into one of the strongest confirmed pieces of the proposed build.",
    ],
  },
  {
    id: "bicycle-cove-offers-the-tune-up",
    date: "2026-08-25",
    displayDate: "August 25, 2026",
    title: "Bicycle Cove Offers the Final Tune-Up",
    summary: "Bicycle Cove pledged complimentary labor for a pre-race tune-up, parts excluded, well ahead of race day.",
    status: "Pre-race tune-up labor confirmed",
    contributors: ["Bicycle Cove"],
    body: [
      "Jessica at Bicycle Cove offered complimentary labor for a pre-race tune-up, excluding any required parts.",
      "The tune-up will need to take place several weeks before race day — not during the traditional athlete ritual of discovering mechanical problems at the last possible moment.",
      "The bike does not exist as a complete machine yet, but it already has a place to receive its final mechanical inspection before Chattanooga.",
    ],
  },
  {
    id: "one-major-piece-is-still-missing",
    date: "2026-08-26",
    displayDate: "August 26, 2026",
    title: "One Major Piece Is Still Missing",
    summary: "The remaining major gap: a matched pair of Shimano-compatible, mechanical rim-brake brifters for a 2×11 drivetrain.",
    status: "Brifters needed",
    technicalDetails: {
      heading: "What Will and Won't Work",
      items: [
        { label: "Preferred", value: "Shimano 105 ST-R7000 pair, or Shimano Ultegra ST-R8000 pair" },
        { label: "Also acceptable", value: "Another matched Shimano road 2×11 mechanical rim-brake pair, mechanic-approved" },
        { label: "Won't work", value: "Hydraulic-disc levers, 12-speed levers, 10-speed levers, 1x/single-lever setups, or unmatched pairs" },
      ],
    },
    body: [
      "After reviewing MBC's available components, the remaining major gap became clear: the bike needs a matched pair of Shimano-compatible mechanical rim-brake STI levers, commonly called brifters, for a 2×11 road drivetrain.",
      "Hydraulic-disc levers, 12-speed levers, 10-speed levers, one-by levers, or randomly mismatched components will not solve the problem.",
      "Brifters are awkwardly named, mechanically important, and apparently quite capable of standing between a carbon frame and its dreams.",
    ],
  },
  {
    id: "redemptive-cycles-joins-the-search",
    date: "2026-08-26",
    displayDate: "August 26, 2026",
    title: "Redemptive Cycles Joins the Search",
    summary: "A request for a compatible used brifter set went to Redemptive Cycles in Birmingham; a response is pending.",
    status: "Used brifter request submitted",
    body: [
      "Betsy recommended Redemptive Cycles in Birmingham as a possible source for used components.",
      "I contacted the shop with the specific drivetrain requirements and asked whether it had a compatible used set available, along with questions about condition, pricing, and whether donated or discounted support might be possible.",
      "The request emphasized that the immediate need is not an expensive upgrade. It's a safe, compatible set of controls that will allow the donated frame and available components to become a functioning bicycle.",
      "Redemptive Cycles confirmed receipt of the request. Its response is pending.",
    ],
  },
  {
    id: "where-the-build-stands",
    date: "2026-08-26",
    displayDate: "August 26, 2026",
    title: "Where the Build Stands",
    summary:
      "A donated frame, a bottom bracket and crankset, a wheelset, a pledged tune-up, and now a purchased pair of brifters — aerobar compatibility remains under review.",
    status: "Build in progress",
    body: [
      "The project now has the beginnings of a real bicycle: a donated 2012 Stradalli carbon frame, a confirmed 68 mm threaded bottom-bracket standard, a Praxis M30 bottom bracket and 170 mm crankset in the selected 50/34 configuration, an 11-speed wheel and 11–32 cassette available through MBC, most remaining components available, and now a purchased pair of Shimano 105 ST-R7000 2×11 mechanical brifters.",
      "Possible aerobar support is still being evaluated by Redshift Sports, Bicycle Cove has pledged pre-race tune-up labor, and Bruce is continuing to evaluate the frame and final build configuration.",
      "Important questions remain: Can the frame be fitted comfortably and safely? What exact components will survive the final compatibility check? Does the build still require a new 11-speed chain or additional cable and housing supplies? Will the proposed cockpit accept the Redshift aerobars? What will the completed bike feel like on its first outdoor ride?",
      "The bike is not assembled, fitted, tested, or race-ready.",
      "Not yet.",
      "But one of the largest remaining pieces is no longer a question mark.",
    ],
  },
  {
    id: "brifters-purchased",
    date: "2026-08-27",
    displayDate: "August 26, 2026",
    title: "The Controls Are Covered",
    summary:
      "A matched pair of Shimano 105 ST-R7000 mechanical brifters has been purchased, closing the build's largest remaining drivetrain gap.",
    status: "Brifters purchased",
    contributors: ["Bruce"],
    photos: [
      {
        src: "/journal/building-the-bike/brifters-shimano-105.png",
        alt: "A matched pair of Shimano 105 ST-R7000 mechanical road shift/brake levers.",
        caption: "The Shimano 105 ST-R7000 brifters, purchased August 26, 2026 — the build's primary cockpit controls, now secured.",
        width: 1254,
        height: 1285,
      },
    ],
    technicalDetails: {
      heading: "Brifters Purchased",
      items: [
        { label: "Model", value: "Shimano 105 ST-R7000, mechanical 2×11" },
        { label: "Price", value: "$138.99 for the pair" },
      ],
    },
    body: [
      "The largest remaining drivetrain gap is officially closed.",
      "After confirming compatibility with Bruce, I purchased a matched pair of Shimano 105 ST-R7000 mechanical 2×11 shift/brake levers for the Stradalli build.",
      "The ST-R7000 levers match the planned Shimano-compatible 11-speed drivetrain, double chainring, and mechanical rim-brake configuration. They will control the front and rear shifting while also serving as the bike's primary brake levers.",
      "The pair was purchased for $138.99, considerably less than many current retail listings for the same component.",
      "This means the build now has its primary cockpit controls secured. The remaining details are increasingly becoming matters of final inventory, fit, assembly, cabling, chain selection, and aerobar compatibility rather than major component sourcing.",
      "For a bike that began as a bare carbon frame, that is a substantial step forward.",
    ],
  },
  {
    id: "a-neighbor-lends-a-bike",
    date: "2026-08-28",
    displayDate: "August 28, 2026",
    title: "A Neighbor Lends a Hand — and a Bike",
    summary:
      "The Stradalli still isn't rideable, so a neighbor loaned a bike to train on in the meantime.",
    status: "Training bike secured (loaner)",
    photos: [
      {
        src: "/journal/building-the-bike/loaner-bike-blue-trail.jpg",
        alt: "A red Trek hybrid bike parked on a paved trail beside a \"Blue Trail 4 Miles\" sign.",
        caption: "The loaner — a red Trek — out on the trail. Not the race bike. Just something to actually pedal in the meantime.",
        width: 1512,
        height: 2016,
      },
    ],
    body: [
      "The Stradalli build still isn't rideable — no confirmed fit, no finished cockpit, no assembly. None of that stops training from needing to start.",
      "A neighbor solved the immediate problem by loaning me a bike: a red Trek, already built and already rideable, good for exactly as long as it takes to either finish the Stradalli or find one of my own.",
      "This bike isn't part of the build. It doesn't get a line on the component board below, and it isn't the bike going to Chattanooga. It's a bridge — a way to put in real outdoor miles while the actual race bike is still a list of unresolved questions.",
      "Sometimes the fastest way to keep moving forward is somebody else's spare bike and a trail sign pointing the way.",
    ],
  },
  {
    id: "ism-saddle-arrives",
    date: "2026-08-28",
    displayDate: "August 28, 2026",
    title: "ISM Delivers the Saddle — and a Shirt",
    summary: "The ISM PR 3.0 saddle pledged for the build arrived, along with an ISM t-shirt that wasn't part of the ask.",
    status: "Saddle in hand",
    contributors: ["ISM Saddles"],
    photos: [
      {
        src: "/journal/building-the-bike/ism-saddle-and-shirt.jpeg",
        alt: "An ISM PR 3.0 saddle resting on a dark gray ISM-branded t-shirt.",
        caption: "The ISM PR 3.0 saddle, size 60mm — and the shirt ISM sent along with it.",
        width: 2856,
        height: 2142,
      },
    ],
    technicalDetails: {
      heading: "Saddle",
      items: [
        { label: "Model", value: "ISM PR 3.0" },
        { label: "Size", value: "60mm" },
      ],
    },
    body: [
      "Two weeks after Praxis and Redshift turned open questions into real hardware, ISM did the same for the saddle: the PR 3.0 they pledged showed up, size 60mm, ISM branding intact.",
      "A cutout saddle isn't a small ask — it's the kind of component that either works for a rider's anatomy or genuinely doesn't, no matter how good the rest of the build is. ISM backing that with real hardware instead of just an offer is one more piece of this bike that no longer has to be sourced, guessed at, or worried about.",
      "ISM also sent along a shirt — not something I asked for, just a nice gesture that came with the box.",
      "Huge thanks to ISM Saddles for getting behind this campaign with real support, not just a conversation.",
    ],
  },
  {
    id: "praxis-crankset-arrives",
    date: "2026-09-02",
    displayDate: "September 2, 2026",
    title: "Praxis Delivers: The Crankset Is Here",
    summary: "The Praxis crankset, chainrings, and bottom bracket showed up — turning last week's offer into real parts on the counter.",
    status: "Crankset & bottom bracket in hand",
    contributors: ["Praxis"],
    photos: [
      {
        src: "/journal/building-the-bike/praxis-crankset-arrived.jpg",
        alt: "A Praxis Zayante Carbon crank arm, a 50/34 chainring, a boxed Praxis bottom bracket, chainring bolts, and bubble wrap laid out on a countertop.",
        caption: "Everything Praxis sent for the crankset and bottom bracket — Zayante Carbon crank arm, 50/34 chainring, boxed M30 bottom bracket, and hardware.",
        width: 2000,
        height: 1500,
      },
    ],
    technicalDetails: {
      heading: "What Arrived",
      items: [
        { label: "Crank Arm", value: "Praxis Zayante Carbon, 170 mm" },
        { label: "Chainrings", value: "50/34, LT2 spider, X-Rings" },
        { label: "Bottom Bracket", value: "Praxis M30" },
      ],
    },
    body: [
      "The parts Praxis offered last week showed up: a Zayante Carbon crank arm, a Praxis 50/34 chainring, a boxed M30 bottom bracket, and the chainring bolts to hold it all together.",
      "It's exactly the 170 mm crank length and 50/34 chainring configuration I selected — the same setup that turned the crankset and bottom-bracket question from an open problem into one of the strongest confirmed pieces of this build.",
      "Huge thanks to Praxis for backing that offer with real hardware, not just a conversation. That's one more component that no longer has to be sourced, guessed at, or worried about before the mechanic's inspection.",
      "Next up: getting these into Bruce's hands so they can be checked against the frame and the rest of the drivetrain.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "redshift-confirms-aero-bars-and-seatpost",
    date: "2026-09-02",
    displayDate: "September 2, 2026",
    title: "Redshift Confirms: Aero Bars and a Seatpost",
    summary:
      "Redshift Sports has confirmed it's providing aero bars, a seatpost, and a seatpost shim for the race bike — an estimated $495 in-kind — closing the aerobar question that had been open since late August.",
    status: "Aero bars & seatpost confirmed",
    contributors: ["Redshift Sports"],
    costTable: {
      heading: "Donated Value",
      note: "Retail estimates for the components Redshift Sports is providing, not what the team was billed.",
      rows: [
        { part: "Quick-Release Clip-on Aerobars", cost: "$220" },
        { part: "Dual Position seatpost", cost: "$250" },
        { part: "Seatpost shim", cost: "$25" },
      ],
      totalLabel: "Estimated total in-kind value",
      totalValue: "$495",
    },
    body: [
      "The aerobar question that's been open since late August is closed: Redshift Sports is providing aero bars, a seatpost, and a seatpost shim for the race bike.",
      "Erik and the team at Redshift first offered to check compatibility once the final cockpit was known. Now that the frame, crankset, and drivetrain have taken real shape, that offer has turned into confirmed support.",
      "Between the aero bars, the seatpost, and the shim, three more items come off the open-questions list and onto the actual build sheet — an estimated $495 in donated gear.",
      "Huge thanks to Redshift Sports for backing this campaign with real hardware.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "pearl-izumi-cycling-shoes",
    date: "2026-09-10",
    displayDate: "Week of September 8, 2026",
    title: "Cycling Shoes: Quest Road Shoes",
    summary: "A pair of Quest Road cycling shoes — purchased, not donated — rounding out the connection from pedal to cockpit.",
    status: "Cycling shoes purchased",
    technicalDetails: {
      heading: "Cycling Shoes",
      items: [
        { label: "Model", value: "Men's Quest Road Shoes, black" },
        { label: "Price", value: "$67.19" },
      ],
    },
    body: [
      "Cycling shoes had been sitting on the gear-needs list as \"Needed\" since this page started. This is the one that came off the list by simply buying it.",
      "A pair of Quest Road cycling shoes: stiff soles, a proper clipless cleat interface, and the actual connection point between the pedals below and the aero position everything else on this bike is built around.",
      "Unlike the saddle, the crankset, or the aero bars, there's no sponsor behind this one — just a purchase, made because training doesn't wait for every piece of the puzzle to be donated.",
    ],
  },
  {
    id: "feedback-sports-mechanic-stand",
    date: "2026-09-16",
    displayDate: "September 16, 2026",
    title: "Feedback Sports Sends a Home Base for the Bike",
    summary:
      "Feedback Sports has provided a Pro Mechanic 2.0 repair stand — the tool that turns a garage floor into an actual workspace between now and race day.",
    status: "Mechanic stand secured",
    contributors: ["Feedback Sports"],
    photos: [
      {
        src: "/journal/building-the-bike/feedback-sports-stand-shipping-box.jpeg",
        alt: "A shipping box printed with 'Sport Mechanic 2.0 [Bike Repair Stand]' and a Feedback Sports shipping label addressed to Cody Hitson.",
        caption: "The Pro Mechanic 2.0 repair stand, fresh off the truck from Feedback Sports.",
        width: 2142,
        height: 2856,
      },
      {
        src: "/journal/building-the-bike/feedback-sports-stand-assembled.jpeg",
        alt: "A Feedback Sports repair stand assembled and standing on a garage floor, its clamp arm extended and empty, ready for a bike.",
        caption: "Assembled and ready to hold the frame through everything left in this build.",
        width: 2142,
        height: 2856,
      },
    ],
    body: [
      "Somewhere between a bare frame and a race-ready bicycle, a bike needs a place to actually be worked on — something better than a kickstand and a hopeful attitude.",
      "Feedback Sports solved that problem with a donated Pro Mechanic 2.0 repair stand. It isn't a component of the bike itself, but it's about to become one of the most-used tools in this entire build — holding the frame steady through inventory, installation, adjustments, and whatever else turns up between now and Chattanooga.",
      "Between now and race day, this stand is going to earn its keep.",
      "Huge thanks to Feedback Sports for making sure the bike has somewhere to stand while it becomes a bicycle.",
    ],
  },
  {
    id: "mbc-parts-head-home",
    date: "2026-09-16",
    displayDate: "September 16, 2026",
    title: "The Parts Are (Almost) Home",
    summary:
      "Family picked up the available components from Montgomery Bicycle Club — full inventory, and the start of actual assembly, happens this weekend.",
    status: "Inventory pending",
    contributors: ["Betsy & MBC"],
    body: [
      "The components MBC has been holding for this build didn't stay at MBC. My family picked them up — which means the parts are now closer to this bike than they've been since the search for one started back in August.",
      "I haven't gotten my hands on them yet. That happens this weekend, when I collect everything from my family and finally take a real inventory — not the estimated, conversation-based inventory this page has been running on, but an actual count of what's in the boxes.",
      "Once that's done, the plan is to start assembling. The components I already know are going on this bike: the ISM saddle, the Praxis crankset that arrived a couple weeks ago, the Shimano 105 brifters, and a set of RockBros pedals I picked up online myself.",
      "I also already know two things are missing: tires and a chain. Neither is sourced yet.",
      "Beyond that? What else this build still needs is honestly still an open question — one this weekend's inventory should start answering.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "rockbros-pedals-arrive",
    date: "2026-09-16",
    displayDate: "September 16, 2026",
    title: "Pedals and Cleats: RockBros",
    summary: "A pair of RockBros clipless pedals with cleats arrived — the last piece connecting shoe to crank.",
    status: "Pedals in hand",
    photos: [
      {
        src: "/journal/building-the-bike/rockbros-pedals.png",
        alt: "A pair of RockBros clipless bicycle pedals with matching cleats and hex wrenches, as listed for purchase.",
        caption: "The RockBros clipless pedals and cleats, as ordered.",
        width: 942,
        height: 782,
      },
    ],
    body: [
      "Two days ago, the plan was \"I know I'll need tires and a chain — what else, I don't know yet.\" Pedals turned out to be one of the answers.",
      "A pair of RockBros clipless pedals, cleats included, arrived the same day the MBC parts started their trip home, for $43.19. Between these and the Quest Road shoes bought a couple weeks earlier, the connection from foot to crank is now fully accounted for.",
      "Like the shoes, this was a straightforward purchase, not a donation — sometimes the fastest way to close a gap is just to close it.",
    ],
  },
  {
    id: "cables-tape-and-tomorrows-pickup",
    date: "2026-09-18",
    displayDate: "September 18, 2026",
    title: "Cables, Housing, Bar Tape — and Tomorrow's the Day",
    summary: "Shifter cables, housing, and handlebar tape are ordered and due Sunday — and tomorrow, the parts finally come home.",
    status: "Consumables ordered; pickup tomorrow",
    body: [
      "Two more purchases went in today: shifter cables and housing, and handlebar tape. Neither is glamorous, and neither was really answerable until the frame and drivetrain were far enough along to know exactly what the cabling needs to do. Both are expected to arrive Sunday, September 20.",
      "The bigger news is what happens before that shipment even shows up: tomorrow, I'm picking up the bike — the actual components MBC has been holding, that my family collected on my behalf a couple of days ago.",
      "That's the moment this page has been building toward since the frame first showed up in a garage in late August: real inventory, in hand, instead of a list of parts scattered across a shop, a family member's car, and a handful of online orders.",
      "Not assembled yet. Not fitted yet. But for the first time, everything is finally about to be in one place.",
    ],
  },
  {
    id: "taking-inventory",
    date: "2026-09-19",
    displayDate: "September 19, 2026",
    title: "Building the Bike: Taking Inventory",
    summary:
      "With the parts finally collected, today was inventory day — laying everything out to see what's actually here, what's compatible, and what's still missing.",
    status: "Full inventory complete",
    photos: [
      {
        src: "/journal/building-the-bike/inventory-frame.jpeg",
        alt: "The Stradalli Sorrento carbon frame and fork laid out in the bed of a truck.",
        caption: "The frame, laid out for inventory day.",
        width: 2856,
        height: 2142,
      },
      {
        src: "/journal/building-the-bike/inventory-wheelset.jpeg",
        alt: "A front and rear 700C wheelset laid out in the bed of a truck, the rear wheel already fitted with a cassette.",
        caption: "The wheelset — usable as-is, with the cassette already on the rear wheel.",
        width: 2016,
        height: 1512,
      },
      {
        src: "/journal/building-the-bike/inventory-ultegra-cassette.jpeg",
        alt: "A close-up of a Shimano Ultegra CS-6800 11-speed bicycle cassette.",
        caption: "The Shimano Ultegra CS-6800, 11-speed — already mounted on the rear wheel, one less thing to buy.",
        width: 2016,
        height: 1512,
      },
      {
        src: "/journal/building-the-bike/inventory-cockpit.jpeg",
        alt: "A Specialized Hover drop handlebar attached to a Specialized V13 stem.",
        caption: "The cockpit: a Specialized Hover handlebar on a Specialized V13 stem.",
        width: 2856,
        height: 2142,
      },
      {
        src: "/journal/building-the-bike/inventory-bottom-bracket-shell.jpeg",
        alt: "A close-up of the Stradalli frame's bottom bracket shell.",
        caption: "The bottom bracket shell, ready for the Praxis bottom bracket.",
        width: 2856,
        height: 2142,
      },
    ],
    technicalDetails: {
      heading: "Drivetrain Plan",
      items: [
        { label: "Shifting / Braking", value: "Shimano 105 R7000, mechanical 2×11" },
        { label: "Crankset", value: "Praxis 50/34, 170 mm" },
        { label: "Cassette", value: "Shimano Ultegra CS-6800, 11-speed (already on the rear wheel)" },
      ],
    },
    costTable: {
      heading: "The Remaining Shopping List (Estimated)",
      note: "Shift cables and housing are already in hand — the brake-cable line below is a carried-over estimate from before that, not yet re-priced for brake cables alone.",
      rows: [
        { part: "Shimano 105 FD-R7000 front derailleur", cost: "$30–40" },
        { part: "Front derailleur clamp adapter", cost: "$15–25" },
        { part: "Shimano 105 RD-R7000-GS rear derailleur", cost: "$45–70" },
        { part: "Shimano 105 BR-R7000 brake calipers", cost: "$65–90" },
        { part: "Continental GP5000 tires ×2", cost: "$90–120" },
        { part: "Tubes ×2", cost: "$15–25" },
        { part: "Shimano CN-HG601 11-speed chain", cost: "$30–40" },
        { part: "Brake cables", cost: "$30–45" },
      ],
      totalLabel: "Estimated remaining total",
      totalValue: "$320–455",
    },
    body: [
      "The Stradalli build is starting to look less like a pile of bike parts and more like an actual race bike.",
      "Today was inventory day. Before buying anything else, I laid everything out and worked through what came with the frame, what I've already acquired for the build, what's compatible, and — most importantly — what I'm still missing.",
      "There was some good news. The frame already has its rear derailleur hanger installed, the wheelset is usable, and the rear wheel came with a Shimano Ultegra CS-6800 11-speed cassette already mounted. That's several things I thought I might have to buy that are already covered.",
      "The foundation of the build is now pretty solid: the Stradalli full-carbon frame and fork, a 700C quick-release rim-brake wheelset, that Ultegra cassette, the rear derailleur hanger, the Shimano 105 ST-R7000 2×11 mechanical shifters and brake levers, the Praxis 50/34 carbon crankset and bottom bracket, a Specialized cockpit — drop handlebars and a V13 stem, the ISM saddle, the Lazer Victor KinetiCore aero helmet, a pair of Quest Road cycling shoes, and the RockBros pedals and cleats.",
      "The drivetrain plan is also finally settled. I'm building around Shimano 105 R7000 mechanical 2×11, using the Praxis crankset and the existing Ultegra cassette. That's a combination that gives me a reliable, serviceable mechanical drivetrain without throwing money at marginal upgrades just because they say Ultegra on them.",
      "There are really only a handful of major pieces standing between the current pile of parts and a functioning bicycle.",
      "Derailleurs: I still need both. The rear will most likely be a Shimano 105 RD-R7000-GS medium cage. The current cassette doesn't require the GS cage, but it gives me the option of moving to a wider-range cassette later without replacing the derailleur. For the front, I'm looking at the Shimano 105 FD-R7000-F braze-on derailleur. The Stradalli doesn't appear to have an integrated braze-on mount, so I'll also need the correctly sized clamp adapter for the frame.",
      "Brakes: the bike needs front and rear rim-brake calipers. The obvious match is a set of Shimano 105 BR-R7000 dual-pivot calipers.",
      "Tires: the wheels are here, but they're naked. I'm currently looking at Continental Grand Prix 5000s, most likely in 700×25C. I'd like to run 28s if possible, but I'm not buying them until I know this older frame and brake setup has adequate clearance. I'll also need two tubes.",
      "Chain: a fresh 11-speed chain is cheap insurance on a drivetrain being assembled from several different sources. The current target is a Shimano CN-HG601-11.",
      "Finally, I'll need brake cables to finish connecting the new calipers — the shift cables and housing are already in hand from a couple of days ago.",
      "I'll keep hunting for deals rather than blindly ordering everything at retail. This entire build has been about putting together a capable race bike intelligently — not seeing how quickly I can empty my wallet.",
      "There's still work ahead, but the character of the project has changed. I'm not trying to figure out what bike I'm going to build anymore.",
      "The frame is here. The wheels are here. The cockpit is here. The crank and bottom bracket are here. The saddle is here. The controls are here. The shoes and pedals are here. Even the cassette turned out to already be sitting on the rear wheel.",
      "Now it's a finite shopping list. Brakes. Derailleurs. Tires. Chain. Cables.",
      "Then comes assembly. And after spending all this time collecting parts, measuring, researching compatibility, chasing deals, and figuring out what this old Stradalli needs, that's the part I've been waiting for: turning the collection of parts into a bike — and then finding out how fast I can make it go.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "assembly-begins",
    date: "2026-09-21",
    displayDate: "September 21, 2026",
    title: "Assembly Begins",
    summary:
      "The parts didn't just make it home — they made it onto the bike. Wheels, handlebar, seatpost, and bottom bracket are installed; the crankset, pedals, aerobars, brifters, and saddle are next.",
    status: "Assembly underway",
    photos: [
      {
        src: "/journal/building-the-bike/assembly-begins-frame-on-stand.jpeg",
        alt: "The Stradalli Sorrento frame mounted on a Feedback Sports repair stand in a garage, with both wheels and a drop handlebar already installed.",
        caption: "Up on the Feedback Sports stand, with wheels, handlebar, and seatpost already on.",
        width: 4032,
        height: 3024,
      },
    ],
    technicalDetails: {
      heading: "Assembly Status",
      items: [
        { label: "Installed", value: "Wheels, Specialized handlebar, Redshift Sports seatpost, Praxis bottom bracket" },
        { label: "In hand, not yet installed", value: "Praxis crankset, RockBros pedals, Redshift Sports aerobars, Shimano 105 brifters, ISM saddle" },
        { label: "Ordered, awaiting delivery", value: "Chain, rim brake set" },
        { label: "Still to order", value: "Front derailleur, rear derailleur, tires" },
      ],
    },
    body: [
      "The parts didn't just make it home — they made it onto the bike. Assembly has officially started.",
      "The frame is up on the donated Feedback Sports Mechanic 2.0 stand, which turns out to be exactly as useful as advertised. Both wheels are attached. The Specialized handlebar is on. The Redshift Sports multi-position seatpost is in. The Praxis bottom bracket is installed.",
      "Still to go, but already in hand: the Praxis crankset, the RockBros pedals, the Redshift Sports aerobars, the Shimano 105 brifters, and the ISM saddle. None of that is a sourcing question anymore — it's just a matter of turning wrenches.",
      "A chain and a rim brake set are ordered and on the way. The front and rear derailleurs and a set of tires are still on the shopping list — the last real gaps left in the build.",
      "Next up: another inventory pass once everything's on, a fit adjustment, and then — assuming nothing else goes sideways — a real test ride.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "headset-spacers-and-seat-collar-ordered",
    date: "2026-09-21",
    displayDate: "September 21, 2026",
    title: "Two More Small Parts: Headset Spacers and a Seat Tube Collar",
    summary:
      "Assembly turned up two more small gaps — an alloy headset spacer set and a seat tube collar — neither on last week's shopping list, and both now ordered.",
    status: "Consumables ordered",
    technicalDetails: {
      heading: "Newly Ordered",
      items: [
        { label: "Headset Spacers", value: "Alloy, for front-end stack height" },
        { label: "Seat Tube Collar", value: "Clamps the Redshift Sports seatpost in the frame" },
      ],
    },
    body: [
      "Turning wrenches always turns up a few more things you didn't know you needed. Getting the frame onto the stand and the cockpit roughed in surfaced two small gaps: an alloy headset spacer set, to get the front-end stack height right, and a seat tube collar, to actually clamp the new Redshift seatpost in place.",
      "Neither one made the shopping list from last week's inventory — they're the kind of small hardware that only shows up once you're physically working through fit, not sourcing something ahead of time from spec sheets.",
      "Both are ordered and on the way.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "rear-derailleur-ordered",
    date: "2026-09-21",
    displayDate: "September 21, 2026",
    title: "Rear Derailleur: Ordered",
    summary:
      "A Shimano 105 RD-R7000 GS medium-cage rear derailleur is ordered for $38.62 — under the estimate, and one of the two remaining derailleurs now checked off.",
    status: "Rear derailleur ordered",
    technicalDetails: {
      heading: "Rear Derailleur",
      items: [
        { label: "Model", value: "Shimano 105 RD-R7000, 11-speed, GS medium cage" },
        { label: "Price", value: "$38.62" },
      ],
    },
    body: [
      "The rear derailleur targeted since inventory day is now ordered: a Shimano 105 RD-R7000, 11-speed, GS medium cage — exactly the part identified as the plan, not a substitute.",
      "It came in at $38.62, comfortably under the $45–70 estimate from the shopping list. Good news for the budget doesn't happen often on this build; it's worth noting when it does.",
      "That leaves the front derailleur as the only derailleur still to source — everything else on the drivetrain side of the shopping list is either installed, in hand, or on the way.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "order-confirmations-catch-up-the-numbers",
    date: "2026-09-22",
    displayDate: "September 22, 2026",
    title: "The Paper Trail Catches Up",
    summary:
      "A batch of order confirmations filled in exact prices and dates across the last week of purchases — and revealed the brake cables were already covered.",
    status: "Costs reconciled",
    costTable: {
      heading: "This Week's Confirmed Purchases",
      note: "Order totals as confirmed by receipt — supersedes any earlier estimates for these items.",
      rows: [
        { part: "Shimano 105 RD-R7000 rear derailleur", cost: "$38.62" },
        { part: "Shimano 105 CN-HG601-11 chain", cost: "$26.48" },
        { part: "Shimano 105 BR-R7000/R7010 brake calipers (front & rear)", cost: "$62.12" },
        { part: "Boao brake/shift cable & housing kit", cost: "$10.76" },
        { part: "ALIEN PROS handlebar tape", cost: "$14.40" },
        { part: "Saipe headset spacers", cost: "$9.71" },
        { part: "PLATT seatpost collar", cost: "$9.71" },
        { part: "Peaty's assembly grease", cost: "$14.03" },
      ],
      totalLabel: "Total, this batch",
      totalValue: "$185.83",
    },
    body: [
      "Assembling a bike from a dozen different online orders means the receipts always lag behind the actual parts. This is the batch of order confirmations catching the numbers up.",
      "The rear derailleur, chain, and brake calipers all now have exact order dates and prices attached instead of estimates: the rear derailleur at $38.62, the chain at $26.48, and a full front-and-rear brake caliper set at $62.12 — all inside or under the estimates from inventory day.",
      "The real find: the cable-and-housing order placed back on September 18 turned out to be a universal kit that covers both shift cables and brake cables — which means brake cables, sitting on the \"needed\" list until now, are actually already in hand.",
      "Also newly ordered: a set of headset spacers and a seatpost collar, both surfaced during assembly, plus a tube of assembly grease — because putting a drivetrain together dry is a bad idea no matter how many sponsors are involved.",
      "One correction, too: the cycling shoes tracked earlier as Pearl iZumi were actually a pair of Quest Road shoes, $67.19 — the product name got crossed up in an earlier update. Fixed now.",
      "None of this changes what's actually left to do — front derailleur, tires — but the shopping list is shorter, and the numbers are finally real.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "aerobars-and-brifters-installed",
    date: "2026-09-22",
    displayDate: "September 21, 2026",
    title: "Aerobars and Brifters: On the Bike",
    summary:
      "The Redshift Sports aerobars and Shimano 105 brifters are installed — cable housing and the crankset are next, once the remaining parts arrive.",
    status: "Aerobars & brifters installed",
    photos: [
      {
        src: "/journal/building-the-bike/aerobars-brifters-installed.jpeg",
        alt: "The Stradalli Sorrento frame on the Feedback Sports repair stand with Redshift Sports clip-on aerobars mounted on the base bar and Shimano 105 brifters installed on the drop bars.",
        caption: "Aerobars and brifters on the bike — last night's work.",
        width: 2856,
        height: 2142,
      },
    ],
    technicalDetails: {
      heading: "Installed Last Night",
      items: [
        { label: "Aerobars", value: "Redshift Sports Quick-Release Clip-on Aerobars" },
        { label: "Brifters", value: "Shimano 105 ST-R7000, mechanical 2×11" },
      ],
    },
    body: [
      "Last night, two more parts came off the \"in hand, not yet installed\" list: the Redshift Sports quick-release clip-on aerobars and the Shimano 105 brifters.",
      "The aerobars clip onto the base bar, and the brifters take their place on the drops — control and position, both now actually on the bike instead of sitting in a box on the workbench.",
      "The shift and brake cable housing is next, but that can wait — there's no point routing cables to derailleurs and brakes that haven't arrived yet.",
      "The crankset is staying off for now, too. It's ready to go, but the assembly grease hasn't arrived — and putting a bottom-bracket-adjacent component together dry isn't worth the shortcut.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "crankset-pedals-saddle-installed",
    date: "2026-09-23",
    displayDate: "September 22, 2026",
    title: "Crankset, Pedals, and Saddle: On the Bike",
    summary:
      "Three more parts installed — the Praxis crankset, RockBros pedals, and ISM saddle — plus a reordered seatpost collar and a set of training tires.",
    status: "Crankset, pedals & saddle installed",
    photos: [
      {
        src: "/journal/building-the-bike/crankset-pedals-saddle-installed.jpeg",
        alt: "The Stradalli Sorrento frame on the Feedback Sports repair stand with the Praxis crankset, RockBros pedals, and ISM saddle all installed, aerobars and brifters visible on the cockpit.",
        caption: "Crankset, pedals, and saddle — all on the bike now.",
        width: 2016,
        height: 1512,
      },
    ],
    technicalDetails: {
      heading: "Today's Updates",
      items: [
        { label: "Crankset", value: "Praxis Zayante Carbon, 170mm, 50/34 — installed" },
        { label: "Pedals", value: "RockBros clipless — installed" },
        { label: "Saddle", value: "ISM PR 3.0 — installed" },
        { label: "Seatpost Collar", value: "Wrong size — reordered" },
        { label: "Training Tires", value: "Vittoria Zaffiro EVO, 700×25C — $82.71, ordered" },
      ],
    },
    body: [
      "Three more parts came off the list today: the Praxis crankset, the RockBros pedals, and the ISM saddle are all installed. The bike is starting to look less like a frame with parts clipped onto it and more like an actual bicycle.",
      "The crankset had been sitting ready since it went on hold for assembly grease — the grease is in hand now, so that's no longer holding anything up.",
      "Not everything went smoothly: the seatpost collar ordered a couple of days ago turned out to be the wrong size. It's been reordered, so that one's still on hold — a small, unglamorous setback, but a setback all the same.",
      "Also new: a pair of Vittoria Zaffiro EVO tires, 700×25C, ordered specifically for training rides — not the final race tires, which are still on the shopping list, and not in hand yet either, but on the way.",
      "What's left: cable housing (waiting on the brake calipers and derailleurs), the reordered seatpost collar, the front derailleur, and race tires. The list keeps getting shorter.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "headset-spacers-and-cable-routing",
    date: "2026-09-24",
    displayDate: "September 23, 2026",
    title: "Headset Spacers In, Cable Routing Underway",
    summary:
      "The headset spacers and top cap are installed, and shift/brake cable routing has started — a head start for when the derailleurs and brake calipers actually arrive.",
    status: "Headset installed; cable routing started",
    photos: [
      {
        src: "/journal/building-the-bike/headset-spacers-top-cap-installed.jpeg",
        alt: "Close-up of the Stradalli Sorrento's head tube showing the installed headset spacer stack and a red anodized top cap below the stem.",
        caption: "Headset spacers and top cap, installed.",
        width: 2142,
        height: 2856,
      },
      {
        src: "/journal/building-the-bike/cable-routing-begins.jpeg",
        alt: "The Stradalli Sorrento on the Feedback Sports repair stand with shift and brake cable housing routed along the frame, not yet connected to derailleurs or brakes.",
        caption: "Cable housing routed along the frame — a head start ahead of the derailleurs and brakes.",
        width: 2856,
        height: 2142,
      },
    ],
    technicalDetails: {
      heading: "Last Night's Work",
      items: [
        { label: "Headset Spacers", value: "Installed" },
        { label: "Headset Top Cap", value: "Installed" },
        { label: "Shift/Brake Cable Housing", value: "Routing started" },
      ],
    },
    body: [
      "Last night's session: the headset spacers and top cap are installed, and cable routing for the shifters and brakes is underway.",
      "The derailleurs and rim brake calipers still haven't arrived, so there's nothing to actually connect the cables to yet — but there's no reason to wait on routing the housing itself. Getting it run now means less work later, once those parts finally show up.",
      "Small, unglamorous progress, but progress: one more section of the bike that doesn't have to be dealt with cold when the remaining parts land.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "the-finish-line-is-in-sight",
    date: "2026-09-25",
    displayDate: "September 25, 2026",
    title: "The Finish Line Is in Sight",
    summary:
      "The chain has arrived — the last big part in transit. If everything lands on schedule, the build wraps next weekend and training on the Stradalli begins October 5.",
    status: "Chain arrived; build nearing completion",
    technicalDetails: {
      heading: "Target Dates",
      items: [
        { label: "Chain Arrived", value: "September 25, 2026" },
        { label: "Target Build Completion", value: "Weekend of October 3–4, 2026 (if parts arrive on schedule)" },
        { label: "Target First Training Ride", value: "Monday, October 5, 2026" },
      ],
    },
    body: [
      "A small package showed up today, but it represents a pretty big milestone in this build: the drivetrain chain is here.",
      "At this point, the Stradalli is getting very close to becoming a complete bicycle again. The remaining components are inbound, and if everything arrives on schedule, I'm hoping to have the final build completed by next weekend.",
      "It's been a process. What started as an older carbon Stradalli Sorrento frame has slowly turned into a bike again — one component, one cable, and occasionally one incorrectly sized part at a time. I've learned considerably more about bicycle assembly along the way than I expected when I started.",
      "Once the remaining parts arrive, I'll finish the drivetrain, brakes, cabling, and final setup. Then comes the part I've been waiting for: the first test ride.",
      "That ride won't be about speed. It'll be about making sure everything works the way it should — shifting through the full drivetrain, checking brake performance, listening for drivetrain noise, dialing in the cockpit and saddle position, and identifying anything that needs adjustment before I start putting serious miles on it.",
      "If everything goes according to plan, I should begin actually training on the Stradalli by Monday, October 5.",
      "And that's when this project changes.",
      "Until now, I've been building the bike.",
      "Starting in October, I'll be building the engine.",
      "That gives me roughly seven months of consistent training on this bike before the starting line at IRONMAN 70.3 Chattanooga next May. Seven months to get comfortable in the aero position. Seven months to build power and endurance. Seven months to learn exactly how this bike handles, shifts, climbs, descends, and feels when my legs are already tired.",
      "By race day, I don't want the Stradalli to feel like a bike I rebuilt.",
      "I want it to feel like my bike.",
      "The pile of parts is almost gone.",
      "The training is about to begin.",
      "Movement Creates Momentum.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "it-finally-looks-like-a-bike",
    date: "2026-09-27",
    displayDate: "September 27, 2026",
    title: "The Stradalli Build: It Finally Looks Like a Bike",
    summary:
      "The rear derailleur and both brake calipers are mounted, the cockpit is wrapped and aero, and the Stradalli is unmistakably a race bike now — only a handful of jobs remain.",
    status: "Drivetrain hardware and cockpit installed",
    photos: [
      {
        src: "/journal/building-the-bike/looks-like-a-bike-full.jpeg",
        alt: "The Stradalli Sorrento on the Feedback Sports repair stand with wrapped drop bars, aerobars, and a mostly complete cockpit and drivetrain.",
        caption: "It's unmistakably a race bike now.",
        width: 2016,
        height: 1512,
      },
      {
        src: "/journal/building-the-bike/rear-brake-caliper-installed.jpeg",
        alt: "A Shimano dual-pivot rear brake caliper mounted at the Stradalli's seatstay bridge, with the rear wheel and cassette in place.",
        caption: "The rear brake caliper, installed.",
        width: 2142,
        height: 2856,
      },
      {
        src: "/journal/building-the-bike/rear-derailleur-cassette-installed.jpeg",
        alt: "A Shimano 105 rear derailleur mounted on the Stradalli's derailleur hanger, with the chain and cassette visible.",
        caption: "The Shimano 105 rear derailleur, mounted.",
        width: 2142,
        height: 2856,
      },
      {
        src: "/journal/building-the-bike/cockpit-aerobars-bar-tape.jpeg",
        alt: "The Stradalli's cockpit with wrapped drop-bar tape, Shimano brifters, and Redshift Sports aerobars with armrests installed.",
        caption: "The cockpit, essentially together — bar tape, brifters, aerobars, and armrests.",
        width: 1512,
        height: 2016,
      },
      {
        src: "/journal/building-the-bike/front-brake-caliper-installed.jpeg",
        alt: "A Shimano dual-pivot front brake caliper mounted at the Stradalli's fork crown.",
        caption: "The front brake caliper, installed.",
        width: 1512,
        height: 2016,
      },
    ],
    technicalDetails: {
      heading: "Installed This Weekend",
      items: [
        { label: "Rear Derailleur", value: "Shimano 105 RD-R7000-GS — mounted" },
        { label: "Brake Calipers", value: "Shimano 105 BR-R7000/R7010, front & rear — installed" },
        { label: "Shift/Brake Cables", value: "Routed to the rear derailleur and both calipers" },
        { label: "Cockpit", value: "Bar tape wrapped, brifters mounted, Redshift aerobars & armrests installed" },
      ],
    },
    body: [
      "There's a point in every project where a pile of parts finally stops looking like a pile of parts. I hit that point this weekend.",
      "The Stradalli Sorrento is now unmistakably a race bike, and the list of things left to do is getting very short.",
      "The biggest progress came from getting the controls and drivetrain hardware onto the frame. The Shimano 105 rear derailleur is now mounted and the shift cable and housing have been routed. Both rim-brake calipers are installed, with the brake cables run from the shifters. The rear wheel and cassette are in place, joining the Praxis crankset and pedals that were installed earlier.",
      "Up front, the cockpit is essentially together. The drop bars are wrapped, the Shimano controls are mounted, and the Redshift aero bars and armrests are installed. Seeing the aero setup sitting over the Stradalli frame really changed the appearance of the bike. This isn't a collection of components spread across my garage anymore. It looks like the machine I'll be riding into Chattanooga.",
      "That doesn't mean the build went quietly.",
      "I've learned more than I ever intended to know about brake mounting hardware, cable routing, derailleur hangers, and Presta valves. There have been plenty of moments where something that should have taken five minutes turned into another lesson in bicycle engineering. But that's also been one of the best parts of building the bike myself. By the time I start training on it, I'll know exactly how nearly every component went together and how it works.",
      "At this point, only a handful of major jobs remain. The new Shimano 105 clamp-on front derailleur still needs to be installed and adjusted. The tires and tubes need to go onto the wheels. I need to install the final seatpost collar, and then I'll size, route, and connect the chain.",
      "After that, assembly gives way to tuning. I'll set the derailleur limits and indexing, adjust the B-gap and cable tension, center the brakes, set the brake pads, clean up the cable routing, and go back over the entire bike checking fasteners and torque.",
      "Then comes the moment I've been working toward: taking it off the stand.",
      "The first ride won't be anything heroic. It'll be a short shakedown to make sure the drivetrain shifts properly, the brakes behave, the cockpit stays put, and nothing decides to liberate itself from the bicycle at speed. From there I'll make whatever final adjustments are necessary before putting the Stradalli into regular training.",
      "The goal remains to have it ready to train on by October 5. That gives me roughly seven months to learn this bike before I put it on the course at IRONMAN 70.3 Chattanooga next May.",
      "I started this project with a used 2012 carbon frame and a plan.",
      "Now there's a nearly complete triathlon bike sitting in my garage.",
      "A few more parts. A few more adjustments. Then we ride.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "tires-and-tubes-installed",
    date: "2026-09-30",
    displayDate: "September 30, 2026",
    title: "Tires and Tubes Are On",
    summary:
      "The Vittoria training tires and tubes are mounted. All that's left is the front derailleur — once it arrives, it's the chain, final adjustments, and a first test ride.",
    status: "Tires and tubes installed",
    photos: [
      {
        src: "/journal/building-the-bike/tires-and-tubes-installed.jpeg",
        alt: "The Stradalli Sorrento on the Feedback Sports repair stand with training tires and tubes mounted on both wheels, nearly fully assembled.",
        caption: "Tires and tubes on — the bike is nearly ready to ride.",
        width: 2856,
        height: 2142,
      },
    ],
    technicalDetails: {
      heading: "Status",
      items: [
        { label: "Tires & Tubes", value: "Installed" },
        { label: "Still Waiting On", value: "Front derailleur (awaiting delivery)" },
        { label: "Then", value: "Install front derailleur & chain, adjust, test ride" },
      ],
    },
    body: [
      "Tires and tubes are on. All I'm waiting on now is for the front derailleur to come in.",
      "Once it does, I'll install it and the chain, make some adjustments, and take it out for a test ride. From there, make some adjustments and dial everything in so it's ready for training next week.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "another-setback",
    date: "2026-10-05",
    displayDate: "October 5, 2026",
    title: "Another Setback",
    summary:
      "The front derailleur didn't make it through the mail this past weekend, so final assembly is still on hold — it's expected to arrive today.",
    status: "Front derailleur delayed again",
    technicalDetails: {
      heading: "Status",
      items: [
        { label: "Front Derailleur", value: "Delayed — delivery expected today" },
        { label: "If It Arrives", value: "Install today, target a training ride Wednesday" },
      ],
    },
    body: [
      "Well, the final bike part didn't make it through the mail this past weekend, so the final build is still on hold.",
      "I'm expecting the front derailleur to be delivered today. If it shows up, I'll get it installed and try to get the Stradalli road-worthy in time for a training ride on Wednesday.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "drivetrain-installed",
    date: "2026-10-09",
    displayDate: "October 9, 2026",
    title: "Drivetrain Installed — Almost Ready to Ride",
    summary:
      "The derailleurs and chain are finally installed on the Stradalli. There's still tuning, cable finishing, and a full once-over left, but the bike has crossed the line from a pile of parts into a bike that needs finishing.",
    status: "Derailleurs and chain installed",
    photos: [
      {
        src: "/journal/building-the-bike/drivetrain-installed-full-bike.jpeg",
        alt: "The Stradalli Sorrento on the Feedback Sports repair stand in the garage, fully assembled with wrapped cockpit, aerobars, and complete drivetrain.",
        caption: "The whole bike, up on the stand tonight — drivetrain complete, cockpit wrapped.",
        width: 1512,
        height: 2016,
      },
      {
        src: "/journal/building-the-bike/drivetrain-installed-crankset-chain.jpeg",
        alt: "Close-up of the Stradalli's installed crankset, cassette, and chain, with the Vittoria Zaffiro EVO tire visible on the front wheel.",
        caption: "The chain, finally on — crankset, cassette, and derailleurs all connected.",
        width: 2016,
        height: 1512,
      },
    ],
    technicalDetails: {
      heading: "Status",
      items: [
        { label: "Front Derailleur", value: "Installed" },
        { label: "Rear Derailleur", value: "Already installed; now connected to a complete drivetrain" },
        { label: "Chain", value: "Installed" },
        {
          label: "Still To Do",
          value: "Derailleur tuning, cable finishing, drivetrain adjustments, brake checks, torque checks, full once-over",
        },
      ],
    },
    body: [
      "Big step tonight: the derailleurs and chain are finally installed on the Stradalli.",
      "There's still a fair amount of work left before I trust it on the road — derailleur tuning, cable finishing, drivetrain adjustments, brake checks, torque checks, and a full once-over — but the bike has crossed an important line.",
      "It's no longer a pile of parts becoming a bike.",
      "It's a bike that needs finishing.",
      "After all the cleaning, troubleshooting, replacement parts, cable routing, drivetrain work, and more time in the garage than I'd probably care to admit, all that's really standing between me and the first training ride is a few more hours of wrenching.",
      "That first ride is going to feel earned.",
      "Movement Creates Momentum.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "bike-complete-first-ride",
    date: "2026-10-11",
    displayDate: "October 11, 2026",
    title: "The Bike Is Complete — First Test Ride Done",
    summary:
      "The finishing list from last week is closed out, the Stradalli is a complete bicycle, and it has made its first test ride. Huge thanks to Montgomery Bicycle Club, Redshift Sports, Praxis, ISM Saddles, and Feedback Sports.",
    status: "Build complete — first ride done",
    contributors: ["Betsy & MBC", "Redshift Sports", "Praxis", "ISM Saddles", "Feedback Sports"],
    video: {
      src: "/journal/building-the-bike/bike-complete-first-ride.mp4",
      poster: "/journal/building-the-bike/bike-complete-first-ride-poster.jpg",
      width: 506,
      height: 900,
      caption: "A quick word from the garage — the build's done, the first ride happened, and the thank-you's are overdue.",
    },
    photos: [
      {
        src: "/journal/building-the-bike/bike-complete-full-side.jpeg",
        alt: "The fully assembled Stradalli Sorrento leaning against a wooden fence outdoors, with aerobars, wrapped drop bars, and a complete drivetrain.",
        caption: "Complete, outdoors, and no longer on the stand. This is the bike going to Chattanooga.",
        width: 2856,
        height: 2142,
      },
      {
        src: "/journal/building-the-bike/bike-complete-cockpit-brifters.jpeg",
        alt: "A head-on view of the Stradalli's cockpit showing the Shimano 105 brifters, wrapped drop bars, and Redshift Sports aerobars.",
        caption: "The cockpit, head-on — Shimano 105 brifters, wrapped bars, Redshift aerobars.",
        width: 2856,
        height: 2142,
      },
      {
        src: "/journal/building-the-bike/bike-complete-drivetrain-detail.jpeg",
        alt: "Close-up of the Stradalli's installed Praxis crankset, chain, cassette, and front derailleur.",
        caption: "The Praxis crankset and the rest of the drivetrain, fully connected and turning.",
        width: 2856,
        height: 2142,
      },
      {
        src: "/journal/building-the-bike/bike-complete-saddle-seatpost.jpeg",
        alt: "Close-up of the ISM PR 3.0 saddle mounted on the Redshift Sports Dual Position seatpost.",
        caption: "The ISM saddle on the Redshift seatpost — two sponsor contributions in one shot.",
        width: 2142,
        height: 2856,
      },
    ],
    technicalDetails: {
      heading: "Status",
      items: [
        { label: "Final Assembly", value: "Complete" },
        { label: "First Test Ride", value: "Complete — October 11, 2026" },
      ],
    },
    body: [
      "The list from last week's update — derailleur tuning, cable finishing, drivetrain adjustments, brake checks, torque checks, a full once-over — is done.",
      "The Stradalli is a complete bicycle. And it's no longer a claim made from a garage: it's gone out, shifted through its gears, stopped on both brakes, and come back in one piece. The first test ride is done.",
      "It wasn't about speed, and it wasn't supposed to be. It was about finding out whether months of sourcing, inventory, troubleshooting, and wrenching actually add up to a bike that works the way a bike is supposed to work. It does.",
      "A project like this doesn't finish on its own, and this one very much didn't. Huge thank you's are due.",
      "To Montgomery Bicycle Club — and especially Betsy — for identifying the donated frame in the first place, cataloguing what was available, and connecting this build with the people and parts that got it here. None of the rest of this happens without that first lead.",
      "To Redshift Sports, for the aero bars, the seatpost, and the seatpost shim that shaped the entire cockpit and riding position.",
      "To Praxis, for the crankset and bottom bracket that turned an open compatibility question into one of the strongest confirmed pieces of this build.",
      "To ISM Saddles, for the saddle this bike is actually ridden on — and the shirt that came with it.",
      "To Feedback Sports, for the repair stand that held this frame steady through every stage of assembly between a bare carbon frame and tonight.",
      "What started as a donated 2012 Stradalli frame and a long list of open questions is now a finished race bike that's been ridden. From here, the work changes.",
      "Building the bike is done. Building the engine starts now.",
      "Movement Creates Momentum.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "first-training-ride-stradalli",
    date: "2026-10-13",
    displayDate: "October 13, 2026",
    title: "First Training Ride on the Stradalli: This Is Why We Do Test Runs",
    summary:
      "The Stradalli's first real training ride is in the books — a striking contrast from the old aluminum Trek, and a clear punch list (shifting, brakes, saddle fit) to dial in before race day.",
    status: "First training ride done — fine-tuning shifting, brakes, and saddle fit",
    technicalDetails: {
      heading: "Ride Stats",
      note: "From Strava — Morning Ride, Madison County, Alabama.",
      items: [
        { label: "Distance", value: "8.24 mi" },
        { label: "Moving Time", value: "38:00" },
        { label: "Elevation Gain", value: "97 ft" },
        { label: "Avg Speed", value: "13.0 mph" },
        { label: "Max Speed", value: "22.4 mph" },
        { label: "Avg Power (Strava estimate)", value: "93 W" },
        { label: "Conditions", value: "Clear, 76°F (feels like 82°F)" },
      ],
    },
    body: [
      "The first training ride on the Stradalli is officially in the books.",
      "After weeks of gathering components, working through mechanical challenges, turning wrenches, and watching this bike slowly come together in the garage, I finally got to take it out on the road.",
      "And I have to say: what a difference.",
      "Coming from my aluminum-frame Trek, riding the carbon-frame Stradalli was an entirely different experience.",
      "The first thing that struck me was the amount of feedback coming through the bike. I could feel everything — every little divot in the pavement, every bump, every bend and turn. There was a level of connection between the bike, the road, and me that I hadn't experienced before.",
      "It was almost like the road was communicating directly through the frame. And I loved it.",
      "The second thing I noticed? This thing is fast.",
      "The Stradalli felt noticeably quicker and more responsive than the Trek. There was less of that resistance I'd grown accustomed to, and the entire riding experience felt smoother and more efficient. The bike seemed eager to move, responding to every input with an immediacy that caught me off guard.",
      "For the first time, I got a real glimpse of what this build is capable of.",
      "Of course, there's a reason we don't take a freshly assembled bike straight to the starting line of an IRONMAN. And this first ride made that abundantly clear.",
      "As incredible as the Stradalli felt, there are still some mechanical issues to work through before I'd consider it race-ready.",
      "The shifting needs attention. Gear transitions are still a little clunky, particularly when moving between the smaller and larger chainrings up front. There's also some fine-tuning needed on the rear derailleur to get the cable tension and indexing dialed in.",
      "The brakes are another area that needs adjustment. The levers feel a bit stiff, and I want to get the braking response to a point where it's comfortable, predictable, and confidence-inspiring.",
      "Then there's the saddle. Height, fore-aft positioning, and overall fit still need some attention. A position that feels fine in the garage doesn't necessarily translate to comfort and efficiency out on the road, especially when you're preparing to ride 56 miles before running a half-marathon.",
      "None of these are insurmountable problems. They're exactly the kinds of things a shakedown ride is supposed to reveal.",
      "That's the whole point of testing: find the problems now, not on race day.",
      "I have to admit, there's something deeply meaningful about finally riding this machine.",
      "This Stradalli isn't just a collection of carbon fiber, cables, gears, and components. It's the result of people and organizations believing in something bigger than a single race.",
      "Every component that went into this build represents generosity, encouragement, and somebody deciding that this mission was worth supporting. And now, after all the work to get here, those contributions are finally moving down the road together.",
      "There's still plenty to do. More adjustments, more testing, more miles, and undoubtedly a few more evenings spent in the garage figuring things out. But today was a milestone.",
      "For the first time, the Stradalli wasn't just a project I was building. It was a bike I was riding.",
      "And every mile brings us closer to Chattanooga on May 16, 2027, where I'll take on IRONMAN 70.3 in support of Mighty Oaks Warrior Programs and Veterans & Athletes United.",
      "The mission has always been about more than finishing a race. It's about showing what can happen when people come together, invest in one another, and refuse to stand still.",
      "This first ride was a reminder of just how far we've already come — and how much possibility lies ahead.",
      "We've still got some wrenching to do. But we're rolling.",
      "Movement Creates Momentum.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "first-fine-tuning-session",
    date: "2026-10-14",
    displayDate: "October 14, 2026",
    title: "Fine-Tuning, Round One: Shifting, Cockpit, and Aerobars",
    summary:
      "First pass at the post-ride punch list — front shift cable tension adjusted, cockpit torqued down, aerobars locked in place. Shifting isn't perfect yet, but it's progress.",
    status: "Fine-tuning in progress — shifting improved; saddle position next",
    technicalDetails: {
      heading: "Adjustments",
      items: [
        { label: "Front Shift Cable", value: "Tension adjusted — improved, not perfect yet" },
        { label: "Cockpit / Handlebar", value: "Torqued down — bar no longer twists under pressure" },
        { label: "Aerobars", value: "Position locked down" },
        { label: "Up Next", value: "More shift tuning, saddle position, clipless practice" },
      ],
    },
    body: [
      "Yesterday's first training ride handed me a punch list. Today I started working through it.",
      "First up was the front shifting. I adjusted the front shift cable tension to clean up the transitions between the chainrings. It isn't perfect yet — but it's better than it was, and that's progress.",
      "Next was the cockpit. I torqued the handlebar mounting down so the bar no longer twists when I put pressure on it. That's not a small thing. When you're leaning on the bars, especially in the aero position, you need to trust that the front end isn't going to move under you.",
      "And speaking of the aero position: the aerobars are now locked down in place. No more drifting, no more second-guessing where they'll be when I reach for them.",
      "None of this is glamorous work. It's small adjustments, a few turns of a wrench, and then getting back on the bike to see whether it made a difference. But that's how a bike goes from assembled to dialed in.",
      "There's still more to do. The shifting needs more fine-tuning. The saddle position is next on the list. And I'm continuing to practice with the clipless pedals — getting in and out has to become second nature long before race day.",
      "One adjustment at a time. One ride at a time.",
      "Movement Creates Momentum.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
  },
  {
    id: "dialed-in",
    date: "2026-12-03",
    displayDate: "December 3, 2026",
    title: "Dialed In: The Stradalli Is Running at Its Best",
    summary:
      "Several weeks and several hours of riding later, the fine-tuning is paying off — shifting, braking, and front-end alignment are all where they should be. Now the work moves to the rider: the aero position and positioning mechanics.",
    status: "Mechanical fine-tuning complete — practicing the aero position",
    technicalDetails: {
      heading: "Where Things Stand",
      items: [
        { label: "Shifting", value: "Dialed in" },
        { label: "Braking", value: "Dialed in" },
        { label: "Front Alignment", value: "Dialed in" },
        { label: "Aero Position", value: "Practicing" },
        { label: "Up Next", value: "Positioning mechanics, more miles in aero" },
      ],
    },
    body: [
      "When the Stradalli went out on its first training ride, it came back with a punch list: clunky shifting, stiff brakes, and a fit that still needed work.",
      "I've spent the past several weeks working through that list, one adjustment and one ride at a time. Several hours in the saddle, a few more evenings in the garage, and a lot of riding just to feel whether the last change made a difference.",
      "It's paid off. For the first time, the bike feels like it's operating at its best. The gear shifts are clean. The brakes are where I want them. The front end is aligned and tracking true. The bike just does what I ask it to do.",
      "That changes what the work is about. With the bike sorted, the focus moves to the rider.",
      "I've started practicing the aero position and working out the positioning mechanics: how I settle onto the aerobars, how I hold that position, and how I move between the aerobars and the base bar. It's a different way to ride, and it has to become second nature long before I'm 40 miles into the bike leg in Chattanooga.",
      "The bike is ready. Now I need to get ready for the bike.",
      "Movement Creates Momentum.",
    ],
    relatedLinks: [{ label: "See the component board", href: `${TRI_BIKE_BUILD_PATH}#component-status` }],
    featured: true,
  },
];

export function getLatestBikeBuildEntry(): BikeBuildTimelineEntry {
  return BIKE_BUILD_TIMELINE[BIKE_BUILD_TIMELINE.length - 1];
}

/** ISO date of the newest timeline entry — drives the hero's "Last updated" badge and the page's dateModified metadata. */
export function getBikeBuildLastUpdated(): string {
  return getLatestBikeBuildEntry().date;
}

export interface BikeBuildGalleryPhoto extends BikeBuildPhoto {
  entryId: string;
  entryTitle: string;
  date: string;
}

/**
 * Every photo across BIKE_BUILD_TIMELINE, oldest first — powers the
 * auto-scrolling gallery on /journal/building-the-bike. Purely derived from
 * the timeline above; add a photo to any entry and it appears here
 * automatically, in chronological order, with no separate list to maintain.
 */
export function getAllBikeBuildPhotos(): BikeBuildGalleryPhoto[] {
  const photos: BikeBuildGalleryPhoto[] = [];
  for (const entry of BIKE_BUILD_TIMELINE) {
    if (!entry.photos) continue;
    for (const photo of entry.photos) {
      photos.push({ ...photo, entryId: entry.id, entryTitle: entry.title, date: entry.date });
    }
  }
  return photos;
}

export interface BikeBuildTimelineNode {
  date: string;
  displayDate: string;
  /** One or more full timeline entries that share this date, oldest-listed first — the node's expanded view renders each in full (body, technical details, photos, etc.), same content the old flat list used to render. */
  entries: BikeBuildTimelineEntry[];
  /** Every photo from any entry dated this day, flattened for the node's photo-count badge — empty when nothing was photographed that day. */
  photos: BikeBuildGalleryPhoto[];
}

/**
 * BIKE_BUILD_TIMELINE, regrouped by calendar date — one node per day
 * something happened, oldest first. Powers the interactive timeline on
 * /journal/building-the-bike: hovering a node previews that day's update(s),
 * clicking expands the node into the full entry (or entries) for that date —
 * this *is* the timeline now, not a separate photo-only supplement. Purely
 * derived; add/edit an entry above and this regroups automatically.
 */
export function getBikeBuildTimelineNodes(): BikeBuildTimelineNode[] {
  const byDate = new Map<string, BikeBuildTimelineNode>();

  for (const entry of BIKE_BUILD_TIMELINE) {
    const entryPhotos: BikeBuildGalleryPhoto[] = (entry.photos ?? []).map((photo) => ({
      ...photo,
      entryId: entry.id,
      entryTitle: entry.title,
      date: entry.date,
    }));

    const existing = byDate.get(entry.date);
    if (existing) {
      existing.entries.push(entry);
      existing.photos.push(...entryPhotos);
    } else {
      byDate.set(entry.date, {
        date: entry.date,
        displayDate: entry.displayDate,
        entries: [entry],
        photos: entryPhotos,
      });
    }
  }

  return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * The gallery's closing before/after pair — hand-picked, not derived, so an
 * incidental close-up (a brake caliper, a spacer stack) never accidentally
 * becomes the "after" shot just because it's the most recent photo. Update
 * `after` by hand whenever a better full-bike photo exists; `before` should
 * only ever change if an earlier frame photo is found.
 */
export const BIKE_BUILD_BEFORE_AFTER: { before: BikeBuildPhoto; after: BikeBuildPhoto } = {
  before: {
    src: "/journal/building-the-bike/frame-hero.jpg",
    alt: "The donated 2012 Stradalli Sorrento carbon frame and fork standing upright in a garage.",
    caption: "August 25, 2026 — a bare donated frame. Not yet a bicycle.",
    width: 2400,
    height: 1800,
  },
  after: {
    src: "/journal/building-the-bike/bike-complete-full-side.jpeg",
    alt: "The fully assembled Stradalli Sorrento leaning against a wooden fence outdoors, with aerobars, wrapped drop bars, and a complete drivetrain.",
    caption: "October 11, 2026 — the same frame, now a finished bike with a first test ride behind it.",
    width: 2856,
    height: 2142,
  },
};

const STATUS_WORD: Record<string, string> = {
  confirmed: "Confirmed",
  complete: "Complete",
  available: "Acquired",
  offered: "Offered",
  under_review: "Under Review",
  needed: "Needed",
  pending: "Pending",
};

/** Which BIKE_BUILD_COMPONENT_STATUS row backs each teaser highlight, and the label shown for it. */
const TEASER_HIGHLIGHTS: { component: string; label: string }[] = [
  { component: "Frame", label: "Frame" },
  { component: "Fit", label: "Fit" },
  { component: "Assembly", label: "Assembly" },
  { component: "Race Tires", label: "Race Tires" },
];

export interface BikeBuildStatusOverview {
  badge: "BUILD IN PROGRESS" | "BUILD COMPLETE";
  confirmedCount: number;
  totalCount: number;
  highlights: { label: string; statusLabel: string }[];
}

/**
 * Compact teaser-level summary for the Journal index card — a few
 * representative component statuses, not the full board (see
 * ComponentStatusBoard for that). Derived from BIKE_BUILD_COMPONENT_STATUS
 * so it can never drift from the full board's actual data.
 */
export function getBikeBuildStatusOverview(): BikeBuildStatusOverview {
  const confirmedCount = BIKE_BUILD_COMPONENT_STATUS.filter(
    (row) => row.status === "confirmed" || row.status === "complete",
  ).length;

  const highlights = TEASER_HIGHLIGHTS.map(({ component, label }) => {
    const row = BIKE_BUILD_COMPONENT_STATUS.find((r) => r.component === component);
    return { label, statusLabel: row ? (STATUS_WORD[row.status] ?? row.statusLabel) : "TBD" };
  });

  return {
    badge: confirmedCount === BIKE_BUILD_COMPONENT_STATUS.length ? "BUILD COMPLETE" : "BUILD IN PROGRESS",
    confirmedCount,
    totalCount: BIKE_BUILD_COMPONENT_STATUS.length,
    highlights,
  };
}

export interface BikeBuildTeaser {
  title: string;
  displayDate: string;
  summary: string;
  href: string;
}

/** Used by the journal index and The Race page's "Latest Bike-Build Update" teasers. */
export function getBikeBuildTeaser(): BikeBuildTeaser {
  const latest = getLatestBikeBuildEntry();
  return {
    title: latest.title,
    displayDate: latest.displayDate,
    summary: latest.summary,
    href: `${TRI_BIKE_BUILD_PATH}#${latest.id}`,
  };
}

/**
 * Markers for the interactive bike diagram (InteractiveBikeDiagram), which
 * renders public/journal/building-the-bike/bike-diagram.svg (a real bike
 * illustration, not a hand-drawn schematic) and highlights the matching
 * region of that artwork when a marker is hovered, focused, or selected.
 *
 * `x`/`y`/`glowRadius` are hand-placed coordinates in that SVG file's own
 * viewBox ("-0.17 29.46 145.51 91.02") — they describe THIS specific
 * artwork's geometry, not an abstract scale, so they'd need re-placing
 * against any replacement image. The repair stand is deliberately not a
 * marker here — BIKE_BUILD_TIMELINE's own "feedback-sports-mechanic-stand"
 * entry is explicit that it "isn't a component of the bike itself."
 */
export const BIKE_BUILD_DIAGRAM_HOTSPOTS: BikeBuildDiagramHotspot[] = [
  {
    id: "frame",
    label: "Frame",
    x: 68,
    y: 70,
    glowRadius: 24,
    componentNames: ["Frame"],
    contributorName: "Betsy & MBC",
    relatedEntryId: "a-stradalli-frame-appears",
  },
  {
    id: "wheels",
    label: "Wheels & Cassette",
    x: 37,
    y: 88,
    glowRadius: 27,
    componentNames: ["Wheel & Cassette", "Training Tires", "Race Tires", "Tubes"],
    contributorName: "Betsy & MBC",
    relatedEntryId: "taking-inventory",
  },
  {
    id: "crankset",
    label: "Crankset & Pedals",
    x: 93,
    y: 90,
    glowRadius: 11,
    componentNames: ["Crankset", "Bottom Bracket", "Chainrings", "Pedals"],
    contributorName: "Praxis",
    relatedEntryId: "crankset-pedals-saddle-installed",
  },
  {
    id: "drivetrain",
    label: "Derailleurs & Chain",
    x: 51,
    y: 104,
    glowRadius: 10,
    componentNames: ["Front Derailleur", "Rear Derailleur", "Chain"],
    relatedEntryId: "drivetrain-installed",
  },
  {
    id: "brakes",
    label: "Brakes",
    x: 101,
    y: 57,
    glowRadius: 9,
    componentNames: ["Brake Calipers", "Brake Cables"],
    relatedEntryId: "it-finally-looks-like-a-bike",
  },
  {
    id: "cockpit",
    label: "Cockpit",
    x: 91,
    y: 44,
    glowRadius: 9,
    componentNames: ["Handlebars & Stem", "Brifters", "Handlebar Tape", "Shifter Cables & Housing"],
    relatedEntryId: "it-finally-looks-like-a-bike",
  },
  {
    id: "aero",
    label: "Aero Bars & Seatpost",
    x: 51,
    y: 62,
    glowRadius: 8,
    componentNames: ["Aerobars", "Seatpost", "Seatpost Shim", "Seat Tube Collar"],
    contributorName: "Redshift Sports",
    relatedEntryId: "aerobars-and-brifters-installed",
  },
  {
    id: "saddle",
    label: "Saddle",
    x: 41,
    y: 45,
    glowRadius: 10,
    componentNames: ["Saddle"],
    contributorName: "ISM Saddles",
    relatedEntryId: "crankset-pedals-saddle-installed",
  },
];

export interface BikeBuildHotspotDetail {
  hotspot: BikeBuildDiagramHotspot;
  rows: BikeBuildComponentRow[];
  contributor: BikeBuildContributor | null;
  relatedEntry: BikeBuildTimelineEntry | null;
}

/**
 * Resolves a hotspot's componentNames/contributorName/relatedEntryId against
 * the real data (component board, contributors, timeline) so nothing about
 * a part's status, notes, or story is ever duplicated in the hotspot
 * definition above — edit the component board or timeline and every hotspot
 * that references it stays correct automatically.
 */
export function getDiagramHotspotDetail(hotspot: BikeBuildDiagramHotspot): BikeBuildHotspotDetail {
  const rows = hotspot.componentNames
    .map((name) => BIKE_BUILD_COMPONENT_STATUS.find((row) => row.component === name))
    .filter((row): row is BikeBuildComponentRow => Boolean(row));

  const contributor = hotspot.contributorName
    ? (BIKE_BUILD_CONFIRMED_CONTRIBUTORS.find((c) => c.name === hotspot.contributorName) ?? null)
    : null;

  const relatedEntry = BIKE_BUILD_TIMELINE.find((entry) => entry.id === hotspot.relatedEntryId) ?? null;

  return { hotspot, rows, contributor, relatedEntry };
}
