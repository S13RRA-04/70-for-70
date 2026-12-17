import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LifeBuoy } from "lucide-react";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { MarkDiagram } from "@/components/about/mark-diagram";
import { ABOUT_CONTENT, WHY_22_MEANING, findAboutSubsection } from "@/lib/content/about";
import { CAMPAIGN_STATUS_LABELS, MOVEMENT_CAMPAIGNS, SITE_NAME, isCurrentCampaign } from "@/lib/constants";
import { getMissionMetrics } from "@/lib/data/mission-metrics";
import { getPartners } from "@/lib/data/partners";
import { PILLAR_WORK } from "@/lib/content/pillar-work";
import { FOUNDER_PERSON_JSON_LD, jsonLdScriptProps } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { PILLAR_BORDER, PILLAR_TEXT } from "@/lib/pillars";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "About",
  description: `What ${SITE_NAME} does, why 22, and how one Navy veteran's search for help became a mission to connect veterans, first responders, and their families with trusted support.`,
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
const whyBlack = findAboutSubsection("why-black")!;
const missionGoing = findAboutSubsection("mission-going")!;

const count = new Intl.NumberFormat("en-US");
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const sectionHeading = "font-display text-[clamp(30px,3.6vw,46px)] uppercase leading-none text-navy";
const eyebrow = "label-caps text-xs text-steel";
const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 px-6 text-[15px] font-bold";

/** One chapter of the founder's story: the first paragraph shows, the rest expands. */
function StoryChapter({ number, label, heading, paragraphs }: { number: string; label: string; heading: string; paragraphs: readonly string[] }) {
  const [lead, ...rest] = paragraphs;
  return (
    <li className="relative pl-10 sm:pl-14">
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-navy bg-paper font-display text-sm text-navy sm:h-10 sm:w-10 sm:text-base"
      >
        {number}
      </span>
      <p className="label-caps text-xs text-steel">{label}</p>
      <h3 className="mt-1 font-display text-[clamp(24px,2.6vw,32px)] uppercase leading-none text-navy">{heading}</h3>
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
  const [metrics, beneficiaries] = await Promise.all([getMissionMetrics(), getPartners()]);
  const beneficiaryNames = beneficiaries.map((partner) => partner.name);
  const fundingLine =
    beneficiaryNames.length > 0
      ? ` And it raises money for ${beneficiaryNames.join(" and ")}${
          metrics.totalRaised !== null && metrics.fundraisingGoal ? `: ${usd.format(metrics.totalRaised)} so far toward ${usd.format(metrics.fundraisingGoal)}` : ""
        }.`
      : " And it raises money for the nonprofits doing the work.";
  const shortVersion = [
    {
      question: "What it is",
      answer: `An independent, veteran-founded initiative started by ${ABOUT_CONTENT.name}, a Navy veteran. It isn't a registered nonprofit and doesn't take donations: gifts go straight to the nonprofits it supports, through their own donation platforms.`,
      link: { label: "Read the founder's story", href: "#founders-story" },
    },
    {
      question: "What it does",
      answer: `Three things. It connects people to ${metrics.resources !== null ? `${count.format(metrics.resources)} reviewed programs` : "reviewed programs"} and crisis support. It mobilizes communities through campaigns and initiatives.${fundingLine}`,
      link: { label: "See what we're doing", href: "#what-we-do" },
    },
    {
      question: "Why it exists",
      answer: `Finding the right help at the right time is hard. ${ABOUT_CONTENT.name.split(" ")[0]} learned that firsthand after coming home from Afghanistan. Good programs already exist; ${SITE_NAME} helps people find them, and helps those programs find more support.`,
      link: { label: "Why 22?", href: "#why-22" },
    },
  ];
  const campaigns = MOVEMENT_CAMPAIGNS.filter((c) => c.url && (isCurrentCampaign(c) || c.status === "complete"));
  const stats = [
    metrics.resources !== null && { value: count.format(metrics.resources), label: "reviewed programs in the directory" },
    metrics.totalRaised !== null && {
      value: usd.format(metrics.totalRaised),
      label: metrics.fundraisingGoal ? `raised toward ${usd.format(metrics.fundraisingGoal)}` : "raised",
    },
    metrics.beneficiaries !== null && { value: String(metrics.beneficiaries), label: metrics.beneficiaries === 1 ? "nonprofit funded" : "nonprofits funded" },
  ].filter((stat): stat is { value: string; label: string } => Boolean(stat));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(ABOUT_PERSON_JSON_LD)} />

      {/* 1. Who we are */}
      <PageHero
        title={`About ${SITE_NAME}`}
        description={
          <>
            {SITE_NAME} is an independent, veteran-founded initiative. It helps veterans, first responders, and their families find
            trusted support, and rallies communities to fund the nonprofits already doing that work.
          </>
        }
        aside={
          stats.length > 0 ? (
            <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-white px-6 py-5">
                  <dd className="font-display text-[44px] leading-none text-navy">{stat.value}</dd>
                  <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
                </div>
              ))}
            </dl>
          ) : undefined
        }
      >
        <p className="max-w-xl border-l-4 border-gold pl-4 text-base leading-relaxed text-navy">
          <strong>The name:</strong> {WHY_22_MEANING.short}{" "}
          <a href="#why-22" className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
            Why 22?
          </a>
        </p>
        <p className="mt-4 label-caps text-steel">Connection · Mobilization · Impact · Because 22 ≠ 0</p>
      </PageHero>

      {/* 2. The short version: what it is, what it does, why it exists */}
      <section aria-labelledby="short-h" className="border-y border-line bg-white py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>The short version</p>
            <h2 id="short-h" className={sectionHeading}>{SITE_NAME} in three answers</h2>
          </div>
          <ol className="grid gap-5 md:grid-cols-3">
            {shortVersion.map((item, index) => (
              <li key={item.question} className="flex flex-col gap-3 rounded-xl border border-line bg-paper p-7">
                <span aria-hidden="true" className="font-display text-[44px] leading-none text-navy/25">
                  0{index + 1}
                </span>
                <h3 className="font-display text-[28px] uppercase leading-none text-navy">{item.question}</h3>
                <p className="text-base leading-relaxed text-copy">{item.answer}</p>
                <a href={item.link.href} className="mt-auto pt-2 text-sm font-bold text-help underline underline-offset-2 hover:text-help-dark">
                  {item.link.label}
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 3. What we're doing: the three pillars in practice, then every campaign and initiative */}
      <section id="what-we-do" aria-labelledby="what-h" className="scroll-mt-28 py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>What we&apos;re doing</p>
            <h2 id="what-h" className={sectionHeading}>Connection. Mobilization. Impact.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {PILLAR_WORK.map((item) => (
              <article key={item.id} className={cn("flex flex-col gap-3 rounded-xl border border-t-4 border-line bg-white p-7", PILLAR_BORDER[item.id])}>
                <p className={cn("label-caps text-xs", PILLAR_TEXT[item.id])}>{item.pillar}</p>
                <h3 className="font-display text-[28px] uppercase leading-none text-navy">{item.title}</h3>
                <p className="text-base leading-relaxed text-copy">{item.body}</p>
                <ul className="mt-auto flex flex-col gap-1.5 border-t border-line pt-4 text-[15px]">
                  {item.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="font-semibold text-navy hover:text-help hover:underline">
                        {link.label} <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-navy">Campaigns &amp; initiatives</h3>
              <Link href="/campaigns" className="text-sm font-bold text-navy hover:text-help hover:underline">
                See them all →
              </Link>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {campaigns.map((campaign) => {
                const sameSite = campaign.url!.startsWith("/");
                const label = campaign.kind === "initiative" ? "Initiative" : "Campaign";
                const content = (
                  <>
                    <span className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.08em]">
                      <span className="text-olive">{label}</span>
                      <span className="text-muted">· {CAMPAIGN_STATUS_LABELS[campaign.status]}</span>
                    </span>
                    <span className="font-display text-[22px] uppercase leading-tight text-navy group-hover:text-help">{campaign.name}</span>
                    <span className="text-sm text-muted">{campaign.type}</span>
                  </>
                );
                const cls = "group flex h-full flex-col gap-1.5 rounded-lg border border-line bg-white p-5 hover:border-navy";
                return (
                  <li key={campaign.id}>
                    {sameSite ? (
                      <Link href={campaign.url!} className={cls}>{content}</Link>
                    ) : (
                      <a href={campaign.url} className={cls}>{content}</a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </section>

      {/* 4. Why it exists: Why 22 */}
      <section aria-labelledby="why22-h" className="bg-navy py-16 text-white sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr_1fr] lg:items-start">
          <p aria-hidden="true" className="font-display text-[8rem] leading-none text-gold sm:text-[10rem]">22</p>
          <div id="why-22" className="scroll-mt-28">
            <p className="label-caps mb-3 text-xs text-gold">Why it exists</p>
            <h2 id="why22-h" className="font-display text-[clamp(30px,3.6vw,46px)] uppercase leading-none">{why22.heading}</h2>
            <p className="mt-5 text-xl font-semibold leading-snug text-white">{WHY_22_MEANING.short}</p>
            <p className="mt-2 text-base leading-relaxed text-mist">{WHY_22_MEANING.source}</p>
            <p className="mt-4 border-l-4 border-gold pl-4 font-display text-[clamp(20px,2.2vw,26px)] uppercase leading-tight text-gold">
              {WHY_22_MEANING.zero}
            </p>
            <div className="mt-6 space-y-4">
              {why22.body.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-mist">{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-white/20 p-6">
            <p className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.16em] text-white">
              <LifeBuoy className="h-5 w-5" aria-hidden="true" /> Need help now?
            </p>
            <p className="mt-3 text-sm leading-relaxed text-mist">
              If you or someone you know is in crisis, call or text 988 (veterans press 1). {SITE_NAME} isn&apos;t a crisis service; we
              connect you with people equipped to help.
            </p>
            <Link href="/crisis" className="mt-4 inline-flex text-sm font-bold text-white underline underline-offset-4 hover:text-gold">
              Get crisis support →
            </Link>
          </div>
        </Container>
      </section>

      {/* 5. Founder's story */}
      <section id="founders-story" aria-labelledby="story-h" className="scroll-mt-28 py-16 sm:py-20">
        <span id="my-story" aria-hidden="true" className="block scroll-mt-28" />
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
            <p className={eyebrow}>The founder&apos;s story</p>
            <h2 id="story-h" className={sectionHeading}>Why {SITE_NAME} exists</h2>
            <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-xl">
              <Image src="/about/afghan-2.jpg" alt="Cody Hitson during his 2011 deployment to Afghanistan" fill sizes="(min-width: 1024px) 360px, 100vw" className="object-cover object-top" />
            </div>
            <p className="text-base font-semibold text-navy">
              {ABOUT_CONTENT.name}
              <span className="block text-sm font-normal text-muted">{ABOUT_CONTENT.tagline}</span>
            </p>
            <a
              href="https://news.va.gov/91792/veteranoftheday-navy-veteran-cody-hitson/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-help underline underline-offset-2 hover:text-help-dark"
            >
              Featured as the VA&apos;s #VeteranOfTheDay<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <div className="flex flex-col gap-10">
            <ol className="flex flex-col gap-10 border-l-2 border-line pl-0 [&>li]:-ml-[17px] sm:[&>li]:-ml-[21px]">
              <StoryChapter number="01" label="Service" heading={myStory.heading} paragraphs={myStory.body} />
              <StoryChapter number="02" label="After" heading={after.heading} paragraphs={after.body} />
              <StoryChapter number="03" label="Turning point" heading={mightyOaks.heading} paragraphs={[...mightyOaks.body, ...testimony.body]} />
              <StoryChapter number="04" label={SITE_NAME} heading={theIdea.heading} paragraphs={theIdea.body} />
            </ol>
            {testimony.pullQuote && (
              <blockquote className="rounded-xl border-l-4 border-navy bg-white p-6 sm:p-8">
                <p className="font-display text-[clamp(20px,2.2vw,26px)] italic leading-snug text-navy">&ldquo;{testimony.pullQuote.text}&rdquo;</p>
                <footer className="mt-3 text-sm font-bold uppercase tracking-[0.12em] text-steel">{testimony.pullQuote.attribution}</footer>
              </blockquote>
            )}
          </div>
        </Container>
      </section>

      {/* 6. Why black */}
      <section id="why-black" aria-labelledby="black-h" className="scroll-mt-28 bg-jet py-20 text-white sm:py-28">
        <Container className="mx-auto max-w-2xl text-center">
          <h2 id="black-h" className="font-display text-6xl uppercase leading-none sm:text-8xl">Black.</h2>
          <p className="mt-4 font-display text-xl uppercase text-gold sm:text-2xl">Because 22 &ne; 0.</p>
          <div className="mx-auto mt-8 max-w-md space-y-3">
            {whyBlack.body.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-white/75">{paragraph}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. The mark */}
      <section id="the-mark" aria-labelledby="mark-h" className="scroll-mt-28 border-b border-line bg-white py-16 sm:py-20">
        <Container>
          <p className={eyebrow}>The mark</p>
          <h2 id="mark-h" className={cn(sectionHeading, "mt-3")}>Nothing in the mark is decorative</h2>
          {/* The diagram's top and bottom callouts hang outside its box, so it needs room on both sides. */}
          <div className="mb-10 mt-10 lg:mb-20 lg:mt-20">
            <MarkDiagram />
          </div>
          <p className="text-center text-sm">
            <Link href="/press#brand-colors" className="font-bold text-help hover:text-help-dark hover:underline">
              See the full color breakdown →
            </Link>
          </p>
        </Container>
      </section>

      {/* 8. Where it's going, and how to be part of it */}
      <section id="mission-going" aria-labelledby="going-h" className="scroll-mt-28 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <p className={eyebrow}>What&apos;s next</p>
            <h2 id="going-h" className={cn(sectionHeading, "mt-3")}>{missionGoing.heading}</h2>
            <div className="mt-5 space-y-4">
              {missionGoing.body.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-copy">{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-xl border border-line bg-white p-6 sm:p-8">
            <h3 className="font-display text-[26px] uppercase leading-none text-navy">Be part of it</h3>
            <Link href="/founding-team" className={cn(btn, "border-olive bg-olive text-white hover:bg-olive-dark")}>
              Join the Founding Team <ArrowRight size={16} aria-hidden />
            </Link>
            <Link href="/volunteer" className={cn(btn, "border-navy bg-white text-navy hover:bg-paper")}>
              Volunteer
            </Link>
            <Link href="/donate" className={cn(btn, "border-navy bg-white text-navy hover:bg-paper")}>
              Donate
            </Link>
            <Link href="/resources" className="mt-1 text-center text-sm font-bold text-help underline underline-offset-2 hover:text-help-dark">
              Looking for support? Find resources
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
