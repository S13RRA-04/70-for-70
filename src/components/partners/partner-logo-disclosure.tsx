import Link from "next/link";
import { ChevronDown, ExternalLink } from "lucide-react";
import { PartnerLogo } from "@/components/shared/partner-logo";
import { formatAssociatedCampaigns } from "@/lib/constants";
import { partnerProfileHref } from "@/lib/data/partner-profile";
import type { MissionPartnerRow } from "@/types/database";

/**
 * Partner grid for contexts with too many partners for full
 * MissionPartnerCards. Every tile shows the logo, name and contribution at
 * rest, so each partner is credited without a click; the tile is a native
 * <details>/<summary> that opens to the story and links. Native <details>
 * needs no client-side JS and is keyboard-operable by default, so this stays
 * a Server Component. On phones the tiles become compact rows.
 */
export function PartnerLogoDisclosure({ partners }: { partners: MissionPartnerRow[] }) {
  return (
    <div className="grid items-start gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
      {partners.map((partner) => {
        const campaigns = partner.associated_campaigns ?? [];
        return (
          <details key={partner.id} className="group rounded-xl border border-line bg-white open:border-steel">
            <summary className="flex cursor-pointer list-none items-center gap-4 rounded-xl p-3 marker:content-none sm:flex-col sm:items-stretch sm:gap-3 sm:p-4 [&::-webkit-details-marker]:hidden">
              <PartnerLogo
                name={partner.name}
                logoUrl={partner.logo_url}
                logoLightUrl={partner.logo_light_url}
                logoDarkUrl={partner.logo_dark_url}
                background={partner.logo_background}
                className="h-16 w-28 shrink-0 border-0 p-2 shadow-none sm:h-24 sm:w-full sm:p-4"
              />
              <span className="flex min-w-0 flex-1 items-start gap-2">
                <span className="min-w-0 flex-1 sm:min-h-[4.25rem]">
                  <span className="block text-base font-bold leading-snug text-navy">{partner.name}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-charcoal-light">
                    {partner.support_type ?? partner.relationship_label}
                  </span>
                </span>
                <ChevronDown
                  className="mt-0.5 h-5 w-5 shrink-0 text-steel transition-transform duration-motion-fast group-open:rotate-180"
                  aria-hidden="true"
                />
              </span>
            </summary>
            <div className="space-y-2 border-t border-line p-4 text-sm leading-relaxed text-charcoal-light">
              {partner.support_type && <p className="font-semibold text-navy">{partner.relationship_label}</p>}
              <p>{partner.description}</p>
              {campaigns.length > 1 && <p>Supports {formatAssociatedCampaigns(campaigns)}</p>}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 font-semibold text-navy">
                <Link href={partnerProfileHref(partner.name)} className="underline underline-offset-4">
                  Partner story
                </Link>
                {partner.website_url && (
                  <a
                    href={partner.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline underline-offset-4"
                  >
                    Visit website
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </details>
        );
      })}
    </div>
  );
}
