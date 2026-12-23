import { NextResponse } from "next/server";
import { handlePublicForm, insertionFailed, skipWhenSupabaseUnconfigured } from "@/lib/public-write";
import { createAdminClient } from "@/lib/supabase/admin";
import { memorialSchema } from "@/lib/validation/memorial";

export async function POST(request: Request) {
  return handlePublicForm(
    request,
    {
      rateLimitKey: "memorial",
      binding: "RATE_LIMITER_FORMS",
      schema: memorialSchema,
      turnstileAction: "memorial",
    },
    "memorials",
    async (payload) => {
      const unconfigured = skipWhenSupabaseUnconfigured("memorials", { honoreeName: payload.honoreeName });
      if (unconfigured) return unconfigured;

      // Unapproved by default — nothing reaches /memorial until an admin
      // approves it at /admin/memorials.
      const { error } = await createAdminClient().from("memorials").insert({
        honoree_name: payload.honoreeName,
        service_type: payload.serviceType,
        service_detail: payload.serviceDetail || null,
        hometown: payload.hometown || null,
        birth_year: payload.birthYear ?? null,
        death_year: payload.deathYear ?? null,
        bio: payload.bio,
        remembered_by: payload.rememberedBy || null,
        submitter_name: payload.submitterName,
        submitter_email: payload.submitterEmail,
        consent: payload.consent,
        approved: false,
      });

      return insertionFailed("memorials", error) ?? NextResponse.json({ ok: true });
    },
  );
}
