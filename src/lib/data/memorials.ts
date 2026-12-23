import { createPublicClient } from "@/lib/supabase/public";
import { logServerError } from "@/lib/log";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { MemorialRow } from "@/types/database";

const PUBLIC_COLUMNS =
  "id, honoree_name, service_type, service_detail, hometown, birth_year, death_year, bio, remembered_by, approved, approved_at";

/**
 * Approved memorial-wall entries, newest first. Empty (never seeded) when
 * Supabase isn't configured or the query fails — there is no honest fallback
 * for real people's names.
 */
export async function getApprovedMemorials(): Promise<MemorialRow[]> {
  if (!isSupabaseConfigured()) return [];

  const { data, error } = await createPublicClient()
    .from("memorials")
    .select(PUBLIC_COLUMNS)
    .eq("approved", true)
    .order("approved_at", { ascending: false });

  if (error || !data) {
    // Before the migration is applied this table doesn't exist.
    logServerError("data.memorials: load approved failed", error);
    return [];
  }
  return data as MemorialRow[];
}
