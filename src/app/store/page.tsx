import Image from "next/image";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { RevealOnScroll } from "@/components/shared/reveal-on-scroll";
import { CTAButton } from "@/components/shared/cta-button";
import {
  CAMPAIGN_NAME,
  MERCH_BENEFICIARIES,
  MERCH_STORE_URL,
  MISSION_STORE_URL,
  SITE_NAME,
} from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Store",
  description: `${SITE_NAME} merchandise from the organization store and the ${CAMPAIGN_NAME} Bonfire fundraiser benefiting veteran-focused nonprofit organizations.`,
  canonical: "/store",
});

/**
 * Teaser images. Exray: For The 22's own photos of the organization tee.
 * Bonfire: the store's own product mockups (Tri For The 22 designs).
 * Each links to its store; update when the lineup changes.
 */
const EXRAY_TEASERS = [
  { src: "/shop/merch-shirt-front.jpg", alt: "For The 22 tee, front: the ring logo on a black shirt" },
  { src: "/shop/merch-shirt-back.jpg", alt: "For The 22 tee, back: Because 22 ≠ 0 and a For The 22 QR code" },
] as const;

const BONFIRE_TEASERS = [
  { src: "/shop/bonfire-activewear-front.webp", alt: "Tri For The 22 activewear tee, front" },
  { src: "/shop/bonfire-activewear-back.webp", alt: "Tri For The 22 activewear tee, back: Because 22 ≠ 0" },
  { src: "/shop/bonfire-hat.webp", alt: "Tri For The 22 hat" },
  { src: "/shop/bonfire-ornament.webp", alt: "Tri For The 22 ornament" },
] as const;

export default function StorePage() {
  return (
    <>
    <PageHero
      pillar="neutral"
      eyebrow="Store"
      title="Shop the mission"
      description={`${SITE_NAME} has two independent merchandise destinations. Choose the store based on where you want your purchase to make an impact.`}
    />
    <section className="py-16 sm:py-20">
      <Container className="max-w-5xl">
        <div className="grid gap-6 md:grid-cols-2">
          <RevealOnScroll className="flex h-full flex-col rounded-xl border border-line bg-white p-6 sm:p-8">
            <a href={MISSION_STORE_URL} target="_blank" rel="noopener noreferrer" className="-mx-2 -mt-2 mb-6 grid grid-cols-2 gap-2 sm:-mx-4 sm:-mt-4" aria-label="Shop the For The 22 store on Exray (opens in a new tab)">
              {EXRAY_TEASERS.map((image) => (
                <span key={image.src} className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-paper">
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 240px, 45vw" className="object-cover object-top transition-transform duration-300 hover:scale-[1.03]" />
                </span>
              ))}
            </a>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-bronze-text">Organization Store</p>
            <h2 className="mt-2 font-display text-3xl uppercase text-ink">
              For The 22 on Exray
            </h2>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal-light">
              This is not a fundraiser for a named beneficiary. Net proceeds support {SITE_NAME}&apos;s
              mission costs, including equipment, training, and campaign expenses. Exray handles
              orders, sizing, shipping, and payment on its own platform.
            </p>
            <CTAButton href={MISSION_STORE_URL} external size="lg" magnetic className="mt-8 self-start">
              Shop on Exray
            </CTAButton>
          </RevealOnScroll>

          <RevealOnScroll
            className="flex h-full flex-col rounded-xl border border-line bg-white p-6 sm:p-7"
            delay={80}
          >
            <a href={MERCH_STORE_URL} target="_blank" rel="noopener noreferrer" className="-mx-2 -mt-2 mb-6 grid grid-cols-2 gap-2 sm:-mx-4 sm:-mt-4" aria-label="Shop Tri For The 22 on Bonfire (opens in a new tab)">
              {BONFIRE_TEASERS.map((image) => (
                <span key={image.src} className="relative block aspect-square overflow-hidden rounded-lg border border-line bg-white">
                  <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 240px, 45vw" className="object-contain p-2 transition-transform duration-300 hover:scale-[1.04]" />
                </span>
              ))}
            </a>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-bronze-text">Beneficiary Fundraiser</p>
            <h2 className="mt-2 font-display text-3xl uppercase text-ink">
              {CAMPAIGN_NAME} on Bonfire
            </h2>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal-light">
              100% of net profit is paid by Bonfire directly to {MERCH_BENEFICIARIES[0]} or{" "}
              {MERCH_BENEFICIARIES[1]}. Each product listing identifies the beneficiary it supports;{" "}
              {CAMPAIGN_NAME} does not take possession of merchandise proceeds.
            </p>
            <CTAButton href={MERCH_STORE_URL} external size="lg" magnetic className="mt-8 self-start">
              Shop Tri on Bonfire
            </CTAButton>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
    </>
  );
}
