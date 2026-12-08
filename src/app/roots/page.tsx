import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { PillarNextSteps } from "@/components/shared/pillar-next-steps";
import { RootsInquiryForm, type RootsInterest } from "@/components/roots/roots-inquiry-form";
import {
  ROOTS_APPROACH,
  ROOTS_CHALLENGES,
  ROOTS_EDUCATION_ORG,
  ROOTS_EDUCATION_TOPICS,
  ROOTS_HERO_LINES,
  ROOTS_METRICS,
  ROOTS_MISSION,
  ROOTS_NAME,
  ROOTS_OUTREACH,
  ROOTS_PARTICIPATING_SCHOOLS,
  ROOTS_PARTNERS,
  ROOTS_PATH,
  ROOTS_STATUS,
  ROOTS_TAGLINE,
  type RootsOrganization,
} from "@/lib/content/roots";
import { pageMetadata } from "@/lib/metadata";
import { PILLAR_BORDER, PILLAR_TEXT } from "@/lib/pillars";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "ROOTS For The 22 | Supporting the Children of Those Who Serve",
  absoluteTitle: true,
  description:
    "ROOTS For The 22 connects schools and service-connected families with mental health education, emotional resilience programs, and trusted support resources.",
  canonical: ROOTS_PATH,
});

/** `?topic=` values the page's CTAs use to preselect the form's category. */
const TOPIC_INTERESTS: Record<string, RootsInterest> = {
  school: "ROOTS: School or District",
  educator: "ROOTS: Educator or Counselor",
  community: "ROOTS: Community Organization",
  family: "ROOTS: Family",
  partner: "ROOTS: Partnership",
};

const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 px-6 text-[15px] font-bold";
const btnPrimary = `${btn} border-navy bg-navy text-white hover:bg-navy-hover`;
const btnSecondary = `${btn} border-navy bg-white text-navy hover:bg-paper`;
const sectionHeading = "font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none text-navy";
const eyebrow = "label-caps text-xs text-roots-dark";

function OrganizationList({ items }: { items: readonly RootsOrganization[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {items.map((org) => (
        <li key={org.name} className="flex items-center gap-3 rounded-lg border border-line bg-white px-4 py-3 text-base font-semibold text-navy">
          <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-roots" />
          {org.url ? (
            <a href={org.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-help hover:underline">
              {org.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            org.name
          )}
        </li>
      ))}
    </ul>
  );
}

export default async function RootsPage({ searchParams }: { searchParams: Promise<{ topic?: string | string[] }> }) {
  const { topic } = await searchParams;
  const defaultInterest = typeof topic === "string" ? TOPIC_INTERESTS[topic] : undefined;

  return (
    <>
      <PageHero
        pillar="mobilization"
        eyebrow="Initiative"
        title={ROOTS_NAME}
        description={
          <>
            <span className="block font-display text-[clamp(24px,2.6vw,32px)] uppercase leading-tight text-roots-dark">{ROOTS_TAGLINE}</span>
            {ROOTS_HERO_LINES.map((line) => (
              <span key={line} className="mt-3 block">
                {line}
              </span>
            ))}
          </>
        }
        aside={
          <Image
            src="/brand/roots-logo.webp"
            alt="ROOTS For The 22 logo"
            width={640}
            height={640}
            priority
            className="mx-auto h-auto w-48 sm:w-full sm:max-w-[340px]"
          />
        }
      >
        <div className="flex flex-wrap gap-3">
          <Link href={`${ROOTS_PATH}?topic=school#roots-form`} className={btnPrimary}>
            Bring ROOTS to Your School
          </Link>
          <Link href={`${ROOTS_PATH}?topic=partner#roots-form`} className={btnSecondary}>
            Become a Community Partner
          </Link>
        </div>
      </PageHero>

      {/* Mission and current status */}
      <section aria-label="Mission and status" className="border-y border-line bg-roots-tint">
        <Container className="grid gap-6 py-10 md:grid-cols-[1.4fr_1fr] md:items-center">
          <p className="text-lg leading-relaxed text-navy">{ROOTS_MISSION}</p>
          <div className="rounded-lg border-l-4 border-roots bg-white px-5 py-4">
            <p className={eyebrow}>Current status</p>
            <p className="mt-1 text-[15px] text-copy">{ROOTS_STATUS}</p>
          </div>
        </Container>
      </section>

      {/* Why ROOTS matters */}
      <section aria-labelledby="why-h" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col gap-4">
            <p className={eyebrow}>Why ROOTS matters</p>
            <h2 id="why-h" className={sectionHeading}>Behind every uniform is a family</h2>
            <p className="text-lg leading-relaxed text-copy">
              Children of military personnel, veterans, and first responders may face emotional challenges that aren&apos;t always
              visible to their peers, educators, or even their parents.
            </p>
            <p className="text-base leading-relaxed text-copy">
              ROOTS addresses these challenges through proactive education, reducing stigma, and encouraging healthy emotional
              development before difficulties escalate into crises.
            </p>
            <p className="font-display text-2xl uppercase leading-tight text-navy">
              Children should never feel that they must carry the weight of service alone.
            </p>
          </div>
          <ul className="grid gap-2.5 self-start sm:grid-cols-2">
            {ROOTS_CHALLENGES.map((challenge) => (
              <li key={challenge} className="flex gap-3 rounded-lg border border-line bg-white p-4 text-[15px] text-copy">
                <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-roots" />
                {challenge}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Our approach: the three pillars */}
      <section aria-labelledby="approach-h" className="border-y border-line bg-white py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Our approach</p>
            <h2 id="approach-h" className={sectionHeading}>Rooted in our three pillars</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {ROOTS_APPROACH.map((item) => (
              <article key={item.pillar} className={cn("flex flex-col gap-3 rounded-xl border border-t-4 border-line bg-paper p-7", PILLAR_BORDER[item.pillar])}>
                <h3 className={cn("font-display text-[28px] uppercase leading-none", PILLAR_TEXT[item.pillar])}>{item.title}</h3>
                <p className="text-base leading-relaxed text-copy">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Mental health education */}
      <section aria-labelledby="education-h" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-4">
            <p className={eyebrow}>Mental health education</p>
            <h2 id="education-h" className={sectionHeading}>Age-appropriate tools, from established educators</h2>
            <p className="text-base leading-relaxed text-copy">
              ROOTS is pursuing collaboration with established educational organizations to make age-appropriate mental health
              education more accessible to students and educators.
            </p>
            <p className="text-base leading-relaxed text-copy">
              Following an introductory meeting with the{" "}
              <a href={ROOTS_EDUCATION_ORG.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
                {ROOTS_EDUCATION_ORG.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              , For The 22 is exploring opportunities to introduce its free mental health education curriculum and educator training to
              schools throughout North Alabama.
            </p>
            <p className="rounded-lg border-l-4 border-roots bg-roots-tint px-5 py-4 text-[15px] text-navy">
              ROOTS does not replace school counseling services or mental health professionals. It complements their work by
              connecting educators with established resources.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-xl border border-line bg-white p-6 sm:p-8">
            <h3 className="font-display text-2xl uppercase text-navy">Educational opportunities may include</h3>
            <ul className="grid gap-x-6 gap-y-2 text-base text-copy sm:grid-cols-2">
              {ROOTS_EDUCATION_TOPICS.map((topic) => (
                <li key={topic} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-roots" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Starting where we serve */}
      <section aria-labelledby="where-h" className="border-y border-line bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-4">
            <p className={eyebrow}>Starting where we serve</p>
            <h2 id="where-h" className={sectionHeading}>Huntsville, Alabama</h2>
            <p className="text-base leading-relaxed text-copy">
              Home to Redstone Arsenal and a substantial military, veteran, and first responder population, North Alabama is a
              meaningful place to strengthen support for service-connected children.
            </p>
            <p className="text-base leading-relaxed text-copy">
              ROOTS seeks to complement existing military family support, including Alabama&apos;s Purple Star Schools program, while
              expanding support to children of veterans and first responders.
            </p>
            <p className="text-base leading-relaxed text-copy">
              The long-term goal is a sustainable, replicable model that can serve communities across the United States.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-2xl uppercase text-navy">Initial community outreach</h3>
            <OrganizationList items={ROOTS_OUTREACH} />
            <p className="text-sm text-muted">
              Outreach has begun with these organizations. Being listed here doesn&apos;t mean an organization has partnered with,
              endorsed, or implemented ROOTS.
            </p>
          </div>
        </Container>
      </section>

      {/* Modular: each renders only once there's something real to show. */}
      {(ROOTS_PARTNERS.length > 0 || ROOTS_PARTICIPATING_SCHOOLS.length > 0 || ROOTS_METRICS.length > 0) && (
        <section aria-labelledby="progress-h" className="py-16 sm:py-20">
          <Container className="flex flex-col gap-10">
            <h2 id="progress-h" className={sectionHeading}>ROOTS so far</h2>
            {ROOTS_METRICS.length > 0 && (
              <dl className="grid gap-4 sm:grid-cols-3">
                {ROOTS_METRICS.map((metric) => (
                  <div key={metric.label} className="rounded-xl border border-t-4 border-line border-t-roots bg-white p-6">
                    <dt className="text-sm text-muted">{metric.label}</dt>
                    <dd className="font-display text-[44px] leading-none text-navy">{metric.value}</dd>
                    <dd className="mt-2 text-xs text-muted">Source: {metric.source}</dd>
                  </div>
                ))}
              </dl>
            )}
            {ROOTS_PARTNERS.length > 0 && (
              <div className="flex flex-col gap-4">
                <h3 className="font-display text-2xl uppercase text-navy">Partners</h3>
                <OrganizationList items={ROOTS_PARTNERS} />
              </div>
            )}
            {ROOTS_PARTICIPATING_SCHOOLS.length > 0 && (
              <div className="flex flex-col gap-4">
                <h3 className="font-display text-2xl uppercase text-navy">Participating schools</h3>
                <OrganizationList items={ROOTS_PARTICIPATING_SCHOOLS} />
              </div>
            )}
          </Container>
        </section>
      )}

      {/* Get involved */}
      <section id="get-involved" aria-labelledby="involved-h" className="scroll-mt-24 py-16 sm:py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Get involved</p>
            <h2 id="involved-h" className={sectionHeading}>Grow ROOTS with us</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <article className="flex flex-col gap-3 rounded-xl border border-t-4 border-line border-t-roots bg-white p-7">
              <h3 className="font-display text-[26px] uppercase leading-none text-navy">For schools and educators</h3>
              <p className="text-base leading-relaxed text-copy">
                Want more mental health education resources for your students? ROOTS can make introductions and connect your school
                with educational organizations and community resources.
              </p>
              <Link href={`${ROOTS_PATH}?topic=school#roots-form`} className={cn(btnPrimary, "mt-auto self-start")}>
                Bring ROOTS to Your School
              </Link>
            </article>
            <article className="flex flex-col gap-3 rounded-xl border border-t-4 border-line border-t-roots bg-white p-7">
              <h3 className="font-display text-[26px] uppercase leading-none text-navy">For community organizations</h3>
              <p className="text-base leading-relaxed text-copy">
                Military installations, veteran service organizations, first responder agencies, educational organizations, and
                mental health advocacy groups: let&apos;s explore working together.
              </p>
              <Link href={`${ROOTS_PATH}?topic=community#roots-form`} className={cn(btnSecondary, "mt-auto self-start")}>
                Partner With ROOTS
              </Link>
            </article>
            <article className="flex flex-col gap-3 rounded-xl border border-t-4 border-line border-t-roots bg-white p-7">
              <h3 className="font-display text-[26px] uppercase leading-none text-navy">For families</h3>
              <p className="text-base leading-relaxed text-copy">
                Find trusted resources that support the mental health and emotional well-being of service-connected families.
              </p>
              <Link href="/resources?need=family" className={cn(btnSecondary, "mt-auto self-start")}>
                Explore Support Resources
              </Link>
            </article>
          </div>

          <div id="roots-form" className="grid scroll-mt-24 gap-8 rounded-xl border border-line bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1.6fr]">
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-[30px] uppercase leading-none text-navy">Reach out to ROOTS</h3>
              <p className="text-base leading-relaxed text-copy">
                Schools, educators, community organizations, families, and potential partners: tell us a little about yourself and
                we&apos;ll follow up.
              </p>
              <p className="text-sm text-muted">
                We only ask for what we need to get back to you. Please don&apos;t share information about individual students or
                children.
              </p>
            </div>
            <RootsInquiryForm key={defaultInterest ?? "none"} defaultInterest={defaultInterest} />
          </div>
        </Container>
      </section>

      {/* Founding principle and vision */}
      <section aria-labelledby="principle-h" className="bg-navy py-16 text-white sm:py-20">
        <Container className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center">
          <div className="flex flex-col gap-3">
            <p className="label-caps text-xs text-roots">Founding principle</p>
            <h2 id="principle-h" className="font-display text-[clamp(34px,4.4vw,56px)] uppercase leading-[1.02]">
              Service is a family sacrifice.
              <br />
              <span className="text-roots">Support should be a family commitment.</span>
            </h2>
            <p className="font-display text-2xl uppercase">Because 22 ≠ 0.</p>
          </div>
          <div className="flex flex-col gap-3 border-l-4 border-roots pl-6">
            <p className="label-caps text-xs text-roots">Long-term vision</p>
            <p className="text-lg leading-relaxed text-mist">
              That every child of a military service member, veteran, or first responder has access to the emotional education,
              understanding, and community support they need to thrive, wherever their family serves.
            </p>
            <p className="text-lg font-semibold leading-relaxed">
              The sacrifices of one generation should not become the silent struggles of the next.
            </p>
          </div>
        </Container>
      </section>

      <Container>
        <p className="py-8 text-sm text-muted">
          ROOTS For The 22 facilitates mental health education and connections to resources. It does not provide clinical mental health
          services, counseling, diagnosis, or treatment. If a child or adult is in crisis, call or text 988, or call 911 in an
          emergency. <Link href="/crisis" className="text-help underline underline-offset-2 hover:text-help-dark">More crisis support</Link>
        </p>
      </Container>

      <PillarNextSteps current="mobilization" />
    </>
  );
}
