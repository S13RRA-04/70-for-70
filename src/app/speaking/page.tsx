import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { CopyButton } from "@/components/shared/copy-button";
import { SpeakingRequestForm } from "@/components/speaking/speaking-request-form";
import { FOUNDER_BIO_SHORT, FOUNDER_INTRO } from "@/lib/content/press";
import { SPEAKING_HEADLINE, SPEAKING_LEAD, SPEAKING_PATH, SPEAKING_TERMS, TALKS } from "@/lib/content/speaking";
import { PERSONAL_PROJECT_DISCLOSURE } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Speaking",
  description: "Invite Cody Hitson, Navy veteran and founder of For The 22, to speak to your organization, congregation, school, or team.",
  canonical: SPEAKING_PATH,
});

const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 px-6 text-[15px] font-bold";
const sectionHeading = "font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none text-navy";
const eyebrow = "label-caps text-xs text-steel";

export default function SpeakingPage() {
  return (
    <>
      <PageHero
        eyebrow="Speaking"
        title={SPEAKING_HEADLINE}
        description={SPEAKING_LEAD}
        aside={
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-xl border border-line">
            <Image
              src="/press/photos/cody-hitson-headshot.jpg"
              alt="Cody Hitson, Navy veteran and founder of For The 22"
              fill
              sizes="320px"
              className="object-cover"
              priority
            />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Link href="#request" className={`${btn} border-navy bg-navy text-white hover:bg-navy-hover`}>
            Request a speaker <span aria-hidden="true">→</span>
          </Link>
          <Link href="#talks" className={`${btn} border-navy bg-white text-navy hover:bg-paper`}>
            See the talks
          </Link>
        </div>
      </PageHero>

      <section id="talks" aria-labelledby="talks-h" className="scroll-mt-24 border-y border-line bg-white py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Talks</p>
            <h2 id="talks-h" className={sectionHeading}>
              What Cody speaks about
            </h2>
            <p className="max-w-3xl text-lg leading-relaxed text-copy">Every talk can be shaped to your audience and your time slot, from a 10-minute roll call to a full keynote.</p>
          </div>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {TALKS.map((talk) => (
              <li key={talk.id} className="flex flex-col gap-3 rounded-xl border border-t-4 border-line border-t-navy bg-paper p-6">
                <h3 className="font-display text-[26px] uppercase leading-none text-navy">{talk.title}</h3>
                <p className="flex-1 text-[15px] leading-relaxed text-copy">{talk.summary}</p>
                <p className="text-sm text-muted">
                  <span className="font-semibold text-navy">Good for:</span> {talk.bestFor}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="about-h" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>About the speaker</p>
            <h2 id="about-h" className={sectionHeading}>
              Cody Hitson
            </h2>
          </div>
          <div className="flex flex-col gap-5">
            <p className="text-lg leading-relaxed text-copy">{FOUNDER_BIO_SHORT}</p>
            <div className="flex flex-col gap-3 rounded-xl border border-line bg-white p-5">
              <p className="text-sm font-semibold text-navy">Introduction for your host</p>
              <p className="text-[15px] leading-relaxed text-copy">{FOUNDER_INTRO}</p>
              <CopyButton text={FOUNDER_INTRO} label="Copy introduction" analyticsEvent="speaking_intro_copy" className="self-start" />
            </div>
            <p className="text-sm text-muted">
              Photos, longer bios, and interview topics are in the{" "}
              <Link href="/press" className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
                press kit
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      <section id="request" aria-labelledby="request-h" className="scroll-mt-24 border-t border-line bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Request</p>
            <h2 id="request-h" className={sectionHeading}>
              Invite Cody to speak
            </h2>
            <p className="text-lg leading-relaxed text-copy">Share the basics and Cody will reply personally about availability.</p>
            <p className="text-sm leading-relaxed text-muted">{SPEAKING_TERMS}</p>
            <p className="text-xs leading-relaxed text-muted">{PERSONAL_PROJECT_DISCLOSURE}</p>
          </div>
          <SpeakingRequestForm />
        </Container>
      </section>
    </>
  );
}
