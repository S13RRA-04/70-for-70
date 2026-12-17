import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/shared/container";
import { MISSION_BRIEF_NAME, MISSION_BRIEF_PATH } from "@/lib/content/mission-brief";
import {
  MISSION_BRIEF_ISSUES,
  MISSION_BRIEF_ISSUES_PATH,
  formatIssueDate,
  getIssue,
  issuePath,
  type IssueBlock,
  type IssueLink,
} from "@/lib/content/mission-brief-issues";
import { pageMetadata } from "@/lib/metadata";

/** One Mission Brief issue, as a web page. The same data renders its email (src/lib/email/mission-brief-email.ts). */

export function generateStaticParams() {
  return MISSION_BRIEF_ISSUES.map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata(props: PageProps<"/newsletter/issues/[slug]">) {
  const { slug } = await props.params;
  const issue = getIssue(slug);
  if (!issue) return { robots: { index: false } };
  return pageMetadata({
    title: `${issue.title} — ${MISSION_BRIEF_NAME}, ${issue.edition.split(" | ")[0]}`,
    description: issue.summary,
    canonical: issuePath(issue),
  });
}

const textLink = "font-semibold text-help underline underline-offset-2 hover:text-help-dark";
const btnBase = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] border-2 px-6 text-[15px] font-bold";

function IssueAnchor({ link, className, children }: { link: IssueLink; className: string; children: React.ReactNode }) {
  const external = /^https?:/.test(link.href);
  return external ? (
    <a href={link.href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link href={link.href} className={className}>
      {children}
    </Link>
  );
}

function Block({ block }: { block: IssueBlock }) {
  switch (block.type) {
    case "p":
      return <p className="text-[17px] leading-relaxed text-copy">{block.text}</p>;
    case "h3":
      return <h3 className="mt-4 text-xl font-bold text-navy">{block.text}</h3>;
    case "link":
      return (
        <p>
          <IssueAnchor link={block.link} className={textLink}>
            {block.link.label} <span aria-hidden="true">→</span>
          </IssueAnchor>
        </p>
      );
    case "buttons":
      return (
        <div className="mt-2 flex flex-wrap gap-3">
          {block.links.map((link, i) => (
            <IssueAnchor
              key={link.href}
              link={link}
              className={`${btnBase} ${i === 0 ? "border-navy bg-navy text-white hover:bg-navy-hover" : "border-navy bg-white text-navy hover:bg-paper"}`}
            >
              {link.label} <span aria-hidden="true">→</span>
            </IssueAnchor>
          ))}
        </div>
      );
    case "stats":
      return (
        <div className="flex flex-col gap-3">
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {block.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1 rounded-xl border border-line bg-white p-5 text-center">
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="font-display text-[34px] leading-none text-navy">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-muted">{block.note}</p>
        </div>
      );
    case "signature":
      return (
        <p className="mt-2 flex flex-col">
          <span className="text-lg font-bold text-navy">{block.name}</span>
          <span className="text-sm text-muted">{block.title}</span>
        </p>
      );
  }
}

export default async function MissionBriefIssuePage(props: PageProps<"/newsletter/issues/[slug]">) {
  const { slug } = await props.params;
  const issue = getIssue(slug);
  if (!issue) notFound();

  return (
    <article>
      <header className="bg-navy py-14 text-white sm:py-20">
        <Container className="flex flex-col gap-4">
          <p className="label-caps text-xs text-white/80">
            <Link href={MISSION_BRIEF_ISSUES_PATH} className="underline underline-offset-2 hover:text-white">
              {MISSION_BRIEF_NAME}
            </Link>{" "}
            · {issue.edition} · <time dateTime={issue.publishedOn}>{formatIssueDate(issue.publishedOn)}</time>
          </p>
          <h1 className="font-display text-[clamp(40px,6vw,72px)] uppercase leading-none">{issue.title}</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-white/85">{issue.summary}</p>
        </Container>
      </header>

      {issue.sections.map((section, i) =>
        section.kind === "banner" ? (
          <div key={i} className="bg-navy py-8">
            <Container className="flex justify-center">
              <Image src={section.image} alt={section.alt} width={section.width} height={section.height} sizes="(min-width: 640px) 450px, 90vw" className="h-auto w-full max-w-[450px]" />
            </Container>
          </div>
        ) : (
          <section key={i} aria-labelledby={`s${i}-h`} className={`border-t border-line py-12 sm:py-16 ${section.tone === "sand" ? "bg-paper" : "bg-white"}`}>
            <Container className="flex max-w-3xl flex-col gap-4">
              <p className="label-caps text-xs text-olive">{section.kicker}</p>
              <h2 id={`s${i}-h`} className="font-display text-[clamp(28px,3.4vw,40px)] uppercase leading-none text-navy">
                {section.heading}
              </h2>
              {section.blocks.map((block, j) => (
                <Block key={j} block={block} />
              ))}
            </Container>
          </section>
        ),
      )}

      <section aria-label="More from the Mission Brief" className="border-t border-line py-12">
        <Container className="flex flex-wrap gap-x-6 gap-y-2 text-copy">
          <Link href={MISSION_BRIEF_ISSUES_PATH} className={textLink}>
            All issues
          </Link>
          <Link href={`${MISSION_BRIEF_PATH}#subscribe`} className={textLink}>
            Get the next one in your inbox
          </Link>
        </Container>
      </section>
    </article>
  );
}
