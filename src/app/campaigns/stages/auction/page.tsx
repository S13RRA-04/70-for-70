import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { AuctionItemCard } from "@/components/live/auction-item-card";
import { HAS_LISTED_AUCTION_ITEMS, LISTED_AUCTION_PLATFORMS, LISTED_LIVE_AUCTION_ITEMS } from "@/lib/content/live-auction";
import { EmptyState } from "@/components/shared/empty-state";
import { LIVE_FUNDS_DISCLOSURE } from "@/lib/content/live-campaign";
import { LIVE_CAMPAIGN_NAME, LIVE_CAMPAIGN_URL, SITE_URL, LIVE_CAMPAIGN_PATH } from "@/lib/constants";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/json-ld";

export const metadata = pageMetadata({
  title: `Online Silent Auction | ${LIVE_CAMPAIGN_NAME}`,
  description:
    `The ${LIVE_CAMPAIGN_NAME} online silent auction — donated items that support veterans, first responders, and their families.`,
  canonical: `${LIVE_CAMPAIGN_PATH}/auction`,
  image: "/og-stages.png",
});

const BREADCRUMB_JSON_LD = breadcrumbJsonLd([
  { name: LIVE_CAMPAIGN_NAME, url: LIVE_CAMPAIGN_URL },
  { name: "Online Silent Auction", url: `${LIVE_CAMPAIGN_URL}/auction` },
]);

export default function LiveAuctionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(BREADCRUMB_JSON_LD)} />

      <section data-analytics-event="auction_view" className="border-b border-off-white/10 bg-ink py-16 text-off-white sm:py-20">
        <Container className="max-w-3xl">
          <SectionHeading
            as="h1"
            tone="dark"
            eyebrow="For The 22 Online Silent Auction"
            title="Bid on Something That Matters"
            description="Every item below is donated to directly support veterans, first responders, and their families through For The 22."
          />
        </Container>
      </section>

      <section className="border-b border-off-white/10 bg-charcoal py-16 sm:py-20">
        <Container>
          {HAS_LISTED_AUCTION_ITEMS ? (
            // RevealOnScroll, not RevealGrid: the cards read the clock, so they
            // stream in as lazy RSC chunks that RevealGrid's cloneElement can't clone.
            <RevealOnScroll className="grid gap-6 sm:grid-cols-2">
              {LISTED_LIVE_AUCTION_ITEMS.map((item) => (
                <AuctionItemCard key={item.slug} item={item} />
              ))}
            </RevealOnScroll>
          ) : (
            <div className="mx-auto max-w-2xl">
              <EmptyState
                title="Auction Items Coming Soon"
                description="We're finalizing the details for our next silent auction. Items and bidding dates will be posted here."
                cta={{ label: "Get on the List", href: `${LIVE_CAMPAIGN_PATH}#list` }}
              />
            </div>
          )}
        </Container>
      </section>

      {HAS_LISTED_AUCTION_ITEMS && (
      <section className="bg-sand-light py-16 sm:py-20">
        <Container className="max-w-3xl">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="How to Participate"
              title={`Bid Through ${LISTED_AUCTION_PLATFORMS}`}
              description={`${LISTED_AUCTION_PLATFORMS} is the system of record for registration, bids, auction timing, payment, and the winning bidder for every item above.`}
            />
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["01", "Open an Item's Auction", `Visit that item's listing on ${LISTED_AUCTION_PLATFORMS} from the card above.`],
                ["02", "Register and Bid", "Follow the listing's instructions to place your bid."],
                ["03", "Watch for Updates", `${LISTED_AUCTION_PLATFORMS} handles bid activity and winner communications under the published auction terms.`],
              ].map(([number, title, description]) => (
                <li key={number} className="rounded-xl border border-line bg-white p-6">
                  <p className="font-display text-3xl text-bronze/50">{number}</p>
                  <h2 className="mt-3 font-display text-xl uppercase text-ink">{title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-light">{description}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm leading-relaxed text-charcoal-light">
              Item specifications, fulfillment, shipping or pickup, payment deadlines, and all final bidding terms
              are governed by each item&apos;s own listing on {LISTED_AUCTION_PLATFORMS}.
            </p>
          </RevealOnScroll>
        </Container>
      </section>
      )}

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <RevealOnScroll>
            <SectionHeading eyebrow="Financial Transparency" title="Where the Winning Bid Goes" />
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-charcoal-light">
              {LIVE_FUNDS_DISCLOSURE} Where an item&apos;s listing names a specific beneficiary (as noted on its
              card above), that item&apos;s proceeds go to that organization directly rather than the general pooled
              split. {LISTED_AUCTION_PLATFORMS} is the system of record for the winning payment itself.
            </p>
            <a
              href={`${SITE_URL}/beneficiaries`}
              className="mt-4 inline-flex text-sm font-semibold uppercase tracking-wide text-bronze hover:text-bronze-dark"
            >
              See Beneficiaries &rarr;
            </a>
          </RevealOnScroll>
        </Container>
      </section>
    </>
  );
}
