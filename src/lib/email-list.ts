import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { logServerWarn } from "@/lib/log";
import { addContactToAudience, sendEmail } from "@/lib/email/resend";
import { CONTACT_EMAIL } from "@/lib/constants";
import { MISSION_BRIEF_MAILING_ADDRESS } from "@/lib/content/mission-brief";
import { latestIssue } from "@/lib/content/mission-brief-issues";
import { missionBriefSubject, renderMissionBriefHtml, renderMissionBriefText } from "@/lib/email/mission-brief-email";

/**
 * Durably records the signup first (so nothing is lost even if the provider
 * call below fails), then syncs it to the Resend Audience configured via
 * RESEND_AUDIENCE_ID. `synced_to_provider` reflects whether that sync
 * actually succeeded, not just whether a provider is configured — rows that
 * land here before RESEND_AUDIENCE_ID exists stay `false` and can be
 * backfilled later via a one-off script over unsynced rows.
 */
export async function subscribeToUpdates(firstName: string, email: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    logServerWarn("email-list: not persisted (Supabase not configured)", { email });
    return;
  }

  const supabase = createAdminClient();
  // Only a first-time signup gets the welcome issue; signing up again doesn't resend it.
  const { data: existing } = await supabase.from("email_subscribers").select("email").eq("email", email).maybeSingle();

  const synced = await addContactToAudience({ email, firstName });

  const { error } = await supabase
    .from("email_subscribers")
    .upsert({ first_name: firstName, email, synced_to_provider: synced }, { onConflict: "email" });

  if (error) {
    throw new Error(`Failed to record email signup: ${error.message}`);
  }

  if (!existing) await sendWelcomeIssue(firstName, email);
}

/**
 * Sends the latest Mission Brief issue to a new subscriber. Never throws
 * (sendEmail swallows provider errors), and is held back until the footer
 * mailing address is set (see MISSION_BRIEF_MAILING_ADDRESS).
 */
async function sendWelcomeIssue(firstName: string, email: string): Promise<void> {
  const issue = latestIssue();
  if (!issue) return;
  if (!MISSION_BRIEF_MAILING_ADDRESS) {
    logServerWarn("email-list: welcome issue not sent (MISSION_BRIEF_MAILING_ADDRESS not set)", { email });
    return;
  }
  await sendEmail({
    to: email,
    subject: missionBriefSubject(issue),
    html: renderMissionBriefHtml(issue, { welcomeName: firstName }),
    text: renderMissionBriefText(issue, { welcomeName: firstName }),
    // "Reply to unsubscribe" (the promise on /newsletter and in the privacy policy) needs a monitored inbox.
    replyTo: CONTACT_EMAIL ?? undefined,
  });
}
