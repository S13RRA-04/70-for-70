import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Link2, Megaphone, MessageSquareText, Phone } from "lucide-react";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { ORG_TAGLINE, SITE_NAME } from "@/lib/constants";
import { ABOUT_CONTENT, findAboutSubsection } from "@/lib/content/about";
import { RESOURCE_AREAS, WHAT_WE_ARE_NOT, WHO_WE_SERVE } from "@/lib/content/mission";
import { COMPLETED_RUCK_MISSIONS } from "@/lib/content/ruck-missions";
import { PILLAR_WORK } from "@/lib/content/pillar-work";
import { getMissionMetrics } from "@/lib/data/mission-metrics";
import { FOUNDER_PERSON_JSON_LD, jsonLdScriptProps } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { cn, formatCurrency, formatNumber } from "@/lib/utils";

/**
 * /about: the organization's one "who we are" page (/mission 308s here).
 * Sections run in order of what a first-time visitor needs: what this is,
 * whether it's for them, why it exists, whether to trust it, what to do next.
 * Heading steps follow that rank: primary 56px, secondary 44px, supporting
 * 32px, and nothing as large as the H1.
 *
 * Other pages link to these anchors, so keep them: #move-the-mission,
 * #who-we-serve, #why-it-matters, #why-22, #founders-story, #my-story,
 * #how-we-work, #mission-going. Why black and the mark live on /press
 * (#why-black, #the-mark).
 */
export const metadata = pageMetadata({
  title: "About: Connection, Mobilization, Impact",
  description: `${SITE_NAME} connects veterans, first responders, and their families with trusted resources, and mobilizes communities behind the organizations serving them. Why 22, and how one Navy veteran's search for help became the mission.`,
  canonical: "/about",
});

/** The founder's own Person record — his story is told on this page. */
const ABOUT_PERSON_JSON_LD = {
  "@context": "https://schema.org",
  ...FOUNDER_PERSON_JSON_LD,
  description: ABOUT_CONTENT.tagline,
};

const myStory = findAboutSubsection("my-story")!;
const after = findAboutSubsection("after")!;
const testimony = findAboutSubsection("my-testimony")!;
const mightyOaks = findAboutSubsection("mighty-oaks")!;
const theIdea = findAboutSubsection("the-idea")!;
const why22 = findAboutSubsection("why-22")!;
const missionGoing = findAboutSubsection("mission-going")!;

/** Icon and fill per pillar; the copy itself lives in src/lib/content/pillar-work.ts. */
const PILLAR_STYLE = {
  connection: { icon: Link2, fill: "bg-help" },
  mobilization: { icon: Megaphone, fill: "bg-olive" },
  impact: { icon: HeartHandshake, fill: "bg-impact" },
} as const;

const textLink = "font-semibold text-navy underline-offset-4 hover:text-help hover:underline";
const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 px-6 text-[15px] font-bold";

/** One chapter of the founder's story: the first paragraph shows, the rest expands. */
function StoryChapter({ number, label, heading, paragraphs }: { number: string; label: string; heading: string; paragraphs: readonly string[] }) {
  const [lead, ...rest] = paragraphs;
  return (
    <li className="border-t-4 border-navy pt-6">
      <span aria-hidden="true" className="font-display text-4xl text-steel">{number}</span>
      <p className="label-caps mt-3 text-xs text-steel">{label}</p>
      <h3 className="mt-1 font-display text-2xl uppercase leading-tight text-navy">{heading}</h3>
      <p className="mt-3 text-base leading-relaxed text-copy">{lead}</p>
      {rest.length > 0 && (
        <details className="group mt-2">
          <summary className="cursor-pointer list-none text-sm font-bold text-help hover:text-help-dark [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Keep reading</span>
            <span className="hidden group-open:inline">Show less</span>
          </summary>
          <div className="mt-3 space-y-3">
            {rest.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-copy">
                {paragraph}
              </p>
            ))}
          </div>
        </details>
      )}
    </li>
  );
}

export default async function AboutPage() {
  const metrics = await getMissionMetrics();
  // Unknown and zero values are hidden rather than shown, as on /impact.
  const proof = [
    { label: "support programs in the free directory", value: metrics.resources, format: formatNumber },
    {
      label: "miles rucked for awareness",
      value: COMPLETED_RUCK_MISSIONS.reduce((sum, mission) => sum + mission.distanceMiles, 0),
      format: formatNumber,
    },
    { label: "raised to date, given directly to the nonprofits we support", value: metrics.totalRaised, format: formatCurrency },
  ].flatMap(({ value, format, ...stat }) => (value ? [{ ...stat, value: format(value) }] : []));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(ABOUT_PERSON_JSON_LD)} />

      {/* 1. What this is. */}
      <PageHero
        contained
        eyebrow={`About ${SITE_NAME}`}
        title={ORG_TAGLINE}
        description={`${SITE_NAME} connects veterans, first responders, and their families with trusted resources, and mobilizes communities behind the organizations serving them.`}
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
      >
        <p className="max-w-xl border-l-4 border-gold pl-4 text-base leading-relaxed text-navy">
          An independent initiative, not a registered nonprofit. Donations go directly to the nonprofits we support.
        </p>
      </PageHero>

      {/* 2. Primary: the three pillars are the whole organization. */}
      <section id="move-the-mission" className="scroll-mt-28 bg-off-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Connection · Mobilization · Impact"
            title="How We Move the Mission Forward"
            description="Connect people. Mobilize communities. Support the organizations doing the work."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {PILLAR_WORK.map((item) => {
              const { icon: Icon, fill } = PILLAR_STYLE[item.id];
              return (
                <div key={item.id} className={cn("flex flex-col rounded-xl p-7 text-white sm:p-9", fill)}>
                  <Icon className="h-12 w-12" strokeWidth={1.75} aria-hidden="true" />
                  <p className="label-caps mt-8 text-xs">{item.pillar}</p>
                  <h3 className="mt-2 font-display text-4xl uppercase leading-none">{item.title}</h3>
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
        </Container>
      </section>

      {/* 3. Primary: who it's for. /advocacy's longer "what they carry" lives on that page. */}
      <section id="who-we-serve" className="scroll-mt-28 border-t border-line bg-white py-16 sm:py-20">
        <span id="why-it-matters" aria-hidden="true" className="block scroll-mt-28" />
        <Container>
          <SectionHeading eyebrow="Built For" title="Who We Serve" />
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-copy">
            The need does not end when the uniform comes off. Injury, stress, and the loss of mission and team can last
            long after the job does, and families carry it too.
          </p>
          <p className="mt-2 max-w-3xl text-base text-copy">Choose a group to see the programs built for them.</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {WHO_WE_SERVE.map(({ label, description, icon: Icon, chip, iconTone, audience }) => (
              <li key={label} className="first:col-span-2">
                <Link
                  href={`/resources?who=${audience}`}
                  className="lift group flex h-full min-h-[180px] flex-col rounded-xl border border-line bg-white p-5 hover:border-navy/40 sm:p-6"
                >
                  <span
                    className={cn("grid h-14 w-14 place-items-center rounded-sm border border-navy/15", iconTone === "light" ? "text-white" : "text-navy")}
                    style={{ backgroundColor: chip }}
                  >
                    <Icon className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="mt-auto flex items-end justify-between gap-3 pt-6">
                    <span>
                      <span className="block font-display text-xl uppercase leading-tight text-navy sm:text-[26px]">{label}</span>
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

          <div className="mt-8 flex flex-col gap-3 border-y border-line py-5 sm:flex-row sm:items-center sm:gap-6">
            <h3 className="label-caps shrink-0 text-xs text-steel">What we connect people to</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {RESOURCE_AREAS.map((area) => (
                <li key={area.title} className="flex items-center gap-2 text-[15px] font-semibold text-navy">
                  <area.icon className="h-5 w-5 text-steel" strokeWidth={1.75} aria-hidden="true" />
                  {area.title}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-5 rounded-xl bg-help p-6 text-white lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-base leading-relaxed">
              <strong className="block font-display text-2xl font-normal uppercase leading-tight">Seeing the signs? Don&apos;t wait.</strong>
              Call 988 any time, for yourself or someone else. Veterans, press 1 or text 838255. In immediate danger, call{" "}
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
          <p className="mt-4 text-sm">
            <Link href="/advocacy" className={textLink}>
              Worried about someone? A handful of things anyone can do &rarr;
            </Link>
          </p>
        </Container>
      </section>

      {/* 4. Secondary: why 22. */}
      <section aria-labelledby="why22-h" className="bg-jet py-16 text-white sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div id="why-22" className="scroll-mt-28 lg:col-span-7">
            <p className="label-caps mb-3 property-eyebrow-dark">Why 22?</p>
            <h2 id="why22-h" className="text-balance font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none">
              {why22.heading}
            </h2>
            <div className="mt-6 space-y-4">
              {why22.body.map((paragraph, i) => (
                <p key={paragraph} className={cn("text-lg leading-relaxed", i === why22.body.length - 1 ? "font-semibold text-white" : "text-mist")}>
                  {paragraph}
                </p>
              ))}
            </div>
            <Link href="/press#the-mark" className="mt-6 inline-flex font-bold text-white underline underline-offset-4 hover:text-gold">
              What the mark means &rarr;
            </Link>
          </div>
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <Image
              src="/brand/because-22-white.webp"
              alt="Because 22 does not equal 0"
              width={1600}
              height={1014}
              sizes="(min-width: 1024px) 400px, 70vw"
              className="h-auto w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px]"
            />
          </div>
        </Container>
      </section>

      {/* 5. Secondary: the founder's story. */}
      <section id="founders-story" aria-label="The founder's story" className="scroll-mt-28 bg-white py-16 sm:py-20">
        <span id="my-story" aria-hidden="true" className="block scroll-mt-28" />
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <SectionHeading size="secondary" eyebrow="The Founder's Story" title={`Why ${SITE_NAME} Exists`} />
            <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-xl">
              <Image src="/about/afghan-2.jpg" alt="Cody Hitson during his 2011 deployment to Afghanistan" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover object-top" />
            </div>
            <p className="text-base font-semibold text-navy">
              {ABOUT_CONTENT.name}
              <span className="block text-sm font-normal text-muted">{ABOUT_CONTENT.tagline}</span>
            </p>
            <a href="https://news.va.gov/91792/veteranoftheday-navy-veteran-cody-hitson/" target="_blank" rel="noopener noreferrer" className={textLink}>
              Featured as the VA&apos;s #VeteranOfTheDay<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="flex flex-col gap-10 lg:col-span-8">
            <ol className="grid gap-10 sm:grid-cols-2">
              <StoryChapter number="01" label="Service" heading={myStory.heading} paragraphs={myStory.body} />
              <StoryChapter number="02" label="After" heading={after.heading} paragraphs={after.body} />
              <StoryChapter number="03" label="Turning point" heading={mightyOaks.heading} paragraphs={[...mightyOaks.body, ...testimony.body]} />
              <StoryChapter number="04" label={SITE_NAME} heading={theIdea.heading} paragraphs={theIdea.body} />
            </ol>
            {testimony.pullQuote && (
              <blockquote className="rounded-xl border-l-4 border-navy bg-off-white p-6 sm:p-8">
                <p className="font-display text-[clamp(20px,2.2vw,26px)] italic leading-snug text-navy">&ldquo;{testimony.pullQuote.text}&rdquo;</p>
                <footer className="mt-3 text-sm font-bold uppercase tracking-[0.12em] text-steel">{testimony.pullQuote.attribution}</footer>
              </blockquote>
            )}
          </div>
        </Container>
      </section>

      {/* 6. Secondary: proof. */}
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
              <h2 id="mission-proof" className="text-balance font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none text-navy">
                Where the Mission Stands
              </h2>
              <dl className="mt-8 border-t border-line">
                {proof.map((stat) => (
                  <div key={stat.label} className="grid gap-x-8 border-b border-line py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:items-center">
                    <dd className="font-display text-5xl tabular-nums leading-none text-impact">{stat.value}</dd>
                    <dt className="mt-2 text-lg font-bold text-navy sm:mt-0">{stat.label}</dt>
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

      {/* 7. Supporting: how we work, and what we are not. */}
      <section id="how-we-work" className="scroll-mt-28 border-t border-line bg-white py-14 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading size="supporting" eyebrow="For Clarity" title="How We Work" />
            <p className="mt-4 text-lg leading-relaxed text-copy">
              We don&apos;t duplicate good programs. We help people find them, and help those programs find more support.
            </p>
            <ul className="mt-6 flex flex-col gap-5">
              <li>
                <h3 className="font-display text-xl uppercase text-navy">Every resource is reviewed</h3>
                <p className="mt-1 text-base leading-relaxed text-copy">Submissions are checked for legitimacy and relevance before going live.</p>
                <Link href="/standards" className={cn("mt-1 inline-flex min-h-10 items-center", textLink)}>
                  How resources are reviewed &rarr;
                </Link>
              </li>
              <li>
                <h3 className="font-display text-xl uppercase text-navy">You search by need and by who you are</h3>
                <p className="mt-1 text-base leading-relaxed text-copy">Not sure where to start? Answer a few private questions. Nothing you enter is saved.</p>
                <div className="mt-1 flex flex-wrap gap-x-5">
                  <Link href="/resources" className={cn("inline-flex min-h-10 items-center", textLink)}>
                    Search the directory &rarr;
                  </Link>
                  <Link href="/resources/guide" className={cn("inline-flex min-h-10 items-center", textLink)}>
                    Help me figure it out &rarr;
                  </Link>
                </div>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <h3 className="label-caps text-xs text-steel">What we are not</h3>
            <ul className="mt-3 border-t border-line">
              {WHAT_WE_ARE_NOT.map((item) => (
                <li key={item.title} className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-2 sm:items-center">
                  <h4 className="font-display text-lg uppercase leading-tight text-navy">{item.title}</h4>
                  <p className="text-base leading-relaxed text-copy">
                    {item.body}{" "}
                    {item.link && (
                      <Link href={item.link.href} className={textLink}>
                        {item.link.label} &rarr;
                      </Link>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 8. Supporting: where it's going, and every next step. */}
      <section id="mission-going" aria-labelledby="going-h" className="scroll-mt-28 bg-navy py-14 text-white sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="label-caps mb-3 property-eyebrow-dark">What&apos;s Next</p>
            <h2 id="going-h" className="text-balance font-display text-[clamp(26px,2.6vw,32px)] uppercase leading-none">{missionGoing.heading}</h2>
            <div className="mt-5 space-y-4">
              {missionGoing.body.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-mist">{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-xl bg-white p-6 text-navy sm:p-8 lg:col-span-5">
            <h3 className="font-display text-[26px] uppercase leading-none">Be Part of It</h3>
            <Link href="/founding-team" className={cn(btn, "border-olive bg-olive text-white hover:bg-olive-dark")}>
              Join the Founding Team <ArrowRight size={16} aria-hidden />
            </Link>
            <Link href="/volunteer" className={cn(btn, "border-navy bg-white text-navy hover:bg-paper")}>
              Volunteer
            </Link>
            <Link href="/donate" className={cn(btn, "border-navy bg-white text-navy hover:bg-paper")}>
              Donate
            </Link>
            <p className="mt-2 border-t border-line pt-4 text-sm font-semibold">
              Need support?{" "}
              <Link href="/resources" className="text-help underline underline-offset-2 hover:text-help-dark">Find resources</Link>
              {" · "}
              <Link href="/crisis" className="text-help underline underline-offset-2 hover:text-help-dark">Need help now</Link>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
