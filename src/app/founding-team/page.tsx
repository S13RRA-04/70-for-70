import Link from "next/link";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { PillarNextSteps } from "@/components/shared/pillar-next-steps";
import { FoundingTeamForm } from "@/components/founding-team/founding-team-form";
import { InvolvementLanes } from "@/components/get-involved/involvement-lanes";
import { DIRECTOR_ROLES, FIRST_POSITIONS, FOUNDER, FOUNDING_TEAM_PATH, NONPROFIT_VISION, type Priority } from "@/lib/content/founding-team";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Founding Team",
  description:
    "Help build For The 22. We're recruiting a founding team: operations, community outreach, development, and communications leaders, plus legal, financial, and mental health education advisors.",
  canonical: FOUNDING_TEAM_PATH,
});

const PRIORITY_STYLE: Record<Priority, string> = {
  Critical: "bg-purpose text-white",
  High: "bg-navy text-white",
};

const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 px-6 text-[15px] font-bold";
const sectionHeading = "font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none text-navy";
const eyebrow = "label-caps text-xs text-olive";

const roleHref = (title: string) => `${FOUNDING_TEAM_PATH}?role=${encodeURIComponent(title)}#interest`;

export default async function FoundingTeamPage({ searchParams }: { searchParams: Promise<{ role?: string | string[] }> }) {
  const { role } = await searchParams;
  const defaultRole = typeof role === "string" ? role : undefined;

  return (
    <>
      <PageHero
        pillar="mobilization"
        eyebrow="Founding Team"
        title="Join the founding team"
        description="We're forming the team that will turn one veteran's mission into a lasting organization. Each role has a defined scope and a set weekly commitment, or as-needed advising."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="#interest" className={`${btn} border-olive bg-olive text-white hover:bg-olive-dark`}>
            Express interest <span aria-hidden="true">→</span>
          </Link>
          <Link href="#positions" className={`${btn} border-navy bg-white text-navy hover:bg-paper`}>
            See open roles
          </Link>
        </div>
      </PageHero>

      <InvolvementLanes current="founding-team" formAnchor="#interest" />

      {/* Leadership structure */}
      <section aria-labelledby="structure-h" className="border-y border-line bg-white py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Leadership structure</p>
            <h2 id="structure-h" className={sectionHeading}>Where the team is headed</h2>
          </div>

          <div className="flex flex-col items-stretch">
            <div className="mx-auto w-full max-w-2xl rounded-xl border border-t-4 border-line border-t-olive bg-paper p-6 text-center">
              <p className="label-caps text-xs text-olive">{FOUNDER.title}</p>
              <p className="mt-2 font-display text-[30px] uppercase leading-none text-navy">{FOUNDER.name}</p>
              <p className="mt-2 text-[15px] text-copy">{FOUNDER.scope}</p>
            </div>
            {/* connector: stem, then a rail across the four roles (desktop only) */}
            <div aria-hidden="true" className="mx-auto h-6 w-0.5 bg-line" />
            <div aria-hidden="true" className="mx-[12.5%] hidden h-0.5 bg-line lg:block" />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DIRECTOR_ROLES.map((director) => (
                <li key={director.id} className="relative flex flex-col gap-2 rounded-xl border border-line bg-white p-5 lg:mt-6">
                  <span aria-hidden="true" className="absolute -top-6 left-1/2 hidden h-6 w-0.5 bg-line lg:block" />
                  <h3 className="text-lg font-bold leading-tight text-navy">{director.title}</h3>
                  <p className="text-[15px] text-copy">{director.scope}</p>
                  {director.filledBy ? (
                    <p className="mt-auto pt-1 text-sm font-semibold text-navy">{director.filledBy}</p>
                  ) : (
                    <p className="mt-auto pt-1">
                      <span className="inline-block rounded-full bg-olive/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.1em] text-olive">Recruiting</span>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Who we need first */}
      <section id="positions" aria-labelledby="positions-h" className="scroll-mt-24 py-16 sm:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>Who we need first</p>
            <h2 id="positions-h" className={sectionHeading}>Open roles</h2>
            <p className="max-w-2xl text-base text-copy">
              Coordinators commit a few hours every week and can grow into the director roles above. Advisors lend professional
              expertise as needed. Looking for something more flexible?{" "}
              <Link href="/volunteer" className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
                Volunteer instead
              </Link>
              .
            </p>
          </div>
          <ul className="grid gap-4 md:grid-cols-2">
            {FIRST_POSITIONS.map((position) => (
              <li key={position.title} className="flex flex-col gap-3 rounded-xl border border-line bg-white p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.08em]", PRIORITY_STYLE[position.priority])}>
                    {position.priority}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">{position.area}</span>
                </div>
                <h3 className="font-display text-[26px] uppercase leading-none text-navy">{position.title}</h3>
                <p className="text-[15px] text-copy">{position.summary}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                  <span className="text-sm font-semibold text-navy">{position.commitment}</span>
                  <Link href={roleHref(position.title)} className="text-sm font-bold text-help underline underline-offset-2 hover:text-help-dark">
                    I&apos;m interested<span className="sr-only"> in {position.title}</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Vision for nonprofit development */}
      <section aria-labelledby="vision-h" className="bg-navy py-16 text-white sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="label-caps text-xs text-mist">Our vision</p>
            <h2 id="vision-h" className="mt-3 font-display text-[clamp(30px,3.6vw,44px)] uppercase leading-none">
              From a mission to an organization
            </h2>
          </div>
          <div className="flex flex-col gap-4 text-lg leading-relaxed text-mist">
            {NONPROFIT_VISION.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* Interest form */}
      <section id="interest" aria-labelledby="interest-h" className="scroll-mt-24 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-3">
            <h2 id="interest-h" className={sectionHeading}>Express interest</h2>
            <p className="text-base leading-relaxed text-copy">
              Tell me a little about yourself and the role that fits. I&apos;ll follow up personally to talk it through.
            </p>
            <p className="text-sm text-muted">
              Referring someone from your organization? Send them this page, and ask them to add your name under &ldquo;Referred by.&rdquo;
            </p>
          </div>
          <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
            <FoundingTeamForm key={defaultRole ?? "none"} defaultRole={defaultRole} />
          </div>
        </Container>
      </section>

      <PillarNextSteps current="mobilization" />
    </>
  );
}
