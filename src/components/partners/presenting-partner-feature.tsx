import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PartnerLogo } from "@/components/shared/partner-logo";
import { CTAButton } from "@/components/shared/cta-button";
import { SITE_URL } from "@/lib/constants";
import { partnerProfileHref } from "@/lib/data/partner-profile";
import type { MissionPartnerRow } from "@/types/database";

/**
 * Premium treatment for Presenting Partner tier — the most visually dominant
 * sponsorship level on the page. Deliberately distinct from the tiles other
 * tiers use (see PartnerLogoDisclosure): largest logo, the only navy fill,
 * and a subdued topo-map texture (the same one CampaignPageHero uses).
 * Stacks vertically and fills its grid cell, so presenting partners sit side
 * by side at equal height.
 */
export function PresentingPartnerFeature({
  partner,
  secondaryLinkHref,
  secondaryLinkLabel,
}: {
  partner: MissionPartnerRow;
  /**
   * Internal link to related campaign content (e.g. MBC's build story) —
   * distinct from the partner's own website link below. Defaults to this
   * partner's own profile page (/network/partners/[slug]) when omitted, so
   * every Presenting Partner gets a story link even where no bespoke
   * tie-in exists; pass an explicit pair to override it for one that does.
   */
  secondaryLinkHref?: string;
  secondaryLinkLabel?: string;
}) {
  const blurb = partner.description || partner.support_type;
  const resolvedSecondaryHref = secondaryLinkHref ?? partnerProfileHref(partner.name);
  const resolvedSecondaryLabel = secondaryLinkHref ? secondaryLinkLabel : "View Partner Profile";

  return (
    <div className="relative h-full overflow-hidden rounded-xl bg-ink text-off-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url(/topo-map.png)" }}
        aria-hidden="true"
      />
      <div className="relative flex h-full flex-col gap-6 p-6 sm:p-8">
        <PartnerLogo
          name={partner.name}
          logoUrl={partner.logo_url}
          logoLightUrl={partner.logo_light_url}
          logoDarkUrl={partner.logo_dark_url}
          background="dark"
          className="h-44 w-full shrink-0 border-0 bg-transparent p-2 shadow-none"
        />

        <div className="flex flex-1 flex-col">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-bronze-light">Presenting Partner</p>
          <h3 className="mt-2 text-balance font-display text-3xl uppercase leading-none text-off-white sm:text-4xl">
            {partner.name}
          </h3>

          {partner.designation && (
            <p className="mt-2 text-base font-semibold text-off-white">
              {partner.designation}
            </p>
          )}

          {blurb && <p className="mt-3 max-w-xl text-base leading-relaxed text-off-white/80">{blurb}</p>}

          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
            {partner.website_url && (
              <Link
                href={partner.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-base font-semibold text-bronze-light hover:text-off-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-light"
              >
                Visit {partner.name}
                <ExternalLink size={14} aria-hidden />
              </Link>
            )}

            {resolvedSecondaryLabel && (
              <Link
                href={resolvedSecondaryHref}
                className="inline-flex w-fit items-center gap-1.5 text-base font-semibold text-off-white/80 hover:text-off-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-off-white/70"
              >
                {resolvedSecondaryLabel} &rarr;
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Tasteful empty state for the Presenting Partner slot when no organization
 * has reached that level yet — a placeholder that reads as an open
 * opportunity, not a broken/missing section. Shares the same footprint and
 * texture as the filled version so the page's visual rhythm doesn't shift
 * once a real Presenting Partner is confirmed.
 */
export function PresentingPartnerPlaceholder() {
  return (
    <div className="relative overflow-hidden rounded-sm border-2 border-dashed border-bronze/50 bg-ink/95 text-off-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url(/topo-map.png)" }}
        aria-hidden="true"
      />
      <div className="relative flex flex-col items-center gap-4 p-10 text-center sm:p-14">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-bronze-light">Presenting Partner</p>
        <h3 className="font-display text-3xl uppercase text-off-white sm:text-4xl">
          Presenting Partner Opportunity Available
        </h3>
        <p className="max-w-lg text-sm leading-relaxed text-off-white/70">
          The campaign&apos;s top recognition level — including logo placement on Cody&apos;s race kit for IRONMAN
          70.3 Chattanooga — is still open.
        </p>
        <CTAButton
          href={`${SITE_URL}/contact?item=Campaign%20Partnership`}
          tone="dark"
          className="mt-2"
          external
          data-analytics-event="partner_inquiry"
        >
          Inquire About This Level
        </CTAButton>
      </div>
    </div>
  );
}
