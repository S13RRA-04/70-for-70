import { cn } from "@/lib/utils";
import { PILLAR_TEXT, getOrgPillar, pillarEyebrow, type Pillar } from "@/lib/pillars";

/**
 * Inner-page opener for org pages — the homepage's section-header treatment
 * scaled up to a page H1: tracked pillar eyebrow, worn Anton headline in
 * navy, calm body intro, optional actions/aside. Sits on the paper grain
 * (no fill) with the brush-stroke edge art on wide screens only.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  pillar = "neutral",
  children,
  aside,
  narrow = false,
  wide = false,
  id,
  className,
  face = "brush",
}: {
  /** Page-specific label. On a mission-pillar page it follows the pillar's own "01 · Connection" prefix, which PageHero adds — don't repeat it here. */
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  pillar?: Pillar;
  /** Actions or extra content under the intro (buttons, chips, a note). */
  children?: React.ReactNode;
  /** Optional right-hand column on large screens (a stat, an image, a card). */
  aside?: React.ReactNode;
  /** Constrain to a reading width — for single-column pages like /crisis. */
  narrow?: boolean;
  /** Match a full-width page body (e.g. the /resources directory) instead of the 1240px reading width. */
  wide?: boolean;
  /** Anchor id for in-page links (e.g. /about#founders-story). */
  id?: string;
  className?: string;
  /**
   * Headline face. "brush" (default) is the hand-painted 22 Brush with worn
   * print; "stage" is the clean 22 STAGE Solid block face — for pages where
   * the brush reads as unprofessional (crisis, resources, legal, financial,
   * remembrance).
   */
  face?: "brush" | "stage";
}) {
  // Every pillar page names its pillar the same way, so a visitor always
  // knows which of the three they're in.
  const label =
    pillar === "neutral" ? eyebrow : [pillarEyebrow(getOrgPillar(pillar)), eyebrow].filter(Boolean).join(" · ");

  return (
    <section id={id} className={cn("relative scroll-mt-28 overflow-hidden border-b border-line", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative edge art sized to the section's height */}
      <img
        src="/brand/edge-right.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-auto max-w-[14vw] object-cover object-left opacity-70 lg:block"
      />
      <div
        className={cn(
          "relative mx-auto grid items-center gap-x-16 gap-y-10 px-6 pb-14 pt-16 sm:pb-20 sm:pt-24",
          narrow ? "max-w-3xl" : wide ? "max-w-[min(96vw,2400px)] sm:px-6 lg:px-8" : "max-w-[1240px]",
          aside ? "lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:pr-[11vw] xl:pr-[9vw]" : "lg:pr-[12vw] xl:pr-[10vw]",
        )}
      >
        <div className="flex min-w-0 flex-col gap-5">
          {label && <p className={cn("label-caps", PILLAR_TEXT[pillar])}>{label}</p>}
          <h1
            className={cn(
              "text-balance uppercase text-navy",
              face === "stage"
                ? "font-stage text-[clamp(38px,5vw,72px)] leading-[1.02]"
                : "text-worn font-brand text-[clamp(48px,6.4vw,92px)] leading-[0.95]",
            )}
          >
            {title}
          </h1>
          {description && (
            <div className="max-w-2xl text-lg leading-relaxed text-copy sm:text-xl">{description}</div>
          )}
          {children && <div className="mt-2">{children}</div>}
        </div>
        {aside && <div className="min-w-0">{aside}</div>}
      </div>
    </section>
  );
}
