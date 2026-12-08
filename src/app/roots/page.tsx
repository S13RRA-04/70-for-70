import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { PillarNextSteps } from "@/components/shared/pillar-next-steps";
import { RootsInquiryForm, type RootsInterest } from "@/components/roots/roots-inquiry-form";
import {
  ROOTS_ACTIONS,
  ROOTS_CHALLENGES,
  ROOTS_EDUCATION_ORG,
  ROOTS_EDUCATION_TOPICS,
  ROOTS_METRICS,
  ROOTS_MISSION,
  ROOTS_NAME,
  ROOTS_OUTREACH,
  ROOTS_PARTICIPATING_SCHOOLS,
  ROOTS_PARTNERS,
  ROOTS_PATH,
  ROOTS_STATUS_TAG,
  ROOTS_TAGLINE,
  type RootsOrganization,
} from "@/lib/content/roots";
import { pageMetadata } from "@/lib/metadata";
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

const FAMILY_RESOURCES_HREF = "/resources?need=family";

const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 px-6 text-[15px] font-bold";
const btnPrimary = `${btn} border-navy bg-navy text-white hover:bg-navy-hover`;
const btnSecondary = `${btn} border-navy bg-white text-navy hover:bg-paper`;
const sectionHeading = "font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none text-navy";
const eyebrow = "label-caps text-xs text-roots-dark";
const textLink = "font-semibold text-help underline underline-offset-2 hover:text-help-dark";

/** Compact chips; a name with a public site links to it as text (never a logo). */
function OrganizationChips({ items }: { items: readonly RootsOrganization[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((org) => (
        <li key={org.name} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-navy">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-roots" />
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
      {/* 1. Hero */}
      <PageHero
        pillar="mobilization"
        eyebrow="Initiative"
        title={ROOTS_NAME}
        description={
          <>
            <span className="block font-display text-[clamp(22px,2.4vw,30px)] uppercase leading-tight text-roots-dark">{ROOTS_TAGLINE}</span>
            <span className="mt-3 block">{ROOTS_MISSION}</span>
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
        <div className="flex flex-col items-start gap-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-roots bg-roots-tint px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-roots-dark">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-roots" />
            {ROOTS_STATUS_TAG}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={`${ROOTS_PATH}?topic=school#roots-form`} className={btnPrimary}>
              For Schools
            </Link>
            <Link href={`${ROOTS_PATH}?topic=partner#roots-form`} className={btnSecondary}>
              For Partners
            </Link>
            <Link href={FAMILY_RESOURCES_HREF} className={btnSecondary}>
              For Families
            </Link>
          </div>
          <Link href="/crisis" className="text-sm font-semibold text-muted underline underline-offset-2 hover:text-help">
            In crisis? Get help now
          </Link>
        </div>
      </PageHero>

      {/* 2. Why it matters */}
      <section aria-labelledby="why-h" className="border-y border-line bg-white py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="flex flex-col gap-4">
            <p className={eyebrow}>Why it matters</p>
            <h2 id="why-h" className={sectionHeading}>Behind every uniform is a family</h2>
            <p className="text-lg leading-relaxed text-copy">
              Those who serve aren&apos;t the only ones who sacrifice. Service-connected kids carry challenges their classmates,
              teachers, and sometimes even their parents don&apos;t see. ROOTS helps them build the skills to name what they feel and
              ask for help, before small struggles become crises.
            </p>
            <blockquote className="mt-2 border-l-4 border-roots pl-5 font-display text-[clamp(22px,2.4vw,28px)] uppercase leading-tight text-navy">
              Children should never feel that they must carry the weight of service alone.
            </blockquote>
          </div>
          <div className="rounded-xl border border-line bg-paper p-6 sm:p-7">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-navy">What these kids may be carrying</h3>
            <ul className="mt-4 grid gap-x-6 gap-y-3 text-base text-copy sm:grid-cols-2">
              {ROOTS_CHALLENGES.map((challenge) => (
                <li key={challenge} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-roots" />
                  {challenge}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 3. What ROOTS does */}
      <section aria-labelledby="does-h" className="py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>What ROOTS does</p>
            <h2 id="does-h" className={sectionHeading}>Connect. Convene. Educate.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {ROOTS_ACTIONS.map((action) => (
              <article key={action.id} className="flex flex-col gap-3 rounded-xl border border-t-4 border-line border-t-roots bg-white p-7">
                <h3 className="font-display text-[28px] uppercase leading-none text-navy">{action.title}</h3>
                <p className="text-base leading-relaxed text-copy">{action.body}</p>
                {action.id === "educate" && (
                  <>
                    <ul aria-label="Topics" className="flex flex-wrap gap-1.5">
                      {ROOTS_EDUCATION_TOPICS.map((topicName) => (
                        <li key={topicName} className="rounded-full bg-roots-tint px-2.5 py-1 text-xs font-semibold text-roots-dark">
                          {topicName}
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm leading-relaxed text-copy">
                      After an introductory meeting with the{" "}
                      <a href={ROOTS_EDUCATION_ORG.url} target="_blank" rel="noopener noreferrer" className={textLink}>
                        {ROOTS_EDUCATION_ORG.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                      , we&apos;re exploring bringing its free curriculum and educator training to North Alabama schools.
                    </p>
                  </>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Where we're starting */}
      <section aria-labelledby="where-h" className="border-y border-line bg-white py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div className="flex flex-col gap-4">
            <p className={eyebrow}>Where we&apos;re starting</p>
            <h2 id="where-h" className={sectionHeading}>Huntsville, Alabama</h2>
            <p className="text-base leading-relaxed text-copy">
              Home to Redstone Arsenal and a large military, veteran, and first responder community, North Alabama is where ROOTS
              begins. We aim to complement programs like Alabama&apos;s Purple Star Schools, reach children of veterans and first
              responders too, and build a model other communities can copy.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-navy">Initial community outreach</h3>
            <OrganizationChips items={ROOTS_OUTREACH} />
            <p className="text-xs text-muted">
              Outreach has begun with these organizations. Being listed here doesn&apos;t mean an organization has partnered with,
              endorsed, or implemented ROOTS.
            </p>
          </div>
        </Container>
      </section>

      {/* Modular: renders only once there's something real to show. */}
      {(ROOTS_PARTNERS.length > 0 || ROOTS_PARTICIPATING_SCHOOLS.length > 0 || ROOTS_METRICS.length > 0) && (
        <section aria-labelledby="progress-h" className="py-16 sm:py-20">
          <Container className="flex flex-col gap-8">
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
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-navy">Partners</h3>
                <OrganizationChips items={ROOTS_PARTNERS} />
              </div>
            )}
            {ROOTS_PARTICIPATING_SCHOOLS.length > 0 && (
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-navy">Participating schools</h3>
                <OrganizationChips items={ROOTS_PARTICIPATING_SCHOOLS} />
              </div>
            )}
          </Container>
        </section>
      )}

      {/* 5. Get involved */}
      <section id="get-involved" aria-labelledby="involved-h" className="scroll-mt-24 py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Get involved</p>
            <h2 id="involved-h" className={sectionHeading}>Grow ROOTS with us</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <article className="flex flex-col gap-3 rounded-xl border border-t-4 border-line border-t-roots bg-white p-7">
              <h3 className="font-display text-[26px] uppercase leading-none text-navy">Schools and educators</h3>
              <p className="text-base leading-relaxed text-copy">
                We&apos;ll make introductions and connect your school with mental health education and community resources.
              </p>
              <Link href={`${ROOTS_PATH}?topic=school#roots-form`} className={cn(btnPrimary, "mt-auto self-start")}>
                Bring ROOTS to Your School
              </Link>
            </article>
            <article className="flex flex-col gap-3 rounded-xl border border-t-4 border-line border-t-roots bg-white p-7">
              <h3 className="font-display text-[26px] uppercase leading-none text-navy">Community organizations</h3>
              <p className="text-base leading-relaxed text-copy">
                Installations, veteran service organizations, first responder agencies, and advocacy groups: let&apos;s work together.
              </p>
              <Link href={`${ROOTS_PATH}?topic=community#roots-form`} className={cn(btnSecondary, "mt-auto self-start")}>
                Partner With ROOTS
              </Link>
            </article>
            <article className="flex flex-col gap-3 rounded-xl border border-t-4 border-line border-t-roots bg-white p-7">
              <h3 className="font-display text-[26px] uppercase leading-none text-navy">Families</h3>
              <p className="text-base leading-relaxed text-copy">
                Find trusted resources for the mental health and well-being of your family.
              </p>
              <div className="mt-auto flex flex-col items-start gap-2">
                <Link href={FAMILY_RESOURCES_HREF} className={btnSecondary}>
                  Explore Support Resources
                </Link>
                <Link href={`${ROOTS_PATH}?topic=family#roots-form`} className={cn(textLink, "text-sm")}>
                  Or contact ROOTS
                </Link>
              </div>
            </article>
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-l-4 border-line border-l-roots bg-roots-tint px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-[24px] uppercase leading-none text-navy">Volunteer with ROOTS</h3>
              <p className="mt-1.5 text-[15px] text-copy">
                Background in education, mental health, or community outreach? Lend your time and experience to help build ROOTS.
              </p>
            </div>
            <Link href="/volunteer" className={cn(btnSecondary, "shrink-0")}>
              Volunteer <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div id="roots-form" className="grid scroll-mt-24 gap-8 rounded-xl border border-line bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1.6fr]">
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-[30px] uppercase leading-none text-navy">Reach out to ROOTS</h3>
              <p className="text-base leading-relaxed text-copy">Tell us a little about yourself and we&apos;ll follow up.</p>
              <p className="text-sm text-muted">
                We only ask for what we need to get back to you. Please don&apos;t share information about individual students or
                children.
              </p>
            </div>
            <RootsInquiryForm key={defaultInterest ?? "none"} defaultInterest={defaultInterest} />
          </div>
        </Container>
      </section>

      {/* 6. Closing */}
      <section aria-labelledby="principle-h" className="bg-navy py-16 text-white sm:py-20">
        <Container className="flex flex-col items-start gap-5">
          <h2 id="principle-h" className="font-display text-[clamp(34px,4.4vw,56px)] uppercase leading-[1.02]">
            Service is a family sacrifice.
            <br />
            <span className="text-roots">Support should be a family commitment.</span>
          </h2>
          <p className="font-display text-2xl uppercase">Because 22 ≠ 0.</p>
          <p className="max-w-3xl border-l-4 border-roots pl-5 text-lg leading-relaxed text-mist">
            The sacrifices of one generation should not become the silent struggles of the next.
          </p>
        </Container>
      </section>

      <Container>
        <p className="py-8 text-sm text-muted">
          ROOTS For The 22 connects schools and families with education and resources. It does not provide clinical mental health
          services, counseling, diagnosis, or treatment, and it doesn&apos;t replace school counselors or mental health professionals.
          In crisis? Call or text 988, or call 911 in an emergency.{" "}
          <Link href="/crisis" className="text-help underline underline-offset-2 hover:text-help-dark">
            More crisis support
          </Link>
        </p>
      </Container>

      <PillarNextSteps current="mobilization" />
    </>
  );
}
