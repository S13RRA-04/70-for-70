import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Link2, Megaphone, MessageSquareText, Phone } from "lucide-react";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { CTASection } from "@/components/shared/cta-section";
import { ORG_SUPPORTING_LINE, ORG_SUPPORTING_STATEMENT, ORG_TAGLINE, SITE_NAME } from "@/lib/constants";
import { HOW_TO_HELP, RESOURCE_AREAS, THE_REALITY, WHAT_WE_ARE_NOT, WHO_WE_SERVE } from "@/lib/content/mission";
import { COMPLETED_RUCK_MISSIONS } from "@/lib/content/ruck-missions";
import { PILLAR_WORK } from "@/lib/content/pillar-work";
import { getMissionMetrics } from "@/lib/data/mission-metrics";
import { pageMetadata } from "@/lib/metadata";
import { cn, formatCurrency, formatNumber } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Our Mission: Connection, Mobilization, Impact",
  description: `${SITE_NAME} connects veterans, first responders, and their families with trusted resources, and mobilizes communities to fund the organizations serving them.`,
  canonical: "/mission",
});

/** Icon and fill per pillar; the copy itself lives in src/lib/content/pillar-work.ts. */
const PILLAR_STYLE = {
  connection: { icon: Link2, fill: "bg-help" },
  mobilization: { icon: Megaphone, fill: "bg-olive" },
  impact: { icon: HeartHandshake, fill: "bg-impact" },
} as const;

const textLink = "font-semibold text-navy underline-offset-4 hover:text-help hover:underline";

export default async function MissionPage() {
  const metrics = await getMissionMetrics();
  // Unknown and zero values are hidden rather than shown, as on /impact.
  const proof = [
    {
      label: "Support programs",
      detail: "Verified and listed in the free resource directory",
      value: metrics.resources,
      format: formatNumber,
    },
    {
      label: "Miles rucked for awareness",
      detail: "Completed Ruck For The 22 missions",
      value: COMPLETED_RUCK_MISSIONS.reduce((sum, mission) => sum + mission.distanceMiles, 0),
      format: formatNumber,
    },
    {
      label: "Raised to date",
      detail: "Given directly to the nonprofits we support",
      value: metrics.totalRaised,
      format: formatCurrency,
    },
  ].flatMap(({ value, format, ...stat }) => (value ? [{ ...stat, value: format(value) }] : []));

  return (
    <>
      <PageHero
        contained
        eyebrow="Our mission"
        title={ORG_TAGLINE}
        description={ORG_SUPPORTING_STATEMENT}
        aside={
          <div className="flex justify-center">
            <Image
              src="/brand/ring-logo.webp"
              alt=""
              aria-hidden="true"
              width={320}
              height={320}
              priority
              className="h-[200px] w-[200px] object-contain sm:h-[260px] sm:w-[260px] xl:h-[300px] xl:w-[300px]"
            />
          </div>
        }
      />

      {/* The three pillars lead the page: they are the mission. */}
      <section id="move-the-mission" className="scroll-mt-28 bg-off-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Connection · Mobilization · Impact"
            title="How We Move the Mission Forward"
            description={ORG_SUPPORTING_LINE}
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {PILLAR_WORK.map((item) => {
              const { icon: Icon, fill } = PILLAR_STYLE[item.id];
              return (
                <div key={item.id} className={cn("flex flex-col rounded-xl p-7 text-white sm:p-9", fill)}>
                  <Icon className="h-12 w-12" strokeWidth={1.75} aria-hidden="true" />
                  <p className="label-caps mt-8 text-xs">{item.pillar}</p>
                  <h3 className="mt-2 font-display text-4xl uppercase leading-none xl:text-5xl">{item.title}</h3>
                  <p className="mb-7 mt-4 text-base leading-relaxed">{item.body}</p>
                  <ul className="mt-auto flex flex-col border-t border-white/35 pt-3">
                    {item.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="inline-flex min-h-10 items-center gap-2 font-semibold underline-offset-4 hover:underline">
                          {link.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="mt-12 max-w-5xl text-balance font-display text-2xl uppercase leading-tight text-ink sm:text-4xl">
            {SITE_NAME} does not exist to duplicate good programs. It exists to help people find them — and help those
            programs find more support.
          </p>
        </Container>
      </section>

      {/* Why it matters. /advocacy redirects to this anchor. */}
      <section id="why-it-matters" className="grid scroll-mt-28 bg-ink text-off-white lg:grid-cols-2">
        <div className="relative min-h-[420px] sm:min-h-[560px]">
          <Image
            src="/about/navy-green.jpg"
            alt="A veteran in uniform"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_25%]"
          />
        </div>
        <div className="flex flex-col justify-center gap-7 px-7 py-14 sm:px-12 sm:py-20 xl:px-20">
          <SectionHeading tone="dark" eyebrow="What They Carry" title="The need does not end when the uniform comes off." />
          {THE_REALITY.map((item) => (
            <div key={item.title} className="max-w-2xl border-t border-off-white/25 pt-6">
              <h3 className="font-display text-2xl uppercase">{item.title}</h3>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-mist">
                {item.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
          <p className="max-w-2xl border-t border-off-white/25 pt-6 text-base leading-relaxed text-mist">
            None of that stays contained to one person. Spouses, kids, and coworkers absorb part of it too, which is part
            of why {SITE_NAME}&apos;s resource directory includes family and caregiver support alongside programs built
            for veterans and first responders directly.
          </p>
        </div>
      </section>

      {/* Who We Serve: each tile opens the directory filtered to that group. */}
      <section className="bg-off-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Built For"
            title="Who We Serve"
            description="Choose a group to see the programs built for them."
          />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {WHO_WE_SERVE.map(({ label, description, icon: Icon, chip, iconTone, audience }) => (
              <li key={label} className="first:col-span-2">
                <Link
                  href={`/resources?who=${audience}`}
                  className="lift group flex h-full min-h-[210px] flex-col rounded-xl border border-line bg-white p-5 hover:border-navy/40 sm:p-6"
                >
                  <span
                    className={cn(
                      "grid h-14 w-14 place-items-center rounded-sm border border-navy/15 sm:h-16 sm:w-16",
                      iconTone === "light" ? "text-white" : "text-navy",
                    )}
                    style={{ backgroundColor: chip }}
                  >
                    <Icon className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="mt-auto flex items-end justify-between gap-3 pt-6">
                    <span>
                      <span className="block font-display text-xl uppercase leading-tight text-navy sm:text-[28px]">{label}</span>
                      <span className="mt-1 block text-sm leading-snug text-copy">{description}</span>
                    </span>
                    <ArrowRight
                      className="hidden h-5 w-5 shrink-0 text-steel transition-transform duration-motion-fast ease-system group-hover:translate-x-1 sm:block"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* What We Connect People To: a ruled list, so it doesn't repeat the tiles above. */}
      <section className="border-t border-line bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <SectionHeading eyebrow="How We Help" title="What We Connect People To" className="lg:col-span-4" />
          <ul className="border-t border-line lg:col-span-8">
            {RESOURCE_AREAS.map((area) => (
              <li
                key={area.title}
                className="grid grid-cols-[2.5rem_1fr] items-center gap-x-4 border-b border-line py-5 sm:grid-cols-[2.5rem_1fr_1fr]"
              >
                <area.icon className="h-8 w-8 text-steel" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-display text-2xl uppercase leading-tight text-navy">{area.title}</h3>
                <p className="col-start-2 mt-1 text-base leading-relaxed text-copy sm:col-start-3 sm:mt-0">{area.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {proof.length > 0 && (
        <section aria-labelledby="mission-proof" className="border-t border-line bg-off-white py-16 sm:py-20">
          <Container className="grid items-center gap-10 lg:grid-cols-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:col-span-5">
              <Image
                src="/ruck/ruckup22-2026/img-6237.webp"
                alt="A RuckUp22 2026 challenge coin reading &quot;22 Miles&quot; with a laurel wreath, held in a hand"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="label-caps property-eyebrow mb-3">The Mission So Far</p>
              <h2 id="mission-proof" className="text-balance font-display text-section uppercase leading-none text-navy">
                Where the Mission Stands
              </h2>
              <dl className="mt-8 border-t border-line">
                {proof.map((stat) => (
                  <div key={stat.label} className="grid gap-x-8 border-b border-line py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:items-center">
                    <dd className="font-display text-5xl tabular-nums leading-none text-impact sm:text-6xl">{stat.value}</dd>
                    <dt className="mt-2 sm:mt-0">
                      <span className="block text-lg font-bold text-navy">{stat.label}</span>
                      <span className="text-base text-copy">{stat.detail}</span>
                    </dt>
                  </div>
                ))}
              </dl>
              <Link href="/impact" className={cn("mt-6 inline-flex min-h-11 items-center gap-2", textLink)}>
                See the impact report <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </section>
      )}

      {/* A Public Responsibility, with crisis contacts beside the warning signs. */}
      <section className="relative overflow-hidden bg-ink py-16 text-off-white sm:py-20">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative edge art sized to the section's height */}
        <img
          src="/brand/edge-right.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[15vw] object-cover object-left opacity-60 lg:block"
        />
        <Container className="relative">
          <SectionHeading
            tone="dark"
            eyebrow="A Public Responsibility"
            title="A Handful of Things Anyone Can Do"
            description="Service deserves continued respect, care, and support — not just while it's happening, but long after. Advocacy doesn't require a uniform, a badge, or a donation."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {HOW_TO_HELP.map((item) => (
              <div key={item.title} className="rounded-xl border border-off-white/20 bg-ink p-6">
                <item.icon className="h-8 w-8 text-bronze-light" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl uppercase">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-mist">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-5 rounded-xl bg-help p-6 text-white lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-base leading-relaxed">
              <strong className="block font-display text-2xl font-normal uppercase leading-tight">Seeing the signs? Don&apos;t wait.</strong>
              Call 988 any time, for yourself or someone else. Veterans, press 1. In immediate danger, call{" "}
              <a href="tel:911" className="font-bold underline underline-offset-2">911</a>.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:988" className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-white px-5 font-bold text-navy hover:bg-paper">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call 988
              </a>
              <a href="sms:838255" className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-white px-5 font-bold hover:bg-white/10">
                <MessageSquareText className="h-4 w-4" aria-hidden="true" /> Veterans: text 838255
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-off-white py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="The Process" title="How the Directory Works" />
          <div className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-12">
            <ol className="grid gap-10 sm:grid-cols-2 lg:col-span-2 lg:gap-12">
              <li className="border-t-4 border-navy pt-6">
                <span aria-hidden="true" className="font-display text-5xl text-steel">01</span>
                <h3 className="mt-3 font-display text-2xl uppercase text-navy">Every Resource Is Reviewed</h3>
                <p className="mt-2 text-base leading-relaxed text-copy">
                  Submissions come from the community and are checked for legitimacy and relevance before going live.
                </p>
                <Link href="/standards" className={cn("mt-3 inline-flex min-h-11 items-center", textLink)}>
                  How resources are reviewed &rarr;
                </Link>
              </li>
              <li className="border-t-4 border-navy pt-6">
                <span aria-hidden="true" className="font-display text-5xl text-steel">02</span>
                <h3 className="mt-3 font-display text-2xl uppercase text-navy">You Search &amp; Filter</h3>
                <p className="mt-2 text-base leading-relaxed text-copy">
                  Search the directory by what you need and who you are — veteran or first responder, family member or
                  caregiver.
                </p>
                <Link href="/resources" className={cn("mt-3 inline-flex min-h-11 items-center", textLink)}>
                  Search the directory &rarr;
                </Link>
              </li>
            </ol>
            <div className="rounded-xl border border-help/40 bg-white p-7">
              <h3 className="font-display text-2xl uppercase text-help">Not Sure Where to Start?</h3>
              <p className="mt-2 text-base leading-relaxed text-copy">
                Answer a few private questions for a short list of programs, or take a 2-minute depression check-in.
                Nothing you enter is saved.
              </p>
              <div className="mt-4 flex flex-col items-start">
                <Link href="/resources/guide" className={cn("inline-flex min-h-11 items-center", textLink)}>
                  Help me figure it out &rarr;
                </Link>
                <Link href="/resources/check-in" className={cn("inline-flex min-h-11 items-center", textLink)}>
                  Depression check-in &rarr;
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Kept light so it doesn't merge with the navy closing band below. */}
      <section className="border-t border-line bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <SectionHeading eyebrow="For Clarity" title={`What ${SITE_NAME} Is Not`} className="lg:col-span-4" />
          <ul className="border-t border-line lg:col-span-8">
            {WHAT_WE_ARE_NOT.map((item) => (
              <li key={item.title} className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-2 sm:items-center">
                <h3 className="font-display text-xl uppercase leading-tight text-navy">{item.title}</h3>
                <p className="text-base leading-relaxed text-copy">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTASection
        title="Find a Resource, Get Help, or Get Involved"
        buttons={[
          { label: "Find Resources", href: "/resources" },
          { label: "Need Help Now", href: "/crisis", variant: "secondary" },
          { label: "Get Involved", href: "/campaigns", variant: "secondary" },
        ]}
      />
    </>
  );
}
