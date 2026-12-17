import Link from "next/link";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { PillarNextSteps } from "@/components/shared/pillar-next-steps";
import { InvolvementLanes } from "@/components/get-involved/involvement-lanes";
import { AmbassadorForm } from "@/components/ambassadors/ambassador-form";
import {
  AMBASSADOR_DUTIES,
  AMBASSADOR_EXPECTATIONS,
  AMBASSADOR_REASSURANCE,
  AMBASSADORS_HEADLINE,
  AMBASSADORS_LEAD,
  AMBASSADORS_PATH,
} from "@/lib/content/ambassadors";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Become an Ambassador",
  description:
    "Represent For The 22 in your community. Ambassadors share trusted resources, open doors to local partners, and rally support for veterans, first responders, and their families.",
  canonical: AMBASSADORS_PATH,
});

const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 px-6 text-[15px] font-bold";
const sectionHeading = "font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none text-navy";
const eyebrow = "label-caps text-xs text-olive";

export default function AmbassadorsPage() {
  return (
    <>
      <PageHero pillar="mobilization" eyebrow="Ambassadors" title={AMBASSADORS_HEADLINE} description={AMBASSADORS_LEAD}>
        <div className="flex flex-wrap gap-3">
          <Link href="#apply" className={`${btn} border-olive bg-olive text-white hover:bg-olive-dark`}>
            Apply to be an ambassador <span aria-hidden="true">→</span>
          </Link>
          <Link href="#what-you-do" className={`${btn} border-navy bg-white text-navy hover:bg-paper`}>
            What ambassadors do
          </Link>
        </div>
      </PageHero>

      <InvolvementLanes current="ambassador" formAnchor="#apply" />

      {/* What ambassadors do */}
      <section id="what-you-do" aria-labelledby="duties-h" className="scroll-mt-24 py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>The role</p>
            <h2 id="duties-h" className={sectionHeading}>
              What ambassadors do
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AMBASSADOR_DUTIES.map((duty) => (
              <li key={duty.title} className="flex flex-col gap-2 rounded-xl border border-t-4 border-line border-t-olive bg-white p-6">
                <h3 className="font-display text-[24px] uppercase leading-none text-navy">{duty.title}</h3>
                <p className="text-[15px] leading-relaxed text-copy">{duty.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* What we ask */}
      <section aria-labelledby="ask-h" className="border-y border-line bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>What we ask</p>
            <h2 id="ask-h" className={sectionHeading}>
              Show up for the people around you
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            <ul className="flex flex-col gap-3">
              {AMBASSADOR_EXPECTATIONS.map((item) => (
                <li key={item} className="flex gap-3 text-lg leading-relaxed text-copy">
                  <span aria-hidden="true" className="mt-[0.7em] h-2 w-2 shrink-0 rounded-full bg-olive" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="font-display text-[clamp(22px,2.4vw,30px)] uppercase leading-tight text-navy">{AMBASSADOR_REASSURANCE}</p>
          </div>
        </Container>
      </section>

      {/* Apply */}
      <section id="apply" aria-labelledby="apply-h" className="scroll-mt-24 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Apply</p>
            <h2 id="apply-h" className={sectionHeading}>
              Become an ambassador
            </h2>
            <p className="text-lg leading-relaxed text-copy">
              Tell us where you are and why this matters to you. We&apos;ll follow up for a short conversation before you start.
            </p>
            <p className="text-sm text-muted">
              Prefer to help with a specific event or project?{" "}
              <Link href="/volunteer" className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
                Volunteer instead
              </Link>
              .
            </p>
          </div>
          <AmbassadorForm />
        </Container>
      </section>

      <section aria-label="Closing" className="bg-navy py-14 text-white">
        <Container className="flex flex-col gap-2">
          <p className="label-caps text-xs text-mist">Connection · Mobilization · Impact</p>
          <p className="font-display text-[clamp(30px,4vw,48px)] uppercase leading-none">Because 22 ≠ 0.</p>
        </Container>
      </section>

      <PillarNextSteps current="mobilization" />
    </>
  );
}
