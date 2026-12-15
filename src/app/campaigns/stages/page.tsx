import Image from "next/image";
import Link from "next/link";
import { Gavel, Guitar, Handshake, Video, type LucideIcon } from "lucide-react";
import { Container } from "@/components/shared/container";
import { CTAButton } from "@/components/shared/cta-button";
import { RevealGrid, RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { EmailSignupForm } from "@/components/forms/email-signup-form";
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
  LIVE_HERO_INTRO,
  LIVE_JOIN_PATHS,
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
  image: "/og-stages.png",
});

const BREADCRUMB_JSON_LD = breadcrumbJsonLd([{ name: LIVE_CAMPAIGN_NAME, url: LIVE_CAMPAIGN_URL }]);

/** One headline treatment for every section, one for every card. */
const SECTION_HEADING = "text-balance font-display text-[clamp(2.25rem,4.6vw,3.75rem)] uppercase leading-[1.08]";
const CARD_HEADING = "font-display text-[1.75rem] uppercase leading-tight";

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

      {/* Hero — logo and the essentials over the concert loop.
          logo-transparent.webp is brand/stages-logo-source.png with the
          backdrop removed and its glow faded out before the image edge, so it
          can sit on footage. Re-export it that way if the art changes. */}
      <section className="relative isolate overflow-hidden bg-live-stage text-white">
        <StageLoopVideo className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-bottom" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-live-stage/90 via-live-stage/70 to-live-stage/60"
        />
        <Container className="grid items-center gap-x-12 gap-y-8 pb-14 pt-8 lg:min-h-[560px] lg:grid-cols-2 lg:py-16">
          <h1 className="lg:order-last">
            <Image
              src="/brand/stages/logo-transparent.webp"
              alt={LIVE_CAMPAIGN_NAME}
              width={1200}
              height={800}
              priority
              sizes="(min-width: 1024px) 50vw, 94vw"
              className="mx-auto h-auto w-full max-w-[440px] lg:max-w-[680px]"
            />
          </h1>
          <div className="flex flex-col items-start gap-6">
            <p className="text-balance font-display text-[clamp(2.25rem,4.2vw,4rem)] uppercase leading-[1.08]">
              {LIVE_CAMPAIGN_TAGLINE}
            </p>
            <p className="max-w-[52ch] text-lg text-[#d6d6d6]">{LIVE_HERO_INTRO}</p>
            <div className="flex flex-wrap gap-3">
              <CTAButton href="#list" size="lg">
                Get on the list
              </CTAButton>
              <CTAButton href="#join" size="lg" variant="secondary" tone="dark">
                Get involved
              </CTAButton>
            </div>
          </div>
        </Container>
        {!FLAGSHIP_CONCERT.announced && (
          <div className="border-t border-white/15 bg-live-stage/80">
            <Container>
              <dl className="grid gap-x-12 gap-y-5 py-6 sm:grid-cols-3">
                {FLAGSHIP_CONCERT.facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-1">
                    <dt className="text-sm text-[#b5b5b5]">{fact.label}</dt>
                    <dd className="text-lg font-bold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Container>
          </div>
        )}
      </section>

      {/* The show lineup. */}
      <section id="shows" aria-labelledby="shows-heading" className="scroll-mt-24 border-t border-white/15 bg-live-stage text-white">
        <Container className="flex flex-col gap-10 py-section">
          <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.4fr_1fr]">
            <h2 id="shows-heading" className={SECTION_HEADING}>
              <span className="block">One stage. One community.</span>
              <span className="block">One mission.</span>
            </h2>
            <p className="max-w-[52ch] text-[#cfcfcf]">
              The venue, date, and lineup for our flagship concert will be announced here first.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {shows.map((show) => (
              <TicketStub key={show.number} {...show} />
            ))}
          </div>

          <Link href={`${LIVE_CAMPAIGN_PATH}/events`} className="self-start font-bold text-white underline underline-offset-4 hover:text-[#cfcfcf]">
            See every show and performer
          </Link>
        </Container>
      </section>

      {/* Where things stand — the initiative update. */}
      <section id="status" aria-labelledby="status-heading" className="scroll-mt-24 bg-white">
        <Container className="grid gap-x-16 gap-y-10 py-section lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col gap-4">
            <h2 id="status-heading" className={SECTION_HEADING}>
              Taking shape
            </h2>
            <p className="text-sm font-semibold text-muted">Updated {LIVE_STATUS_AS_OF}</p>
            <p className="text-copy">{LIVE_VISION}</p>
            <p className="font-display text-2xl uppercase leading-tight">{LIVE_SIGNOFF}</p>
          </div>
          <div className="flex flex-col gap-4">
            <ul className="flex flex-col divide-y divide-line border-y border-line">
              {LIVE_STATUS_ITEMS.map((item) => (
                <li key={item} className="flex gap-4 py-4">
                  <span aria-hidden="true" className="text-live-red">&#9733;</span>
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
      <section id="impact" aria-labelledby="impact-heading" className="scroll-mt-24 bg-paper">
        <Container className="flex flex-col gap-10 py-section">
          <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.4fr_1fr]">
            <h2 id="impact-heading" className={SECTION_HEADING}>
              Invest in more than a show
            </h2>
            <p className="max-w-[52ch] text-copy">
              Every part of {LIVE_CAMPAIGN_NAME} feeds {MISSION_NAME} — the shared goal behind every For The 22
              campaign.
            </p>
          </div>
          <RevealGrid>
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {LIVE_CONTRIBUTION_METHODS.map((method) => (
                <div key={method.label} className="flex flex-col gap-2 border-t-2 border-jet pt-5">
                  <h3 className={CARD_HEADING}>{method.label}</h3>
                  <p className="text-copy">{method.description}</p>
                </div>
              ))}
            </div>
          </RevealGrid>
          <RevealOnScroll>
            <div className="flex flex-col gap-3.5 rounded-[4px] bg-jet px-7 py-8 text-white sm:px-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                  <span className="font-display text-[56px] leading-none text-gold tabular-nums">
                    {formatCurrency(amountRaised)}
                  </span>
                  <span className="text-[#cfcfcf]">raised for {MISSION_NAME}</span>
                </div>
                <span className="text-[#cfcfcf]">Goal: {formatCurrency(fundraisingGoal)}</span>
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
              See the beneficiaries
            </a>
          </p>
        </Container>
      </section>

      {/* Ways to take part in the series. */}
      <section id="join" aria-labelledby="join-heading" className="scroll-mt-24 bg-white">
        <Container className="flex flex-col gap-10 py-section">
          <h2 id="join-heading" className={SECTION_HEADING}>
            Turn up for those who serve
          </h2>
          <RevealGrid>
            <div className={`grid gap-5 sm:grid-cols-2 ${HAS_LISTED_AUCTION_ITEMS ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
              {STORY_MAILTO && <JoinCard icon={Video} {...LIVE_JOIN_PATHS.storytellers} href={STORY_MAILTO} />}
              {ARTIST_MAILTO && <JoinCard icon={Guitar} {...LIVE_JOIN_PATHS.artists} href={ARTIST_MAILTO} />}
              <JoinCard icon={Handshake} {...LIVE_JOIN_PATHS.sponsors} href={`${SITE_URL}/network#partners`} />
              {HAS_LISTED_AUCTION_ITEMS && (
                <JoinCard icon={Gavel} {...LIVE_JOIN_PATHS.auction} href={`${LIVE_CAMPAIGN_PATH}/auction`} />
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
            <h2 id="why-heading" className={SECTION_HEADING}>
              Every song is for someone
            </h2>
            <p className="max-w-[65ch] text-[#cfcfcf]">
              Lives have value. Always. The 22 is a symbol of the veterans and first responders we&apos;ve lost. We play so the people still
              here know they&apos;re not alone — and so the organizations helping them can keep going.
            </p>
            <a href={`${SITE_URL}/about#why-black`} className="self-start font-bold text-white underline underline-offset-4 hover:text-[#cfcfcf]">
              Why we wear black
            </a>
          </div>
        </Container>
      </section>

      {/* Get on the list. */}
      <section id="list" aria-labelledby="list-heading" className="scroll-mt-24 bg-paper">
        <Container className="flex max-w-[min(94vw,820px)] flex-col items-center gap-5 py-section text-center">
          <h2 id="list-heading" className={SECTION_HEADING}>
            Get on the list
          </h2>
          <p className="text-copy">
            First word on the venue, date, lineup, and tickets, along with For The 22&apos;s other updates.
          </p>
          <div className="mt-1.5 flex w-full justify-center text-left">
            <EmailSignupForm idleLabel="Count me in" />
          </div>
        </Container>
      </section>
    </>
  );
}

function JoinCard({
  icon: Icon,
  title,
  description,
  cta,
  href,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  cta: string;
  href: string;
}) {
  return (
    <div className="flex h-full flex-col gap-3.5 rounded-[4px] border border-line bg-paper p-7">
      <Icon aria-hidden="true" className="h-8 w-8 text-live-red" strokeWidth={1.75} />
      <h3 className={CARD_HEADING}>{title}</h3>
      <p className="flex-grow text-copy">{description}</p>
      <CTAButton href={href} accent="black" className="mt-2 self-start">
        {cta}
      </CTAButton>
    </div>
  );
}
