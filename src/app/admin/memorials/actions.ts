"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdminUser } from "@/lib/supabase/require-admin";
import { createAdminClient } from "@/lib/supabase/admin";

const LIST_PATH = "/admin/memorials";

function withError(message: string) {
  return `${LIST_PATH}?error=${encodeURIComponent(message)}`;
}

function revalidateMemorialPaths() {
  revalidatePath(LIST_PATH);
  revalidatePath("/memorial");
}

async function updateMemorial(formData: FormData, values: Record<string, unknown>, failure: string) {
  await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) redirect(LIST_PATH);

  const { error } = await createAdminClient().from("memorials").update(values).eq("id", id);
  if (error) redirect(withError(failure));

  revalidateMemorialPaths();
  redirect(LIST_PATH);
}

export async function approveMemorialAction(formData: FormData) {
  await updateMemorial(formData, { approved: true, approved_at: new Date().toISOString() }, "Failed to approve entry.");
}

export async function hideMemorialAction(formData: FormData) {
  await updateMemorial(formData, { approved: false, approved_at: null }, "Failed to hide entry.");
}

export async function deleteMemorialAction(formData: FormData) {
  await requireAdminUser();
  const id = String(formData.get("id") ?? "");
  if (!id) redirect(LIST_PATH);

  const { error } = await createAdminClient().from("memorials").delete().eq("id", id);
  if (error) redirect(withError("Failed to delete entry."));

  revalidateMemorialPaths();
  redirect(LIST_PATH);
}
