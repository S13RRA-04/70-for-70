import Link from "next/link";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { EmailSignupForm } from "@/components/forms/email-signup-form";
import {
  MISSION_BRIEF_CONTENTS,
  MISSION_BRIEF_HEADLINE,
  MISSION_BRIEF_LEAD,
  MISSION_BRIEF_MAILING_ADDRESS,
  MISSION_BRIEF_NAME,
  MISSION_BRIEF_PATH,
  MISSION_BRIEF_PROMISES,
} from "@/lib/content/mission-brief";
import { MISSION_BRIEF_ISSUES_PATH, formatIssueDate, issuePath, latestIssue } from "@/lib/content/mission-brief-issues";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: MISSION_BRIEF_NAME,
  description: MISSION_BRIEF_LEAD,
  canonical: MISSION_BRIEF_PATH,
});

const sectionHeading = "font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none text-navy";

export default function NewsletterPage() {
  const latest = latestIssue();
  return (
    <>
      <PageHero eyebrow={MISSION_BRIEF_NAME} title={MISSION_BRIEF_HEADLINE} description={MISSION_BRIEF_LEAD}>
        <div id="subscribe" className="flex max-w-xl scroll-mt-24 flex-col gap-3">
          <EmailSignupForm idleLabel="Get the Mission Brief" />
          <ul className="flex flex-col gap-1 text-sm text-muted">
            {MISSION_BRIEF_PROMISES.map((promise) => (
              <li key={promise}>{promise}</li>
            ))}
          </ul>
        </div>
      </PageHero>

      <section aria-labelledby="inside-h" className="border-y border-line bg-white py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <h2 id="inside-h" className={sectionHeading}>
            In every issue
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MISSION_BRIEF_CONTENTS.map((item) => (
              <li key={item.title} className="flex flex-col gap-2 rounded-xl border border-t-4 border-line border-t-navy bg-paper p-5">
                <h3 className="font-display text-[22px] uppercase leading-none text-navy">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-copy">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {latest ? (
        <section aria-labelledby="latest-h" className="bg-paper py-16 sm:py-20">
          <Container className="flex flex-col gap-5">
            <h2 id="latest-h" className={sectionHeading}>
              The latest issue
            </h2>
            <Link href={issuePath(latest)} className="group flex max-w-3xl flex-col gap-2 rounded-xl border border-l-4 border-line border-l-navy bg-white p-6 hover:border-l-help">
              <span className="label-caps text-xs text-steel">
                {latest.edition} · <time dateTime={latest.publishedOn}>{formatIssueDate(latest.publishedOn)}</time>
              </span>
              <span className="font-display text-[clamp(24px,2.6vw,32px)] uppercase leading-none text-navy group-hover:text-help">{latest.title}</span>
              <span className="text-[15px] leading-relaxed text-copy">{latest.summary}</span>
            </Link>
            <p className="text-copy">
              {MISSION_BRIEF_MAILING_ADDRESS ? "New subscribers get this issue by email right away. " : null}
              <Link href={MISSION_BRIEF_ISSUES_PATH} className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
                See all past issues
              </Link>
              .
            </p>
          </Container>
        </section>
      ) : null}

      <section aria-label="More ways to follow" className="py-14">
        <Container className="flex flex-col gap-2 text-copy">
          <p>
            Rather follow along as it happens? Read the{" "}
            <Link href="/campaigns/journal" className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
              campaign journal
            </Link>
            . See how your email is handled in our{" "}
            <Link href="/privacy" className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
              privacy policy
            </Link>
            .
          </p>
        </Container>
      </section>
    </>
  );
}
