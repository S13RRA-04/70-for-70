import { z } from "zod";
import { botCheckFields } from "./bot-check";

export const MEMORIAL_SERVICE_TYPES = ["military", "first_responder"] as const;
export type MemorialServiceType = (typeof MEMORIAL_SERVICE_TYPES)[number];

export const MEMORIAL_SERVICE_LABELS: Record<MemorialServiceType, string> = {
  military: "Military",
  first_responder: "First responder",
};

export const MEMORIAL_BIO_MAX = 1500;

const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));
const optionalYear = z.number().int().min(1900, "Enter a four-digit year").max(2100, "Enter a four-digit year").optional();

export const memorialSchema = z
  .object({
    honoreeName: z.string().trim().min(1, "Their name is required").max(120),
    serviceType: z.enum(MEMORIAL_SERVICE_TYPES, { message: "Choose military or first responder" }),
    serviceDetail: optionalText(160),
    hometown: optionalText(120),
    birthYear: optionalYear,
    deathYear: optionalYear,
    bio: z.string().trim().min(1, "Tell us a little about them").max(MEMORIAL_BIO_MAX),
    rememberedBy: optionalText(120),
    // Private — used only to follow up before publishing.
    submitterName: z.string().trim().min(1, "Your name is required").max(100),
    submitterEmail: z.string().trim().email("Enter a valid email address").max(320),
    consent: z.literal(true, { message: "Please confirm before submitting" }),
  })
  .extend(botCheckFields)
  .superRefine((value, ctx) => {
    const thisYear = new Date().getUTCFullYear();
    if (value.deathYear !== undefined && value.deathYear > thisYear) {
      ctx.addIssue({ code: "custom", path: ["deathYear"], message: "That year hasn't happened yet" });
    }
    if (value.birthYear !== undefined && value.deathYear !== undefined && value.birthYear > value.deathYear) {
      ctx.addIssue({ code: "custom", path: ["deathYear"], message: "Check the years — this is before the birth year" });
    }
  });

export type MemorialInput = z.infer<typeof memorialSchema>;
