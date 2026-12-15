import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { CTAButton } from "@/components/shared/cta-button";
import { RevealGrid, RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { EmailSignupForm } from "@/components/forms/email-signup-form";
import { EqualizerBars } from "@/components/live/equalizer-bars";
import { StageLoopVideo } from "@/components/live/stage-loop-video";
import { TicketStub, type TicketStubProps } from "@/components/live/ticket-stub";
import { getFundraisingImpactStats } from "@/lib/data/fundraising-impact";
import { getPublishedLiveEvents } from "@/lib/data/live-events";
import {
  FLAGSHIP_CONCERT,
  LIVE_CAMPAIGN_DESCRIPTION,
  LIVE_CAMPAIGN_TAGLINE,
  LIVE_CONTRIBUTION_METHODS,
  LIVE_FUNDS_DISCLOSURE,
  LIVE_JOIN_PATHS,
  LIVE_MARQUEE_PHRASES,
  LIVE_PILLARS,
  LIVE_SIGNOFF,
  LIVE_STATUS_AS_OF,
  LIVE_STATUS_ITEMS,
  LIVE_VISION,
  UPCOMING_LIVE_PERFORMERS,
} from "@/lib/content/live-campaign";
import { HAS_LISTED_AUCTION_ITEMS } from "@/lib/content/live-auction";
import { CONTACT_EMAIL, LIVE_CAMPAIGN_NAME, LIVE_CAMPAIGN_URL, MISSION_NAME, SITE_URL, LIVE_CAMPAIGN_PATH } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/json-ld";

export const metadata = pageMetadata({
  title: `${LIVE_CAMPAIGN_NAME} | ${LIVE_CAMPAIGN_TAGLINE}`,
  description: LIVE_CAMPAIGN_DESCRIPTION,
  canonical: LIVE_CAMPAIGN_PATH,
});

const BREADCRUMB_JSON_LD = breadcrumbJsonLd([{ name: LIVE_CAMPAIGN_NAME, url: LIVE_CAMPAIGN_URL }]);

const SHORT_DATE = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

const ARTIST_MAILTO = CONTACT_EMAIL
  ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${LIVE_CAMPAIGN_NAME} — Artist interest`)}`
  : null;

const STORY_MAILTO = CONTACT_EMAIL
  ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${LIVE_CAMPAIGN_NAME} — I would like to share my story`)}`
  : null;

/**
 * Published DB shows first (they carry dates and ticket links), then the
 * flagship concert until it has its own show row, then any confirmed performer from live-campaign.ts that doesn't have a show row yet — matched by name in the show title, so a performer stops being
 * listed separately the moment their show is published.
 */
async function getShowStubs(): Promise<TicketStubProps[]> {
  const events = await getPublishedLiveEvents();
  const eventTitles = events.map((event) => event.title.toLowerCase());
  const unscheduled = UPCOMING_LIVE_PERFORMERS.filter(
    (performer) => !eventTitles.some((title) => title.includes(performer.name.toLowerCase())),
  );

  const stubs: Omit<TicketStubProps, "number">[] = [
    ...events.map((event) => ({
      dateLabel: event.starts_at ? SHORT_DATE.format(new Date(event.starts_at)) : "Date TBA",
      headliner: event.title,
      detail:
        [event.venue_name, event.venue_city, event.venue_state].filter(Boolean).join(", ") ||
        event.tagline ||
        undefined,
      action: event.ticket_url ? { label: "Get tickets", href: event.ticket_url, external: true } : undefined,
      detailHref: `${LIVE_CAMPAIGN_PATH}/${event.slug}`,
    })),
    ...(FLAGSHIP_CONCERT.announced
      ? []
      : [{ dateLabel: FLAGSHIP_CONCERT.dateLabel, headliner: FLAGSHIP_CONCERT.headliner, detail: FLAGSHIP_CONCERT.detail }]),
    ...unscheduled.map((performer) => ({
      dateLabel: "Date TBA",
      headliner: performer.name,
      detail: performer.format,
      action: performer.registrationUrl
        ? { label: "Register", href: performer.registrationUrl, external: true }
        : undefined,
    })),
  ];

  return stubs.map((stub, i) => ({ ...stub, number: `Show ${String(i + 1).padStart(2, "0")}` }));
}

export default async function LiveCampaignPage() {
  const [shows, fundraisingStats] = await Promise.all([getShowStubs(), getFundraisingImpactStats()]);
  const { amountRaised, fundraisingGoal } = fundraisingStats;
  const percentRaised = fundraisingGoal > 0 ? Math.min(100, (amountRaised / fundraisingGoal) * 100) : 0;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(BREADCRUMB_JSON_LD)} />

      {/* Hero — the identity banner. */}
      <section className="relative overflow-hidden">
        <Image src="/brand/hero-topo.webp" alt="" fill priority sizes="100vw" className="pointer-events-none object-cover" />
        <Image
          src="/brand/hero-paint-left.webp"
          alt=""
          width={760}
          height={900}
          className="pointer-events-none absolute left-0 top-0 h-full w-auto opacity-35 md:opacity-100"
        />
        <Image
          src="/brand/hero-paint-right.webp"
          alt=""
          width={820}
          height={900}
          className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-35 md:opacity-100"
        />
        <Container className="relative flex max-w-[1080px] flex-col items-center gap-5 pb-20 pt-16 text-center sm:pb-22 sm:pt-18">
          {/* Type-only lockup until a STAGES mark exists (the old wordmark
              image spells "STAGES For the 22"). */}
          <h1 className="flex w-full flex-col items-center gap-1">
            <span className="text-worn font-brand text-[clamp(5rem,17vw,11.5rem)] uppercase leading-[0.9] text-live-red">
              Stages
            </span>
            <span className="font-display text-[clamp(1.75rem,4.4vw,3rem)] uppercase leading-none tracking-[0.12em]">
              For the 22
            </span>
          </h1>
          <EqualizerBars />
          <p className="max-w-[760px] text-[15px] font-bold uppercase tracking-[0.3em]">{LIVE_CAMPAIGN_TAGLINE}</p>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">
            {LIVE_PILLARS.join("  |  ")}
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <CTAButton href="#list" size="lg" magnetic>
              Get on the list
            </CTAButton>
            <CTAButton href="#join" size="lg" variant="secondary" className="bg-transparent">
              Get involved
            </CTAButton>
          </div>
        </Container>
      </section>

      {/* One stage — the concert scene and the show lineup. */}
      <section id="shows" aria-labelledby="shows-heading" className="relative scroll-mt-24 overflow-hidden bg-live-stage text-white">
        {/* Concert-footage loop, bottom-anchored so the crowd stays in frame
            however tall the lineup grows. The gradient darkens the top, where
            the heading and copy sit, and lets the lights and crowd read at the
            bottom. */}
        <StageLoopVideo className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-live-stage/85 via-live-stage/55 to-live-stage/10"
        />
        <Container className="relative z-10 flex flex-col gap-11 pb-56 pt-section">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2
              id="shows-heading"
              className="text-worn font-brand text-[clamp(3.25rem,6.6vw,5.75rem)] uppercase leading-[1.02]"
            >
              <span className="block">One stage.</span>
              <span className="block">One community.</span>
              <span className="block">One mission.</span>
            </h2>
            <div className="flex max-w-[400px] flex-col gap-3.5">
              <div aria-hidden="true" className="flex h-1.5 gap-1.5">
                <span className="flex-1 bg-impact" />
                <span className="flex-1 bg-[#1e78c8]" />
                <span className="flex-1 bg-live-red" />
              </div>
              <p className="text-[#cfcfcf]">
                Our inaugural flagship benefit concert is targeted for April 2027 in Huntsville, Alabama, with an
                audience goal of more than 5,000. The venue, date, and lineup will be announced here first.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            {shows.map((show) => (
              <TicketStub key={show.number} {...show} />
            ))}
          </div>

          <Link href={`${LIVE_CAMPAIGN_PATH}/events`} className="self-start font-bold text-white underline underline-offset-4 hover:text-live-red">
            Every show &amp; performer &rarr;
          </Link>
        </Container>
      </section>

      {/* Marquee. The visible track is decorative; the sr-only line carries the words once. */}
      <div className="relative overflow-hidden bg-live-red py-4.5 text-white">
        <p className="sr-only">{LIVE_MARQUEE_PHRASES.join(". ")}.</p>
        <div aria-hidden="true" className="live-marquee gap-9 whitespace-nowrap font-display text-[38px] uppercase leading-none">
          {Array.from({ length: 4 }, (_, copy) =>
            LIVE_MARQUEE_PHRASES.map((phrase) => (
              <span key={`${copy}-${phrase}`} className="flex items-center gap-9">
                <span>{phrase}</span>
                <span className="text-jet">&#9733;</span>
              </span>
            )),
          )}
        </div>
      </div>

      {/* Where things stand — the initiative update. */}
      <section id="status" aria-labelledby="status-heading" className="scroll-mt-24 border-b-2 border-jet bg-white">
        <Container className="grid gap-x-16 gap-y-10 py-section lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col gap-4">
            <span className="label-caps text-live-red">Where things stand · {LIVE_STATUS_AS_OF}</span>
            <h2 id="status-heading" className="font-display text-[clamp(2.5rem,4.6vw,3.75rem)] uppercase leading-none">
              Taking shape.
            </h2>
            <p className="text-copy">{LIVE_VISION}</p>
            <p className="font-display text-2xl uppercase leading-tight">{LIVE_SIGNOFF}</p>
          </div>
          <div className="flex flex-col gap-4">
            <ul className="flex flex-col divide-y-2 divide-jet/10 border-y-2 border-jet">
              {LIVE_STATUS_ITEMS.map((item) => (
                <li key={item} className="flex gap-4 py-4">
                  <span aria-hidden="true" className="pt-0.5 text-live-red">&#9733;</span>
                  <span className="text-copy">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-copy">
              The final venue, date, and artist lineup have yet to be announced. We&apos;re welcoming inquiries from
              corporate sponsors, recording artists, community organizations, and individuals who want to help —{" "}
              <a href="#join" className="font-bold text-jet underline underline-offset-4 hover:text-live-red">
                see how to take part
              </a>
              .
            </p>
          </div>
        </Container>
      </section>

      {/* Where it goes. */}
      <section id="impact" aria-labelledby="impact-heading" className="scroll-mt-24">
        <Container className="flex flex-col gap-11 py-section">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-3.5">
              <span className="label-caps text-live-red">Where it goes</span>
              <h2 id="impact-heading" className="text-worn font-brand text-[clamp(3.25rem,6.6vw,5.75rem)] uppercase leading-none">
                <span className="text-outline">Invest in more</span>
                <br />
                than a show.
              </h2>
            </div>
            <p className="max-w-[420px] text-copy">
              Every part of {LIVE_CAMPAIGN_NAME} feeds {MISSION_NAME} — the shared goal behind every For The 22
              campaign.
            </p>
          </div>
          <div aria-hidden="true" className="h-1 border-y-2 border-jet" />
          <RevealGrid>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {LIVE_CONTRIBUTION_METHODS.map((method, i) => (
                <div key={method.label} className="flex flex-col gap-2.5 rounded-[4px] border-2 border-jet bg-white p-7">
                  <span aria-hidden="true" className="font-display text-[54px] leading-none text-live-red">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-[30px] uppercase leading-none">{method.label}</h3>
                  <p className="text-base text-copy">{method.description}</p>
                </div>
              ))}
            </div>
          </RevealGrid>
          <RevealOnScroll>
            <div className="flex flex-col gap-3.5 rounded-[4px] bg-jet px-7 py-8 text-white sm:px-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-3.5">
                  <span className="label-caps text-[#bdbdbd]">{MISSION_NAME}</span>
                  <span className="font-display text-[56px] leading-none text-gold tabular-nums">
                    {formatCurrency(amountRaised)}
                  </span>
                  <span className="text-[#cfcfcf]">raised</span>
                </div>
                <span className="label-caps text-[#bdbdbd]">Goal · {formatCurrency(fundraisingGoal)}</span>
              </div>
              <div
                role="progressbar"
                aria-label={`Funds raised toward ${formatCurrency(fundraisingGoal)}`}
                aria-valuemin={0}
                aria-valuemax={fundraisingGoal}
                aria-valuenow={amountRaised}
                className="h-3.5 overflow-hidden rounded-full bg-[#2a2a2a]"
              >
                <div className="h-full min-w-3.5 rounded-full bg-gold" style={{ width: `${percentRaised}%` }} />
              </div>
            </div>
          </RevealOnScroll>
          <p className="max-w-3xl text-sm text-copy">
            {LIVE_FUNDS_DISCLOSURE}{" "}
            <a href={`${SITE_URL}/beneficiaries`} className="font-bold text-jet underline underline-offset-4 hover:text-live-red">
              See the beneficiaries &rarr;
            </a>
          </p>
        </Container>
      </section>

      {/* Turn up — ways to take part in the series. */}
      <section id="join" aria-labelledby="join-heading" className="scroll-mt-24 border-y-2 border-jet bg-white">
        <Container className="flex flex-col gap-12 py-section">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 id="join-heading" className="text-worn font-brand text-[clamp(4rem,8vw,7.5rem)] uppercase leading-none">
              <span className="text-outline">Turn up</span>
            </h2>
            <p className="font-display text-[clamp(1.625rem,3vw,2.5rem)] uppercase leading-none">For those who served</p>
            <span aria-hidden="true" className="flex w-80 max-w-full items-center gap-3.5">
              <span className="h-[3px] flex-1 bg-jet" />
              <span className="text-[22px]">&#9733;</span>
              <span className="h-[3px] flex-1 bg-jet" />
            </span>
          </div>
          <RevealGrid>
            <div className={`grid gap-5 sm:grid-cols-2 ${HAS_LISTED_AUCTION_ITEMS ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {STORY_MAILTO && (
                <JoinCard
                  icon={
                    <svg aria-hidden="true" width="58" height="50" viewBox="0 0 116 100">
                      <rect x="5" y="20" width="76" height="62" rx="8" fill="#111111" />
                      <path d="M81 39 L111 25 V77 L81 63 Z" fill="#111111" />
                      <circle cx="43" cy="51" r="15" fill="#F2F1EC" />
                    </svg>
                  }
                  {...LIVE_JOIN_PATHS.storytellers}
                  href={STORY_MAILTO}
                  external
                  primary
                />
              )}
              {ARTIST_MAILTO && (
                <JoinCard
                  icon={
                    <svg aria-hidden="true" width="44" height="50" viewBox="0 0 100 112">
                      <path d="M50 4 C78 4 96 18 96 40 C96 70 66 96 50 108 C34 96 4 70 4 40 C4 18 22 4 50 4 Z" fill="#111111" />
                      <path d="M50 26 L56 44 L75 44 L60 55 L66 73 L50 62 L34 73 L40 55 L25 44 L44 44 Z" fill="#F2F1EC" />
                    </svg>
                  }
                  {...LIVE_JOIN_PATHS.artists}
                  href={ARTIST_MAILTO}
                  external
                />
              )}
              <JoinCard
                icon={
                  <svg aria-hidden="true" width="44" height="50" viewBox="0 0 100 112">
                    <path d="M50 8 L61 40 L95 40 L67 60 L78 94 L50 73 L22 94 L33 60 L5 40 L39 40 Z" fill="#111111" />
                  </svg>
                }
                {...LIVE_JOIN_PATHS.sponsors}
                href={`${SITE_URL}/network#partners`}
                external
              />
              {HAS_LISTED_AUCTION_ITEMS && (
              <JoinCard
                icon={
                  <svg aria-hidden="true" width="64" height="50" viewBox="0 0 128 100">
                    <path d="M6 14 H122 V38 A12 12 0 0 0 122 62 V86 H6 V62 A12 12 0 0 0 6 38 Z" fill="#111111" />
                    <text x="64" y="61" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize="30" fill="#F2F1EC">
                      BID
                    </text>
                  </svg>
                }
                {...LIVE_JOIN_PATHS.auction}
                href={`${LIVE_CAMPAIGN_PATH}/auction`}
              />
              )}
            </div>
          </RevealGrid>
        </Container>
      </section>

      {/* Remembrance. */}
      <section aria-labelledby="why-heading" className="bg-jet text-paper">
        <Container className="flex flex-wrap items-center gap-x-20 gap-y-10 py-section">
          <div className="min-w-0 flex-[1_1_360px]">
            <Image
              src="/brand/because-22-white.webp"
              alt="Because 22 does not equal 0"
              width={1600}
              height={1014}
              sizes="(min-width: 768px) 460px, 100vw"
              className="h-auto w-full max-w-[460px]"
            />
          </div>
          <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-4.5">
            <span className="label-caps text-[#8c8c8c]">Lives have value. Always.</span>
            <h2 id="why-heading" className="font-display text-[clamp(2.5rem,4.6vw,3.75rem)] uppercase leading-none">
              Every song is for someone.
            </h2>
            <p className="text-[#cfcfcf]">
              The 22 is a symbol of the veterans and first responders we&apos;ve lost. We play so the people still
              here know they&apos;re not alone — and so the organizations helping them can keep going.
            </p>
            <a href={`${SITE_URL}/about#why-black`} className="self-start font-bold text-white underline-offset-4 hover:underline">
              Why we wear black &rarr;
            </a>
          </div>
        </Container>
      </section>

      {/* Get on the list. */}
      <section id="list" aria-labelledby="list-heading" className="scroll-mt-24">
        <Container className="flex max-w-[820px] flex-col items-center gap-5 py-section text-center">
          <h2 id="list-heading" className="font-display text-[clamp(2.75rem,5vw,4.25rem)] uppercase leading-none">
            Get on the list.
          </h2>
          <p className="text-copy">
            First word on the venue, date, lineup, and tickets, along with For The 22&apos;s other updates.
          </p>
          <div className="mt-1.5 flex justify-center">
            <EmailSignupForm idleLabel="Count me in" />
          </div>
        </Container>
      </section>
    </>
  );
}

function JoinCard({
  icon,
  title,
  description,
  cta,
  href,
  external = false,
  primary = false,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  cta: string;
  href: string;
  external?: boolean;
  primary?: boolean;
}) {
  return (
    <div className="flex h-full flex-col gap-3.5 rounded-[4px] border-2 border-jet bg-paper p-8">
      {icon}
      <h3 className="font-display text-4xl uppercase leading-none">{title}</h3>
      <p className="flex-grow text-copy">{description}</p>
      <CTAButton href={href} external={external} size="lg" accent={primary ? "bronze" : "black"} className="self-start">
        {cta}
      </CTAButton>
    </div>
  );
}
