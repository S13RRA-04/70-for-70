import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { EmptyState } from "@/components/shared/empty-state";
import { RevealGrid } from "@/components/shared/reveal-on-scroll";
import { getPublishedLiveEvents } from "@/lib/data/live-events";
import { formatDateLong } from "@/lib/utils";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/json-ld";
import { LIVE_CAMPAIGN_NAME, LIVE_CAMPAIGN_URL, LIVE_CAMPAIGN_PATH } from "@/lib/constants";
import { UPCOMING_LIVE_PERFORMERS } from "@/lib/content/live-campaign";
import { CTAButton } from "@/components/shared/cta-button";

// generateMetadata (not a static `metadata` export) so this can share the
// soonest upcoming show's own hero image instead of always falling back to
// the one generic campaign-wide social image.
export async function generateMetadata(): Promise<Metadata> {
  const events = await getPublishedLiveEvents();
  return pageMetadata({
    title: `${LIVE_CAMPAIGN_NAME} — Upcoming Shows`,
    description: `Upcoming ${LIVE_CAMPAIGN_NAME} benefit concerts — dates, venues, and ticket links.`,
    canonical: `${LIVE_CAMPAIGN_URL}/events`,
    image: events[0]?.hero_image_url ?? "/og-stages.png",
  });
}

const BREADCRUMB_JSON_LD = breadcrumbJsonLd([
  { name: LIVE_CAMPAIGN_NAME, url: LIVE_CAMPAIGN_URL },
  { name: "Shows", url: `${LIVE_CAMPAIGN_URL}/events` },
]);

export default async function LiveEventsPage() {
  const events = await getPublishedLiveEvents();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(BREADCRUMB_JSON_LD)} />
      <section className="border-b border-ink/10 bg-sand-light py-16 sm:py-20">
        <Container className="max-w-2xl">
          <SectionHeading as="h1" eyebrow={LIVE_CAMPAIGN_NAME} title="Upcoming Shows" />
        </Container>
      </section>


      <section className="border-b border-ink/10 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Artist Roster"
            title="Upcoming Performers"
            description={`Confirmed artists joining ${LIVE_CAMPAIGN_NAME}. Dates, venues, and ticket details will be published as they are finalized.`}
          />
          <RevealGrid>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {UPCOMING_LIVE_PERFORMERS.map((performer) => (
                <article key={performer.name} className="rounded-xl border border-line bg-white p-6">
                  <h2 className="font-display text-xl uppercase text-ink">
                    {performer.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-light">{performer.details}</p>
                  {performer.registrationUrl && (
                    <CTAButton href={performer.registrationUrl} external className="mt-5">
                      Register on Zeffy
                    </CTAButton>
                  )}
                </article>
              ))}
            </div>
          </RevealGrid>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          {events.length === 0 ? (
            <EmptyState
              title="No Concerts Scheduled Yet"
              description={`${LIVE_CAMPAIGN_NAME} shows will appear here as they're announced. The flagship concert — Huntsville, Alabama, targeted for April 2027 — will be listed once its venue and date are confirmed.`}
              cta={{ label: "See the Bigger Mission", href: "/70k" }}
            />
          ) : (
            <RevealGrid>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {events.map((event) => (
                  <Link
                    key={event.id}
                    href={`${LIVE_CAMPAIGN_PATH}/${event.slug}`}
                    className="hover-lift flex flex-col rounded-xl border border-line bg-white p-6"
                  >
                    {event.starts_at && (
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-bronze">
                        {formatDateLong(event.starts_at)}
                      </p>
                    )}
                    <h2 className="mt-2 font-display text-xl uppercase text-ink">
                      {event.title}
                    </h2>
                    {event.venue_name && (
                      <p className="mt-1 text-sm text-charcoal-light">
                        {event.venue_name}
                        {event.venue_city && `, ${event.venue_city}`}
                        {event.venue_state && `, ${event.venue_state}`}
                      </p>
                    )}
                    {event.tagline && <p className="mt-3 flex-1 text-sm text-charcoal-light">{event.tagline}</p>}
                    <span className="mt-4 text-sm font-semibold uppercase tracking-wide text-bronze hover:text-bronze-dark">
                      See Details &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </RevealGrid>
          )}
        </Container>
      </section>
    </>
  );
}
