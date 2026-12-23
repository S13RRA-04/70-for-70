import Link from "next/link";
import { requireAdminUser } from "@/lib/supabase/require-admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { Container } from "@/components/shared/container";
import { cn, formatDateLong } from "@/lib/utils";
import { MEMORIAL_SERVICE_LABELS, type MemorialServiceType } from "@/lib/validation/memorial";
import { approveMemorialAction, deleteMemorialAction, hideMemorialAction } from "./actions";

type Filter = "all" | "pending" | "approved";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "pending", label: "Awaiting Review" },
  { value: "approved", label: "On the Wall" },
  { value: "all", label: "All" },
];

interface MemorialAdminRow {
  id: string;
  honoree_name: string;
  service_type: MemorialServiceType;
  service_detail: string | null;
  hometown: string | null;
  birth_year: number | null;
  death_year: number | null;
  bio: string;
  remembered_by: string | null;
  submitter_name: string;
  submitter_email: string;
  approved: boolean;
  submitted_at: string;
}

const BUTTON = "rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wide";

export default async function MemorialsAdminPage(props: PageProps<"/admin/memorials">) {
  await requireAdminUser();
  const searchParams = await props.searchParams;
  const filterParam = Array.isArray(searchParams.filter) ? searchParams.filter[0] : searchParams.filter;
  const errorParam = Array.isArray(searchParams.error) ? searchParams.error[0] : searchParams.error;
  const activeFilter: Filter = filterParam === "approved" || filterParam === "all" ? filterParam : "pending";

  let query = createAdminClient()
    .from("memorials")
    .select(
      "id, honoree_name, service_type, service_detail, hometown, birth_year, death_year, bio, remembered_by, submitter_name, submitter_email, approved, submitted_at",
    )
    .order("submitted_at", { ascending: false });
  if (activeFilter === "pending") query = query.eq("approved", false);
  if (activeFilter === "approved") query = query.eq("approved", true);

  const { data, error } = await query;
  const entries = (data ?? []) as MemorialAdminRow[];

  return (
    <Container className="max-w-5xl py-16">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold uppercase text-ink">Memorial Wall</h1>
        <Link href="/admin" className="text-sm font-semibold uppercase tracking-wide text-charcoal-light hover:text-ink">
          Back to Overview
        </Link>
      </div>
      <p className="mt-1 text-sm text-charcoal-light">
        Names submitted at{" "}
        <Link href="/memorial" className="font-semibold text-bronze hover:text-bronze-dark">
          /memorial
        </Link>
        . Approving an entry puts it on the public wall. The submitter&apos;s name and email are never shown publicly.
        Before approving, check that the bio leaves out how they died and that nothing in it could identify or hurt a
        living person. Email the submitter if something needs changing; edits can be made in Supabase.
      </p>

      {errorParam && (
        <p role="alert" className="mt-4 rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {errorParam}
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link
            key={f.value}
            href={f.value === "pending" ? "/admin/memorials" : `/admin/memorials?filter=${f.value}`}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide",
              activeFilter === f.value ? "border-ink bg-ink text-off-white" : "border-ink/20 text-charcoal hover:border-ink/40",
            )}
          >
            {f.label}
          </Link>
        ))}
      </div>

      {error && <p className="mt-6 text-sm font-medium text-red-700">Failed to load entries. Has supabase/2026-12-23-memorials.sql been applied?</p>}

      <div className="mt-6 space-y-3">
        {entries.map((entry) => (
          <div key={entry.id} className="rounded-sm border border-ink/10 bg-off-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display text-xl uppercase text-ink">{entry.honoree_name}</p>
                <p className="text-sm text-charcoal">
                  {[
                    MEMORIAL_SERVICE_LABELS[entry.service_type],
                    entry.service_detail,
                    entry.hometown,
                    [entry.birth_year, entry.death_year].filter(Boolean).join(" – ") || null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <p className="mt-1 text-xs text-charcoal-light">
                  From {entry.submitter_name} ·{" "}
                  <a href={`mailto:${entry.submitter_email}`} className="font-semibold text-bronze hover:text-bronze-dark">
                    {entry.submitter_email}
                  </a>{" "}
                  · {formatDateLong(entry.submitted_at)}
                </p>
              </div>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-wide",
                  entry.approved ? "border-olive/30 bg-olive/10 text-olive" : "border-ink/15 text-charcoal-light",
                )}
              >
                {entry.approved ? "On the wall" : "Pending"}
              </span>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink">{entry.bio}</p>
            {entry.remembered_by && <p className="mt-2 text-xs italic text-charcoal-light">Remembered by {entry.remembered_by}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              <form action={entry.approved ? hideMemorialAction : approveMemorialAction}>
                <input type="hidden" name="id" value={entry.id} />
                <button
                  type="submit"
                  className={cn(
                    BUTTON,
                    entry.approved
                      ? "border border-ink/20 text-ink hover:bg-ink/5"
                      : "bg-bronze-text text-off-white hover:bg-bronze-dark",
                  )}
                >
                  {entry.approved ? "Hide From Wall" : "Approve"}
                </button>
              </form>
              <form action={deleteMemorialAction}>
                <input type="hidden" name="id" value={entry.id} />
                <button type="submit" className={cn(BUTTON, "border border-red-300 text-red-700 hover:bg-red-50")}>
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}

        {entries.length === 0 && !error && (
          <p className="rounded-sm border border-dashed border-ink/20 p-6 text-sm text-charcoal-light">No entries match this filter.</p>
        )}
      </div>
    </Container>
  );
}
