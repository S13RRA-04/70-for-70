import {
  Activity,
  Ambulance,
  Brain,
  Compass,
  Eye,
  Flame,
  HeartHandshake,
  LifeBuoy,
  Lock,
  MessageCircle,
  Radio,
  RefreshCw,
  Scale,
  Shield,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import { INNER_RING_COLORS, OUTER_RING_COLORS } from "@/lib/ring-colors";
import type { AudienceId } from "@/lib/resources/directory";

/** Copy and structure for /mission. Pillar copy is shared with /about and lives in pillar-work.ts. */

interface ServedGroup {
  label: string;
  description: string;
  icon: LucideIcon;
  /** Service-ring color, used only as the identifying icon chip. */
  chip: string;
  /** Icon color on the chip. Light chips need navy to stay readable. */
  iconTone: "light" | "dark";
  /** Preselects this group in the resource directory (/resources?who=). */
  audience: AudienceId;
}

export const WHO_WE_SERVE: readonly ServedGroup[] = [
  {
    label: "Veterans",
    description: "Every branch and every era.",
    icon: Star,
    chip: OUTER_RING_COLORS[4].hex,
    iconTone: "light",
    audience: "veteran",
  },
  {
    label: "Law Enforcement",
    description: "Officers, deputies, and agents.",
    icon: Shield,
    chip: INNER_RING_COLORS[0].hex,
    iconTone: "light",
    audience: "le",
  },
  {
    label: "Fire",
    description: "Career and volunteer firefighters.",
    icon: Flame,
    chip: INNER_RING_COLORS[1].hex,
    iconTone: "light",
    audience: "fire",
  },
  {
    label: "EMS",
    description: "EMTs and paramedics.",
    icon: Ambulance,
    chip: INNER_RING_COLORS[2].hex,
    iconTone: "dark",
    audience: "ems",
  },
  {
    label: "Dispatch",
    description: "The first voice on every call.",
    icon: Radio,
    chip: INNER_RING_COLORS[3].hex,
    iconTone: "dark",
    audience: "dispatch",
  },
  {
    label: "Corrections",
    description: "Officers and probation staff.",
    icon: Lock,
    chip: INNER_RING_COLORS[5].hex,
    iconTone: "dark",
    audience: "corrections",
  },
  {
    label: "Families & Caregivers",
    description: "The people who carry it with them.",
    icon: HeartHandshake,
    chip: "#6D3F82",
    iconTone: "light",
    audience: "family",
  },
];

export const RESOURCE_AREAS = [
  {
    icon: Brain,
    title: "Mental Health",
    description: "Counseling, therapy access, and peer support.",
  },
  {
    icon: Activity,
    title: "Physical Health",
    description: "Adaptive fitness, recovery, and medical support.",
  },
  {
    icon: Users,
    title: "Emotional Wellness",
    description: "Family, relationship, and community connection.",
  },
  {
    icon: Compass,
    title: "Spiritual Health & Purpose",
    description: "Faith-based support and purpose-finding communities.",
  },
  {
    icon: Scale,
    title: "Career, Financial & Legal",
    description: "Career transition, financial, and legal assistance.",
  },
] as const;

export const THE_REALITY = [
  {
    title: "Service Doesn't End at Discharge",
    body: [
      "Veterans, law-enforcement officers, firefighters, EMS personnel, dispatchers, and other frontline professionals routinely serve their communities and country under extraordinary physical and psychological demands. Many place their health and their lives at risk in service to others.",
      "That service doesn't simply end when the deployment, the shift, or the career does. Leaving a role built around mission, unit, and purpose is its own kind of transition — one that can leave people carrying real weight without the structure that once helped them carry it.",
    ],
  },
  {
    title: "The Costs That Don't Show",
    body: [
      "The effects of service aren't always visible. Physical injury, chronic pain, and the strain of years spent operating under pressure can persist long after the uniform comes off. So can the harder-to-see costs — reintegration, identity, and the mental and emotional load of what the job asked of them.",
    ],
  },
] as const;

export const HOW_TO_HELP = [
  {
    icon: Eye,
    title: "Learn the Signs",
    body: "Isolation, sudden changes in mood or habits, giving away possessions, or talking about being a burden are all worth taking seriously — in a veteran, a first responder, or anyone else.",
  },
  {
    icon: MessageCircle,
    title: "Check In, Directly",
    body: "A direct, specific question — not \"how are you,\" but \"how are you really doing since you got back / since that call\" — tells someone their answer actually matters.",
  },
  {
    icon: LifeBuoy,
    title: "Point Toward Real Support",
    body: "You don't have to be the solution. Knowing where to send someone — a resource, a crisis line, a peer support program — is often the most useful thing you can offer.",
  },
  {
    icon: RefreshCw,
    title: "Stay Past the Headline",
    body: "Public attention on veteran and first-responder wellbeing tends to spike around anniversaries and news cycles. The need doesn't. Staying engaged year-round is its own form of advocacy.",
  },
] as const;

export const WHAT_WE_ARE_NOT = [
  {
    title: "Not a Crisis-Response Provider",
    body: "If you're in crisis, visit our Need Help Now page for immediate resources.",
  },
  {
    title: "Not a Medical Provider",
    body: "We do not diagnose, treat, or offer clinical advice.",
  },
  {
    title: "Not a Government Program",
    body: "Not sponsored, endorsed, or operated by any employer or government entity.",
  },
  {
    title: "Not the Operator of Listed Programs",
    body: "We connect people to third-party programs and services — we don't run them.",
  },
  {
    title: "Not a Charity Collecting Donations",
    body: "We're an independent initiative, not a registered nonprofit. Donations go directly to the beneficiary nonprofits.",
  },
] as const;
