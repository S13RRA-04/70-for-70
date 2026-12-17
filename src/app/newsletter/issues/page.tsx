import Link from "next/link";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { MISSION_BRIEF_NAME, MISSION_BRIEF_PATH } from "@/lib/content/mission-brief";
import { MISSION_BRIEF_ISSUES_PATH, formatIssueDate, issuePath, issuesNewestFirst } from "@/lib/content/mission-brief-issues";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${MISSION_BRIEF_NAME} archive`,
  description: "Every issue of the Mission Brief, For The 22's monthly email update.",
  canonical: MISSION_BRIEF_ISSUES_PATH,
});

const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 border-navy bg-navy px-6 text-[15px] font-bold text-white hover:bg-navy-hover";

export default function MissionBriefArchivePage() {
  const issues = issuesNewestFirst();
  return (
    <>
      <PageHero
        eyebrow={MISSION_BRIEF_NAME}
        title="Past issues"
        description="Every issue of the Mission Brief, For The 22's monthly email update: progress, a resource worth knowing, new voices, and ways to help."
      >
        <div className="flex flex-wrap gap-3">
          <Link href={`${MISSION_BRIEF_PATH}#subscribe`} className={btn}>
            Get the Mission Brief <span aria-hidden="true">→</span>
          </Link>
        </div>
      </PageHero>

      <section aria-label="Issues" className="border-t border-line bg-white py-16 sm:py-20">
        <Container>
          <ol className="flex flex-col gap-4">
            {issues.map((issue) => (
              <li key={issue.slug}>
                <Link
                  href={issuePath(issue)}
                  className="group flex flex-col gap-2 rounded-xl border border-l-4 border-line border-l-navy bg-paper p-6 hover:border-l-help"
                >
                  <span className="label-caps text-xs text-steel">
                    {issue.edition} · <time dateTime={issue.publishedOn}>{formatIssueDate(issue.publishedOn)}</time>
                  </span>
                  <span className="font-display text-[clamp(24px,2.6vw,32px)] uppercase leading-none text-navy group-hover:text-help">{issue.title}</span>
                  <span className="text-[15px] leading-relaxed text-copy">{issue.summary}</span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
