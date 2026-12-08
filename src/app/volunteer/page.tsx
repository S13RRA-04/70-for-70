import Link from "next/link";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { PillarNextSteps } from "@/components/shared/pillar-next-steps";
import { InvolvementLanes } from "@/components/get-involved/involvement-lanes";
import { VolunteerForm } from "@/components/volunteer/volunteer-form";
import {
  VOLUNTEER_AREAS,
  VOLUNTEER_HEADLINE,
  VOLUNTEER_LEAD,
  VOLUNTEER_LETTER,
  VOLUNTEER_PATH,
  VOLUNTEER_REASSURANCE,
  VOLUNTEER_SIGNATURE,
  VOLUNTEER_WAYS,
} from "@/lib/content/volunteer";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Volunteer",
  description:
    "Help build For The 22. We're looking for volunteers in leadership, outreach, fundraising, communications, education and mental health, nonprofit development, and events.",
  canonical: VOLUNTEER_PATH,
});

const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 px-6 text-[15px] font-bold";

export default function VolunteerPage() {
  return (
    <>
      <PageHero pillar="mobilization" eyebrow="Volunteer" title={VOLUNTEER_HEADLINE} description={VOLUNTEER_LEAD}>
        <Link href="#volunteer-form" className={`${btn} border-olive bg-olive text-white hover:bg-olive-dark`}>
          Volunteer with For The 22 <span aria-hidden="true">→</span>
        </Link>
      </PageHero>

      <InvolvementLanes current="volunteer" formAnchor="#volunteer-form" />

      {/* The founder's letter */}
      <section aria-labelledby="letter-h" className="border-y border-line bg-white py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h2 id="letter-h" className="sr-only">A note from the founder</h2>
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-copy">
            {VOLUNTEER_LETTER.map((paragraph) => (
              <p key={paragraph} className={paragraph.length < 60 ? "font-semibold text-navy" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-8 border-t border-line pt-5">
            <span className="block font-display text-2xl uppercase text-navy">{VOLUNTEER_SIGNATURE.name}</span>
            <span className="text-sm text-muted">{VOLUNTEER_SIGNATURE.title}</span>
          </p>
        </Container>
      </section>

      {/* Ways to help */}
      <section aria-labelledby="areas-h" className="py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="label-caps text-xs text-olive">Ways to help</p>
            <h2 id="areas-h" className="font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none text-navy">
              Bring what you know
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VOLUNTEER_WAYS.map((way) => (
              <li key={way.title} className="flex flex-col gap-2 rounded-xl border border-t-4 border-line border-t-olive bg-white p-6">
                <h3 className="font-display text-[24px] uppercase leading-none text-navy">{way.title}</h3>
                <p className="text-[15px] leading-relaxed text-copy">{way.body}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-navy">Experience we especially need</p>
            <ul className="flex flex-wrap gap-2">
              {VOLUNTEER_AREAS.map((area) => (
                <li key={area} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-navy">
                  {area}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted">
              Have this experience and a few hours a week to commit?{" "}
              <Link href="/founding-team" className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
                Consider a founding team role
              </Link>
              .
            </p>
          </div>
          <p className="max-w-3xl font-display text-[clamp(22px,2.4vw,30px)] uppercase leading-tight text-navy">{VOLUNTEER_REASSURANCE}</p>
        </Container>
      </section>

      {/* Sign up */}
      <section id="volunteer-form" aria-labelledby="form-h" className="scroll-mt-24 border-t border-line bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-3">
            <h2 id="form-h" className="font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none text-navy">
              If this mission speaks to you
            </h2>
            <p className="text-lg leading-relaxed text-copy">I&apos;d love to hear from you.</p>
          </div>
          <VolunteerForm />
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
