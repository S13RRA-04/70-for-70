import Link from "next/link";
import { INVOLVEMENT_LANES, type InvolvementLane } from "@/lib/content/get-involved-lanes";
import { cn } from "@/lib/utils";

/**
 * "Which is right for you?" — the Volunteer, Ambassador, and Founding Team
 * lanes side by side. The current page's lane is marked "You're here" and links to its
 * own form; the other links across.
 */
export function InvolvementLanes({ current, formAnchor }: { current: InvolvementLane["id"]; formAnchor: string }) {
  return (
    <section aria-labelledby="lanes-h" className="border-y border-line bg-white py-12 sm:py-14">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-6">
        <h2 id="lanes-h" className="font-display text-[clamp(26px,3vw,36px)] uppercase leading-none text-navy">
          Which is right for you?
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {INVOLVEMENT_LANES.map((lane) => {
            const isCurrent = lane.id === current;
            return (
              <article
                key={lane.id}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "flex flex-col gap-4 rounded-xl border p-6",
                  isCurrent ? "border-2 border-olive bg-olive/5" : "border-line bg-paper",
                )}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-[28px] uppercase leading-none text-navy">{lane.title}</h3>
                  {isCurrent && (
                    <span className="rounded-full bg-olive px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.1em] text-white">You&apos;re here</span>
                  )}
                </div>
                <p className="-mt-2 text-sm font-bold uppercase tracking-[0.12em] text-olive">{lane.tagline}</p>
                <dl className="grid gap-2 text-[15px] sm:grid-cols-[7.5rem_1fr]">
                  {lane.points.map((point) => (
                    <div key={point.label} className="contents">
                      <dt className="font-bold text-navy">{point.label}</dt>
                      <dd className="text-copy">{point.value}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={isCurrent ? formAnchor : lane.href}
                  className={cn(
                    "mt-auto inline-flex min-h-11 items-center justify-center self-start rounded-[4px] border-2 px-5 text-sm font-bold",
                    isCurrent ? "border-olive bg-olive text-white hover:bg-olive-dark" : "border-navy bg-white text-navy hover:bg-paper",
                  )}
                >
                  {isCurrent ? "Get started" : lane.cta} <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
