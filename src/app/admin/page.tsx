import Link from "next/link";
import { requireAdminUser } from "@/lib/supabase/require-admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { getCampaign } from "@/lib/data/campaign";
import { getMiles } from "@/lib/data/miles";
import { getTrainingObjectives } from "@/lib/data/training-objectives";
import { getCurrentEventConfig } from "@/lib/data/event-config";
import { CURRENT_APP_EVENT_SLUG } from "@/lib/data/app/events";
import { Container } from "@/components/shared/container";
import { StatCard } from "@/components/shared/stat-card";
import { SignOutButton } from "@/components/admin/sign-out-button";
import { formatCurrency } from "@/lib/utils";
import { isWhoopConfigured } from "@/lib/whoop/config";
import { getWhoopConnection } from "@/lib/whoop/tokens";
import { isStravaConfigured } from "@/lib/strava/config";
import { getStravaConnection } from "@/lib/strava/tokens";

export default async function AdminPage() {
  const user = await requireAdminUser();

  const admin = createAdminClient();

  const [
    campaign,
    miles,
    { count: pendingInquiries },
    { count: openSponsorshipRequests },
    { count: unverifiedDonations },
    whoopConnection,
    stravaConnection,
    trainingObjectives,
    { count: publishedJournalEntries },
    { count: draftJournalEntries },
    { count: pendingMessages },
    { count: pendingJournalComments },
    { count: newTriathlonTeamApplications },
    currentEvent,
    { count: voicesReviewQueue },
    { count: pendingMemorials },
  ] = await Promise.all([
    getCampaign(),
    getMiles(),
    admin.from("inquiries").select("*", { count: "exact", head: true }).eq("status", "new"),
    admin
      .from("sponsorship_requests")
      .select("*", { count: "exact", head: true })
      .in("status", ["submitted", "under_review", "additional_information_requested", "ethics_review"]),
    admin.from("donations").select("*", { count: "exact", head: true }).eq("verified", false),
    isWhoopConfigured() ? getWhoopConnection() : Promise.resolve(null),
    isStravaConfigured() ? getStravaConnection() : Promise.resolve(null),
    getTrainingObjectives(),
    admin.from("journal_entries").select("*", { count: "exact", head: true }).eq("status", "published"),
    admin.from("journal_entries").select("*", { count: "exact", head: true }).eq("status", "draft"),
    admin.from("messages").select("*", { count: "exact", head: true }).eq("approved", false),
    admin.from("journal_comments").select("*", { count: "exact", head: true }).eq("approved", false),
    admin.from("triathlon_team_applications").select("*", { count: "exact", head: true }).eq("status", "new"),
    getCurrentEventConfig(),
    admin.from("voices_submissions").select("*", { count: "exact", head: true }).in("review_status", ["received", "under_review"]),
    admin.from("memorials").select("*", { count: "exact", head: true }).eq("approved", false),
  ]);

  const [{ count: publishedLiveEvents }, { count: draftLiveEvents }] = await Promise.all([
    admin.from("live_events").select("*", { count: "exact", head: true }).eq("published", true),
    admin.from("live_events").select("*", { count: "exact", head: true }).eq("published", false),
  ]);

  const { count: eventRegistrationCount } = currentEvent
    ? await admin
        .from("event_registrations")
        .select("*", { count: "exact", head: true })
        .eq("event_id", currentEvent.id)
        .eq("status", "confirmed")
    : { count: 0 };

  const { data: appEvent } = await admin.from("events").select("id").eq("slug", CURRENT_APP_EVENT_SLUG).maybeSingle();
  const [{ count: appRegistrationCount }, { count: appSessionCount }] = appEvent
    ? await Promise.all([
        admin.from("registrations").select("*", { count: "exact", head: true }).eq("event_id", appEvent.id),
        admin.from("activities").select("*", { count: "exact", head: true }).eq("event_id", appEvent.id),
      ])
    : [{ count: 0 }, { count: 0 }];

  const availableCount = miles.filter((m) => m.status === "available").length;
  const partialCount = miles.filter((m) => m.status === "partially_funded").length;
  const fundedCount = miles.filter((m) => m.status === "funded").length;

  const whoopConnected = Boolean(whoopConnection);
  const stravaConnected = Boolean(stravaConnection);

  const objectivesCompleted = trainingObjectives.filter((o) => o.status === "done" || o.status === "goal").length;

  return (
    <Container className="max-w-4xl py-16">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold uppercase text-ink">
            Admin Overview
          </h1>
          <p className="mt-1 text-sm text-charcoal-light">Signed in as {user.email}</p>
        </div>
        <SignOutButton />
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Raised" value={formatCurrency(campaign.amount_raised)} />
        <StatCard label="Goal" value={formatCurrency(campaign.fundraising_goal)} />
        <StatCard label="Miles Available" value={String(availableCount)} />
        <StatCard label="Miles Funded" value={String(fundedCount)} />
        <StatCard label="Miles Partially Funded" value={String(partialCount)} />
        <StatCard label="New Contact Inquiries" value={String(pendingInquiries ?? 0)} />
      </div>

      <div className="mt-8 flex items-center justify-between rounded-sm border border-bronze/30 bg-bronze/10 p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            Sponsorship Review Queue
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            {openSponsorshipRequests ?? 0} request(s) awaiting review, more info, or ethics
            review.
          </p>
        </div>
        <Link
          href="/admin/sponsorships"
          className="rounded-sm bg-bronze-text px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-off-white hover:bg-bronze-dark"
        >
          Open Queue
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-bronze/30 bg-bronze/10 p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">Voices For The 22 — Talent</p>
          <p className="mt-1 text-sm text-charcoal-light">
            {voicesReviewQueue ?? 0} submission(s) awaiting review · outreach CRM, permissions and gated publishing.
          </p>
        </div>
        <Link
          href="/admin/voices"
          className="rounded-sm bg-bronze-text px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-off-white hover:bg-bronze-dark"
        >
          Open
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div><p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">Resource Navigation</p><p className="mt-1 text-sm text-charcoal-light">Manage flagship records, human-navigation requests, and private feedback.</p></div>
        <Link href="/admin/resources" className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5">Manage</Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            Donations
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            {unverifiedDonations ?? 0} donation(s) awaiting verification.
          </p>
        </div>
        <Link
          href="/admin/donations"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            Triathlon Team Applications
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            {newTriathlonTeamApplications ?? 0} new application(s) awaiting review.
          </p>
        </div>
        <Link
          href="/admin/triathlon-team"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            22 For the 22 Registrations
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            {currentEvent
              ? `${eventRegistrationCount ?? 0} confirmed registration(s) for ${currentEvent.event_name}.`
              : "No event_config row found for the current event slug."}
          </p>
        </div>
        <Link
          href="/admin/22-for-the-22"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            For the 22 App
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            {appRegistrationCount ?? 0} app registration(s), {appSessionCount ?? 0} session(s) logged —
            app.forthe22.org.
          </p>
        </div>
        <Link
          href="/admin/for-the-22-app"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            Messages
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            {pendingMessages ?? 0} message(s) awaiting review before they appear on the board.
          </p>
        </div>
        <Link
          href="/admin/messages"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            Journal Comments
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            {pendingJournalComments ?? 0} comment(s) awaiting review before they appear on their post.
          </p>
        </div>
        <Link
          href="/admin/journal-comments"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            Memorial Wall
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            {pendingMemorials ?? 0} name(s) awaiting review before they appear on /memorial.
          </p>
        </div>
        <Link
          href="/admin/memorials"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            WHOOP Connection
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            {whoopConnected
              ? "Connected — powering the public training snapshot."
              : "Not connected — the training snapshot on The Race page is hidden."}
          </p>
        </div>
        <Link
          href="/admin/whoop"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            Strava Connection
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            {stravaConnected
              ? "Connected — powering the public activity feed on the Journal."
              : "Not connected — the Strava section on the Journal is hidden."}
          </p>
        </div>
        <Link
          href="/admin/strava"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">Journal</p>
          <p className="mt-1 text-sm text-charcoal-light">
            {publishedJournalEntries ?? 0} published, {draftJournalEntries ?? 0} draft(s).
          </p>
        </div>
        <Link
          href="/admin/journal"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">STAGES For the 22</p>
          <p className="mt-1 text-sm text-charcoal-light">
            {publishedLiveEvents ?? 0} published, {draftLiveEvents ?? 0} draft(s).
          </p>
        </div>
        <Link
          href="/admin/live"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            Training Objectives
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            {objectivesCompleted} of {trainingObjectives.length} complete.
          </p>
        </div>
        <Link
          href="/admin/training-objectives"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          Manage
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-sm border border-ink/10 bg-off-white p-6">
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
            Analytics
          </p>
          <p className="mt-1 text-sm text-charcoal-light">
            Traffic, referrers, landing pages, and UTM campaign performance.
          </p>
        </div>
        <Link
          href="/admin/analytics"
          className="rounded-sm border border-ink/20 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-ink/5"
        >
          View
        </Link>
      </div>

      <div className="mt-10 rounded-sm border border-ink/10 bg-sand-light p-6 text-sm text-charcoal-light">
        <p className="font-semibold text-ink">This is mostly a read-only overview.</p>
        <p className="mt-2">
          Full CRUD management for miles and partner URLs is planned for a future milestone.
          Sponsorship requests, donations, and the Journal are the exceptions — see the
          Sponsorship Review Queue, Donations, and Journal sections above. Until the rest of admin
          CRUD exists, manage other records directly in Supabase Studio or via SQL — see the
          README and <code className="mx-1 rounded bg-ink/5 px-1.5 py-0.5">supabase/schema.sql</code>.
        </p>
      </div>
    </Container>
  );
}
