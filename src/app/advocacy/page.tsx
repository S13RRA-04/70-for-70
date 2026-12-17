import Link from "next/link";
import { MessageSquareText, Phone } from "lucide-react";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { SITE_NAME } from "@/lib/constants";
import { HOW_TO_HELP, THE_REALITY } from "@/lib/content/mission";
import { pageMetadata } from "@/lib/metadata";

/** Under Find Support: what anyone can do for a veteran or first responder they're worried about. Moved off /about. */
export const metadata = pageMetadata({
  title: "How to Help Someone",
  description: "A handful of things anyone can do for a veteran, first responder, or family member they're worried about: learn the signs, check in directly, and point toward real support.",
  canonical: "/advocacy",
});

export default function AdvocacyPage() {
  return (
    <>
      <PageHero
        pillar="connection"
        eyebrow="How to help someone"
        title="A Handful of Things Anyone Can Do"
        description="Service deserves continued respect, care, and support — not just while it's happening, but long after. Helping doesn't require a uniform, a badge, or a donation."
      />

      <section aria-label="Things anyone can do" className="border-t border-line bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {HOW_TO_HELP.map((item) => (
              <div key={item.title} className="rounded-xl border border-line bg-off-white p-6">
                <item.icon className="h-8 w-8 text-help" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="mt-5 font-display text-xl uppercase text-navy">{item.title}</h2>
                <p className="mt-2 text-base leading-relaxed text-copy">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-5 rounded-xl bg-help p-6 text-white lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-base leading-relaxed">
              <strong className="block font-display text-2xl font-normal uppercase leading-tight">Seeing the signs? Don&apos;t wait.</strong>
              Call 988 any time, for yourself or someone else. Veterans, press 1. In immediate danger, call{" "}
              <a href="tel:911" className="font-bold underline underline-offset-2">911</a>.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:988" className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-white px-5 font-bold text-navy hover:bg-paper">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call 988
              </a>
              <a href="sms:838255" className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-white px-5 font-bold hover:bg-white/10">
                <MessageSquareText className="h-4 w-4" aria-hidden="true" /> Veterans: text 838255
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="What they carry" className="bg-ink py-16 text-off-white sm:py-20">
        <Container className="flex max-w-3xl flex-col gap-7">
          <SectionHeading tone="dark" size="secondary" eyebrow="What They Carry" title="The need does not end when the uniform comes off." />
          {THE_REALITY.map((item) => (
            <div key={item.title} className="border-t border-off-white/25 pt-6">
              <h3 className="font-display text-2xl uppercase">{item.title}</h3>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-mist">
                {item.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
          <p className="border-t border-off-white/25 pt-6 text-base leading-relaxed text-mist">
            None of that stays contained to one person. Spouses, kids, and coworkers absorb part of it too, which is why{" "}
            {SITE_NAME}&apos;s{" "}
            <Link href="/resources?who=family" className="font-semibold text-white underline underline-offset-2">
              resource directory includes family and caregiver support
            </Link>{" "}
            alongside programs built for veterans and first responders directly.
          </p>
        </Container>
      </section>
    </>
  );
}
