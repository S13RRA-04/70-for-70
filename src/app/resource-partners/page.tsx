import Link from "next/link";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { PillarNextSteps } from "@/components/shared/pillar-next-steps";
import { ResourcePartnerEnrollmentForm } from "@/components/resource-partners/enrollment-form";
import {
  AUDIENCE_LINKS,
  GENERAL_AUDIENCE_LINK,
  KIT_CONTENTS,
  NETWORK_PARTICIPANTS,
  PARTICIPATION_LEVELS,
  RESOURCE_NETWORK_NAME,
  RESOURCE_NETWORK_PRIVACY,
  RESOURCE_NETWORK_PROMISE,
  RESOURCE_NETWORK_TERMS,
  RESOURCE_PARTNER_AUDIENCES,
  RESOURCE_PARTNERS_HEADLINE,
  RESOURCE_PARTNERS_KIT_PATH,
  RESOURCE_PARTNERS_LEAD,
  RESOURCE_PARTNERS_PATH,
  STATE_LINKS,
  displayUrl,
} from "@/lib/content/resource-partners";
import { SITE_URL } from "@/lib/constants";
import { getActiveResourceCount } from "@/lib/data/resource-metrics";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${RESOURCE_NETWORK_NAME} for Organizations`,
  description:
    "A free program for police and fire departments, military installations, veterans service offices, hospitals, employers, churches, and universities to share For The 22's reviewed resource directory with the people they serve.",
  canonical: RESOURCE_PARTNERS_PATH,
});

const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 px-6 text-[15px] font-bold";
const sectionHeading = "font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none text-navy";
const eyebrow = "label-caps text-xs text-olive";

export default async function ResourcePartnersPage() {
  const resourceCount = await getActiveResourceCount();
  const countText = resourceCount ? `${new Intl.NumberFormat("en-US").format(resourceCount)} reviewed programs` : "reviewed programs";

  return (
    <>
      <PageHero pillar="mobilization" eyebrow={RESOURCE_NETWORK_NAME} title={RESOURCE_PARTNERS_HEADLINE} description={RESOURCE_PARTNERS_LEAD}>
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-3">
            <Link href="#enroll" className={`${btn} border-olive bg-olive text-white hover:bg-olive-dark`}>
              Join the network <span aria-hidden="true">→</span>
            </Link>
            <Link href={RESOURCE_PARTNERS_KIT_PATH} className={`${btn} border-navy bg-white text-navy hover:bg-paper`}>
              Get the distribution kit
            </Link>
          </div>
          <ul aria-label="Program terms" className="flex flex-wrap gap-2">
            {RESOURCE_NETWORK_TERMS.map((term) => (
              <li key={term} className="rounded-full border border-olive/30 bg-white px-3 py-1 text-xs font-semibold text-navy">
                {term}
              </li>
            ))}
          </ul>
        </div>
      </PageHero>

      {/* Why */}
      <section aria-labelledby="why-h" className="border-y border-line bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Why it matters</p>
            <h2 id="why-h" className={sectionHeading}>
              Help is easier to reach when it&apos;s already in the room
            </h2>
          </div>
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-copy">
            <p>
              Too many people who serve don&apos;t know what support exists, or don&apos;t ask. Our free directory lists {countText} for veterans, first
              responders, and their families, covering mental health, peer support, family and financial help, physical wellness, and more. Every listing is
              reviewed against our{" "}
              <Link href="/standards" className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
                published standards
              </Link>
              .
            </p>
            <p>
              Network partners put that directory in breakrooms, packets, inboxes, and intranets, so someone can find support quietly, on their own time. We
              aren&apos;t replacing your programs. We&apos;re adding to them.
            </p>
            <p className="font-display text-[clamp(20px,2.2vw,26px)] uppercase leading-tight text-navy">{RESOURCE_NETWORK_PROMISE}</p>
          </div>
        </Container>
      </section>

      {/* Who */}
      <section aria-labelledby="who-h" className="py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Who can join</p>
            <h2 id="who-h" className={sectionHeading}>
              Any organization that serves those who serve
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCE_PARTNER_AUDIENCES.map((audience) => (
              <li key={audience.title} className="flex flex-col gap-1 rounded-xl border border-line bg-white p-5">
                <h3 className="font-display text-[22px] uppercase leading-none text-navy">{audience.title}</h3>
                <p className="text-sm text-muted">{audience.contact}</p>
              </li>
            ))}
          </ul>
          {NETWORK_PARTICIPANTS.length > 0 && (
            <div className="flex flex-col gap-4 rounded-xl border border-olive/30 bg-white p-6">
              <h3 id="participants-h" className="font-display text-[24px] uppercase leading-none text-navy">
                Participating organizations
              </h3>
              <ul aria-labelledby="participants-h" className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                {NETWORK_PARTICIPANTS.map((participant) => (
                  <li key={participant.slug} className="flex flex-col">
                    {participant.url ? (
                      <a href={participant.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline underline-offset-2 hover:text-help">
                        {participant.name}
                      </a>
                    ) : (
                      <span className="font-semibold text-navy">{participant.name}</span>
                    )}
                    <span className="text-sm text-muted">
                      {participant.type} · {participant.area}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted">Listed with each organization&apos;s permission. Participation is not an endorsement by either party.</p>
            </div>
          )}
        </Container>
      </section>

      {/* Levels */}
      <section id="levels" aria-labelledby="levels-h" className="scroll-mt-24 border-y border-line bg-white py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className={eyebrow}>How to take part</p>
            <h2 id="levels-h" className={sectionHeading}>
              Three ways to participate
            </h2>
            <p className="text-lg leading-relaxed text-copy">None of them involve money. They&apos;re levels of involvement, not sponsorship tiers. Start anywhere and change anytime.</p>
          </div>
          <ol className="grid gap-4 lg:grid-cols-3">
            {PARTICIPATION_LEVELS.map((level, index) => (
              <li key={level.id} className="flex flex-col gap-3 rounded-xl border border-t-4 border-line border-t-olive bg-paper p-6">
                <p className="label-caps text-xs text-muted">
                  {String(index + 1).padStart(2, "0")} · {level.commitment}
                </p>
                <h3 className="font-display text-[26px] uppercase leading-none text-navy">{level.name}</h3>
                <p className="text-[15px] leading-relaxed text-copy">{level.body}</p>
                <ul className="mt-1 flex flex-col gap-1.5">
                  {level.examples.map((example) => (
                    <li key={example} className="flex gap-2 text-sm text-copy">
                      <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-olive" />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Kit */}
      <section id="kit" aria-labelledby="kit-h" className="scroll-mt-24 py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex max-w-3xl flex-col gap-3">
              <p className={eyebrow}>What you get</p>
              <h2 id="kit-h" className={sectionHeading}>
                A free distribution kit
              </h2>
              <p className="text-lg leading-relaxed text-copy">Everything is ready to print or send, so taking part adds no work for your staff.</p>
            </div>
            <Link href={RESOURCE_PARTNERS_KIT_PATH} className={`${btn} border-navy bg-navy text-white hover:bg-navy-hover`}>
              Open the kit <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {KIT_CONTENTS.map((item) => (
              <li key={item.title} className="flex flex-col gap-2 rounded-xl border border-line bg-white p-6">
                <h3 className="font-display text-[22px] uppercase leading-none text-navy">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-copy">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Audience links */}
      <section id="audience-links" aria-labelledby="links-h" className="scroll-mt-24 border-y border-line bg-white py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex max-w-3xl flex-col gap-3">
            <p className={eyebrow}>Audience links</p>
            <h2 id="links-h" className={sectionHeading}>
              Send people straight to what fits
            </h2>
            <p className="text-lg leading-relaxed text-copy">
              Each link opens the directory already filtered for that audience. Use them in emails, on your intranet, or on a website. Visitors can still
              change the filters themselves.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[GENERAL_AUDIENCE_LINK, ...AUDIENCE_LINKS, ...STATE_LINKS].map((link) => (
              <li key={link.id}>
                <Link
                  href={link.path}
                  className="group flex h-full flex-col gap-1 rounded-xl border border-line bg-paper p-5 transition-colors hover:border-olive"
                >
                  <span className="flex items-center justify-between gap-2 font-display text-[20px] uppercase leading-none text-navy">
                    {link.label}
                    <span aria-hidden="true" className="text-olive transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                  <span className="text-sm text-copy">{link.description}</span>
                  <span className="mt-1 break-all font-mono text-xs text-muted">{displayUrl(SITE_URL, link)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Privacy */}
      <section aria-labelledby="privacy-h" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Privacy</p>
            <h2 id="privacy-h" className={sectionHeading}>
              Reach without surveillance
            </h2>
          </div>
          <ul className="flex flex-col gap-3">
            {RESOURCE_NETWORK_PRIVACY.map((item) => (
              <li key={item} className="flex gap-3 text-lg leading-relaxed text-copy">
                <span aria-hidden="true" className="mt-[0.7em] h-2 w-2 shrink-0 rounded-full bg-olive" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Enroll */}
      <section id="enroll" aria-labelledby="enroll-h" className="scroll-mt-24 border-t border-line bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Enroll</p>
            <h2 id="enroll-h" className={sectionHeading}>
              Join the network
            </h2>
            <p className="text-lg leading-relaxed text-copy">
              Tell us about your organization and how you&apos;d like to share the directory. We&apos;ll follow up about printed materials and anything
              tailored to your community.
            </p>
            <p className="text-sm text-muted">
              Know a program that should be listed, or a listing that&apos;s out of date?{" "}
              <Link href="/resources#report" className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
                Tell us on the directory
              </Link>
              .
            </p>
          </div>
          <ResourcePartnerEnrollmentForm />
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
