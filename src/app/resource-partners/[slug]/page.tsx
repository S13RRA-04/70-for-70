import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import {
  AUDIENCE_LINKS,
  GENERAL_AUDIENCE_LINK,
  RESOURCE_NETWORK_NAME,
  RESOURCE_PARTNERS_PATH,
  STATE_LINKS,
  getParticipant,
  trackedLinkUrl,
  type AudienceLink,
} from "@/lib/content/resource-partners";
import { SITE_URL } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

/**
 * /resource-partners/<slug>: a page for one participating organization's
 * people. Exists only for NETWORK_PARTICIPANTS entries with
 * `landingPage: true` (an organization's name never appears here without
 * its approval); every other slug 404s. Links carry the participant's
 * partner code so visits count toward its aggregate reach, nothing more.
 */
function landingParticipant(slug: string) {
  const participant = getParticipant(slug);
  return participant?.landingPage ? participant : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const participant = landingParticipant((await params).slug);
  if (!participant) return {};
  return pageMetadata({
    title: `Support for ${participant.name}`,
    description: `Free, confidential support resources for ${participant.name} ${participant.peopleLabel ?? "personnel and their families"}, through the For The 22 ${RESOURCE_NETWORK_NAME}.`,
    canonical: `${RESOURCE_PARTNERS_PATH}/${participant.slug}`,
  });
}

export default async function ParticipantLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const participant = landingParticipant((await params).slug);
  if (!participant) notFound();

  const byId = new Map([...AUDIENCE_LINKS, ...STATE_LINKS].map((link) => [link.id, link]));
  const featured = (participant.audiences ?? []).map((id) => byId.get(id)).filter((link): link is AudienceLink => Boolean(link));
  const others = AUDIENCE_LINKS.filter((link) => !featured.includes(link));
  const href = (link: AudienceLink) => trackedLinkUrl(SITE_URL, link, { partner: participant.slug, medium: "web" });
  const people = participant.peopleLabel ?? "personnel and their families";

  return (
    <>
      <PageHero
        pillar="connection"
        eyebrow={RESOURCE_NETWORK_NAME}
        title={`Support for ${participant.name}`}
        description={`Free, confidential resources for ${participant.name} ${people}. No account needed, and nothing you search is saved.`}
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={href(featured[0] ?? GENERAL_AUDIENCE_LINK)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 border-help bg-help px-6 text-[15px] font-bold text-white hover:bg-help-dark"
          >
            Find support <span aria-hidden="true">→</span>
          </a>
          <Link
            href="/crisis"
            className="inline-flex min-h-12 items-center justify-center rounded-[4px] border-2 border-navy bg-white px-6 text-[15px] font-bold text-navy hover:bg-paper"
          >
            Get help now
          </Link>
        </div>
      </PageHero>

      <section aria-labelledby="crisis-h" className="bg-help py-6 text-white">
        <Container>
          <p id="crisis-h" className="text-lg font-bold">
            In crisis right now? Call or text 988, then press 1. In immediate danger, call 911.
          </p>
        </Container>
      </section>

      {featured.length > 0 && (
        <section aria-labelledby="featured-h" className="py-14">
          <Container className="flex flex-col gap-6">
            <h2 id="featured-h" className="font-display text-[clamp(28px,3.2vw,40px)] uppercase leading-none text-navy">
              Start here
            </h2>
            <AudienceGrid links={featured} href={href} />
          </Container>
        </section>
      )}

      <section aria-labelledby="more-h" className="border-y border-line bg-white py-14">
        <Container className="flex flex-col gap-6">
          <h2 id="more-h" className="font-display text-[clamp(28px,3.2vw,40px)] uppercase leading-none text-navy">
            {featured.length > 0 ? "More support" : "Find what fits"}
          </h2>
          <AudienceGrid links={[GENERAL_AUDIENCE_LINK, ...others]} href={href} />
        </Container>
      </section>

      <section aria-labelledby="private-h" className="py-14">
        <Container className="flex max-w-3xl flex-col gap-3">
          <h2 id="private-h" className="font-display text-[clamp(24px,2.6vw,32px)] uppercase leading-none text-navy">
            Your search stays yours
          </h2>
          <p className="text-lg leading-relaxed text-copy">
            {participant.name} shares this directory as part of the For The 22 {RESOURCE_NETWORK_NAME}. Neither {participant.name} nor For The 22 can
            see who uses it or what anyone looks for. We only count visits in total.
          </p>
          <p className="text-sm text-muted">
            For The 22 is an independent organization; listings are reviewed against our{" "}
            <Link href="/standards" className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
              published standards
            </Link>
            .
          </p>
        </Container>
      </section>
    </>
  );
}

function AudienceGrid({ links, href }: { links: readonly AudienceLink[]; href: (link: AudienceLink) => string }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {links.map((link) => (
        <li key={link.id}>
          <a href={href(link)} className="group flex h-full flex-col gap-1 rounded-xl border border-line bg-paper p-5 transition-colors hover:border-help">
            <span className="flex items-center justify-between gap-2 font-display text-[20px] uppercase leading-none text-navy">
              {link.label}
              <span aria-hidden="true" className="text-help">
                →
              </span>
            </span>
            <span className="text-sm text-copy">{link.description}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
