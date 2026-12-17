import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { CTAButton } from "@/components/shared/cta-button";
import { CTASection } from "@/components/shared/cta-section";
import { SectionHeading } from "@/components/shared/section-heading";
import { PartnerCard } from "@/components/partners/partner-card";
import { PresentingPartnerFeature } from "@/components/partners/presenting-partner-feature";
import { PartnerLogoDisclosure } from "@/components/partners/partner-logo-disclosure";
import { PartnerSupportDisclaimer } from "@/components/partners/partner-support-disclaimer";
import { getPartners } from "@/lib/data/partners";
import { getMissionPartners, isCampaignPartner } from "@/lib/data/mission-partners";
import { getMissionMetrics } from "@/lib/data/mission-metrics";
import { buildOrganizationNetwork } from "@/lib/data/organization-network";
import { CAMPAIGN_NAME, CAMPAIGNS, ORG_SUPPORTING_LINE, SITE_NAME, SITE_URL, TRI_PAGE_URL } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/json-ld";
import type { MissionPartnerRow } from "@/types/database";

export const metadata = pageMetadata({
  title: "The Network: Resources, Beneficiaries & Partners",
  description: `The programs ${SITE_NAME} connects people to, the nonprofits its campaigns fund, and the partners and community who move the mission forward.`,
  canonical: "/network",
});

/** BreadcrumbList per credibility plan §25 — Home→page shape. */
const BREADCRUMB_JSON_LD = breadcrumbJsonLd([
  { name: "Home", url: SITE_URL },
  { name: "Network", url: `${SITE_URL}/network` },
]);

/**
 * Which campaign each mission_partners.associated_campaigns tag maps to —
 * this is the one place that groups the org-wide partner list by effort, so
 * a visitor sees who's backing Tri vs. Ruck vs. Live vs. 22 For the 22
 * separately instead of one undifferentiated wall (each campaign's own home
 * page/partner page already shows only its own supporters — see
 * ruck-home). "22-for-the-22" (not "22") matches
 * the tag 22forthe22/page.tsx already writes for giveaway supporters, kept
 * here for symmetry even though giveaway-supporter rows are excluded from
 * isCampaignPartner before this list is built.
 */
const CAMPAIGN_PARTNER_GROUPS: { tag: string; name: string; url: string }[] = [
  { tag: "tri", name: CAMPAIGN_NAME, url: TRI_PAGE_URL },
  { tag: "ruck", name: CAMPAIGNS.ruck.name, url: CAMPAIGNS.ruck.url },
  { tag: "live", name: CAMPAIGNS.live.name, url: CAMPAIGNS.live.url },
  { tag: "seen", name: CAMPAIGNS.seen.name, url: CAMPAIGNS.seen.url },
  { tag: "22-for-the-22", name: CAMPAIGNS["22"].name, url: CAMPAIGNS["22"].url },
];

const TEXT_LINK = "font-semibold text-navy underline decoration-steel/40 underline-offset-4 hover:decoration-navy";

/** Section opener: heading on the left, supporting copy and actions on the right. */
function SplitIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2">
      <SectionHeading eyebrow={eyebrow} title={title} className="[&_h2]:leading-none" />
      <div className="max-w-2xl text-lg leading-relaxed text-copy">{children}</div>
    </div>
  );
}

/**
 * One campaign's partners: the campaign's name, count and link sit in a left
 * column so a group of one reads as deliberately as a group of nineteen.
 */
function PartnerGroup({
  name,
  countLabel,
  note,
  url,
  presentingPartners = [],
  otherPartners,
}: {
  name: string;
  countLabel: string;
  note?: string;
  url?: string;
  presentingPartners?: MissionPartnerRow[];
  otherPartners: MissionPartnerRow[];
}) {
  return (
    <div className="grid gap-x-12 gap-y-6 border-t-2 border-navy pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,3.5fr)] lg:pt-8">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h3 className="text-balance font-display text-3xl uppercase leading-none text-navy">{name}</h3>
        <p className="mt-2 text-base text-copy">{countLabel}</p>
        {note && <p className="mt-2 text-base text-copy">{note}</p>}
        {url && (
          <a href={url} className={`mt-3 inline-block text-base ${TEXT_LINK}`}>
            Visit {name}
          </a>
        )}
      </div>
      <div className="space-y-5">
        {presentingPartners.length > 0 && (
          <div className={presentingPartners.length > 1 ? "grid gap-5 md:grid-cols-2" : "grid gap-5"}>
            {presentingPartners.map((partner) => (
              <PresentingPartnerFeature key={partner.id} partner={partner} />
            ))}
          </div>
        )}
        {otherPartners.length > 0 && <PartnerLogoDisclosure partners={otherPartners} />}
      </div>
    </div>
  );
}

function countLabel(count: number, noun: string): string {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

export default async function NetworkPage() {
  const [beneficiaries, missionPartners, metrics] = await Promise.all([
    getPartners(),
    getMissionPartners(),
    getMissionMetrics(),
  ]);
  const organizations = buildOrganizationNetwork(beneficiaries, missionPartners);
  const organizationByName = new Map(organizations.map((organization) => [organization.name, organization]));
  const campaignPartners = missionPartners.filter(isCampaignPartner);
  const campaignPartnerGroups = CAMPAIGN_PARTNER_GROUPS.map((group) => {
    const partners = campaignPartners.filter((p) => p.associated_campaigns?.includes(group.tag));
    return {
      ...group,
      partners,
      presentingPartners: partners.filter((p) => p.tier === "presenting-partner"),
      otherPartners: partners.filter((p) => p.tier !== "presenting-partner"),
    };
  }).filter((group) => group.partners.length > 0);
  // A null/untagged associated_campaigns is intentional, not an oversight —
  // it's how a row opts out of being tied to one campaign (see
  // supabase/2026-10-09-inertmugs-overall-supporter.sql and
  // supabase/2026-10-08-tag-tri-mission-partners.sql, which backfilled every
  // other then-null row to a real campaign tag once that distinction
  // existed). Rendered below as "Initiative Supporters."
  const taggedPartnerIds = new Set(campaignPartnerGroups.flatMap((group) => group.partners.map((p) => p.id)));
  const untaggedPartners = campaignPartners.filter((p) => !taggedPartnerIds.has(p.id));

  // Community has no dataset behind it, so it carries no count here.
  const networkIndex: { id: string; label: string; count: string | null }[] = [
    { id: "resources", label: "Resources", count: metrics.resources !== null ? String(metrics.resources) : null },
    { id: "beneficiaries", label: "Beneficiaries", count: String(beneficiaries.length) },
    { id: "partners", label: "Campaign partners", count: String(campaignPartners.length) },
    { id: "community", label: "Community", count: null },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(BREADCRUMB_JSON_LD)} />
      <PageHero
        pillar="neutral"
        contained
        eyebrow="Partners & network"
        title="A mission is only as strong as its network"
        description={`${SITE_NAME} is four things at once: a directory of resources, campaigns that fund organizations doing the work, the partners who back those campaigns, and the community that carries all of it forward. ${ORG_SUPPORTING_LINE}`}
        aside={
          <nav aria-label="On this page" className="lg:mr-[4vw]">
            <ul className="border-t-2 border-navy">
              {networkIndex.map((item) => (
                <li key={item.id} className="border-b border-navy/20">
                  <a
                    href={`#${item.id}`}
                    className="group flex items-center gap-4 py-4 font-display text-2xl uppercase leading-none text-navy sm:text-3xl"
                  >
                    <span className="flex-1 underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-navy">
                      {item.label}
                    </span>
                    {item.count && <span className="text-steel">{item.count}</span>}
                    <ArrowDown className="h-5 w-5 shrink-0 text-steel" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <section id="resources" className="scroll-mt-20 py-section">
        <Container>
          <SplitIntro eyebrow="Resource network" title="Programs, Services & Communities">
            <p>
              The directory is the connective tissue of {SITE_NAME} — the starting point for someone
              looking for mental health support, adaptive sport, career help, or simply a community
              that understands. Every entry is reviewed for legitimacy and relevance before it goes
              live.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <CTAButton href="/resources" size="lg">
                Explore Resources
              </CTAButton>
              <Link href="/standards" className={`text-base ${TEXT_LINK}`}>
                How resources are reviewed
              </Link>
            </div>
          </SplitIntro>
        </Container>
      </section>

      <section id="beneficiaries" className="scroll-mt-20 border-y border-line bg-white py-section">
        <Container>
          <SplitIntro eyebrow="Current beneficiaries" title="Where the Money Goes">
            <p>
              Every {SITE_NAME} campaign contributes toward the same mission, and every dollar of
              that mission reaches verified nonprofit organizations serving veterans, first
              responders, and their families.
            </p>
            <Link href="/impact#beneficiaries" className={`mt-4 inline-block text-base ${TEXT_LINK}`}>
              Meet the beneficiaries
            </Link>
          </SplitIntro>
          <ul className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-2">
            {beneficiaries.map((partner) => (
              <li key={partner.id}>
                <PartnerCard
                  partner={partner}
                  layout="stacked"
                  directoryHref={
                    organizationByName.get(partner.name)?.relationships.includes("resource")
                      ? `/resources?q=${encodeURIComponent(partner.name)}`
                      : undefined
                  }
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* #partners is where every old Tri sponsor / partner URL redirects
          (see TRI_REDIRECTS in src/middleware.ts). */}
      <section id="partners" className="scroll-mt-20 py-section">
        <Container>
          <SplitIntro eyebrow="Campaign partners" title="The Organizations & Businesses Behind the Campaigns">
            <p>
              Campaign partners sponsor events, supply gear, and help cover campaign costs directly.
              That support — plus every donation link routing straight to a beneficiary&apos;s own
              platform rather than through the campaign — is why 100% of each donation reaches the
              beneficiary it was given to.
            </p>
            <PartnerSupportDisclaimer className="mt-6" />
          </SplitIntro>

          <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-20">
            {campaignPartnerGroups.map((group) => (
              <PartnerGroup
                key={group.tag}
                name={group.name}
                countLabel={countLabel(group.partners.length, "partner")}
                url={group.url}
                presentingPartners={group.presentingPartners}
                otherPartners={group.otherPartners}
              />
            ))}
            {untaggedPartners.length > 0 && (
              <PartnerGroup
                name="Initiative Supporters"
                countLabel={countLabel(untaggedPartners.length, "supporter")}
                note={`Backing ${SITE_NAME} as a whole, not any single campaign.`}
                otherPartners={untaggedPartners}
              />
            )}
          </div>

          <div className="mt-14 grid items-center gap-x-12 gap-y-6 rounded-xl border border-line bg-white p-6 sm:p-10 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <h3 className="font-display text-3xl uppercase leading-none text-navy">Become a Partner</h3>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-copy">
                Brands, clubs, and organizations can back any {SITE_NAME} campaign — or the mission as
                a whole — with equipment, services, expertise, visibility, or funding. Partner support
                covers campaign costs, so every donation reaches the organization it was given to.
              </p>
            </div>
            <CTAButton
              href="/contact?item=Campaign%20Partnership"
              size="lg"
              className="justify-self-start"
              data-analytics-event="partner_inquiry"
            >
              Talk to Us About Partnering
            </CTAButton>
          </div>
        </Container>
      </section>

      {/* No dataset behind the community — describes the roles, links out,
          never invents counts or names. */}
      <section id="community" className="scroll-mt-20 border-t border-line bg-white py-section">
        <Container>
          <SplitIntro eyebrow="Community network" title="The People Who Carry It Forward">
            <p>
              Behind every campaign is a community: ruckers and triathletes covering the miles,
              volunteers running events, artists and creators amplifying the message, nonprofit
              leaders pointing people toward real support, and supporters who show up in ways big and
              small.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CTAButton href="/campaigns" size="lg">
                Join the Community
              </CTAButton>
              <CTAButton href="/contact" variant="secondary" size="lg">
                Get in Touch
              </CTAButton>
            </div>
            <p className="mt-6 text-base">
              Curious how the pieces fit together?{" "}
              <Link href="/about" className={TEXT_LINK}>
                Read the mission
              </Link>{" "}
              or{" "}
              <Link href="/impact" className={TEXT_LINK}>
                see the impact
              </Link>
              .
            </p>
          </SplitIntro>
        </Container>
      </section>

      <CTASection
        title="Find Support, or Stand With Those Who Serve"
        description="Resources connect people. Campaigns mobilize support. Partners and community make it last."
        buttons={[
          { label: "Explore Resources", href: "/resources" },
          { label: "See the Campaigns", href: "/campaigns", variant: "secondary" },
        ]}
      />
    </>
  );
}
