import Link from "next/link";
import { MessageSquareText, Phone } from "lucide-react";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { MemorialForm } from "@/components/forms/memorial-form";
import { SITE_URL } from "@/lib/constants";
import { getApprovedMemorials } from "@/lib/data/memorials";
import { breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { MEMORIAL_SERVICE_LABELS } from "@/lib/validation/memorial";
import type { MemorialRow } from "@/types/database";

export const metadata = pageMetadata({
  title: "Memorial Wall: Honoring Those We've Lost",
  description:
    "Honor a service member or first responder who is no longer with us. Share their name and a little of who they were, and they'll be remembered on the For The 22 memorial wall.",
  canonical: "/memorial",
});

const BREADCRUMB_JSON_LD = breadcrumbJsonLd([
  { name: "Home", url: SITE_URL },
  { name: "Memorial Wall", url: `${SITE_URL}/memorial` },
]);

function years(entry: MemorialRow): string | null {
  if (entry.birth_year && entry.death_year) return `${entry.birth_year} – ${entry.death_year}`;
  if (entry.death_year) return `Lost ${entry.death_year}`;
  if (entry.birth_year) return `Born ${entry.birth_year}`;
  return null;
}

function MemorialCard({ entry }: { entry: MemorialRow }) {
  const span = years(entry);
  const service = [MEMORIAL_SERVICE_LABELS[entry.service_type], entry.service_detail].filter(Boolean).join(" · ");
  return (
    <article
      id={`memorial-${entry.id}`}
      aria-labelledby={`memorial-${entry.id}-name`}
      className="flex h-full scroll-mt-28 flex-col gap-3 rounded-xl border border-line border-t-4 border-t-navy bg-white p-6 sm:p-7"
    >
      <h3 id={`memorial-${entry.id}-name`} className="text-balance font-display text-3xl uppercase leading-none text-navy">
        {entry.honoree_name}
      </h3>
      <p className="text-sm font-semibold text-copy">
        {service}
        {span && <span className="font-normal text-muted"> · {span}</span>}
      </p>
      {entry.hometown && <p className="-mt-2 text-sm text-muted">{entry.hometown}</p>}
      <p className="whitespace-pre-line text-base leading-relaxed text-copy">{entry.bio}</p>
      {entry.remembered_by && (
        <p className="mt-auto border-t border-line pt-3 text-sm italic text-muted">&mdash; {entry.remembered_by}</p>
      )}
    </article>
  );
}

export default async function MemorialPage() {
  const memorials = await getApprovedMemorials();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScriptProps(BREADCRUMB_JSON_LD)} />
      <PageHero
        pillar="connection"
        eyebrow="Memorial wall"
        title="Remembering Those We've Lost"
        description="A place to honor the service members and first responders who are no longer with us, however we lost them. Share a name and a little of who they were, and they'll be remembered here."
      >
        <a
          href="#share"
          className="action-control inline-flex min-h-[50px] items-center bg-navy px-6 font-bold text-white hover:bg-navy-hover"
        >
          Honor someone
        </a>
      </PageHero>

      <section aria-label="Memorial wall" className="border-y border-line bg-paper py-16 sm:py-20">
        <Container>
          <SectionHeading
            size="secondary"
            eyebrow="Their names"
            title="We carry them with us"
          />
          {memorials.length > 0 ? (
            <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {memorials.map((entry) => (
                <li key={entry.id}>
                  <MemorialCard entry={entry} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-copy">
              Every name is read by our team before it goes on the wall. The first names will appear here soon.
            </p>
          )}
        </Container>
      </section>

      <section id="share" aria-label="Share their name" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <Container className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <SectionHeading size="secondary" eyebrow="Honor someone" title="Share their name" />
            <p className="text-lg leading-relaxed text-copy">
              Tell us about a veteran, service member, or first responder you&apos;ve lost: who they were, how they
              served, what you want people to remember.
            </p>
            <p className="text-base leading-relaxed text-copy">
              A person on our team reads every entry before it&apos;s published. Your own name and email stay private.
            </p>
          </div>
          <MemorialForm />
        </Container>
      </section>

      <section aria-label="Support" className="border-t border-line bg-paper py-12">
        <Container>
          <div className="flex flex-col gap-5 rounded-xl bg-help p-6 text-white lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl text-base leading-relaxed">
              <strong className="block font-display text-2xl font-normal uppercase leading-tight">
                Grief is heavy. You don&apos;t have to carry it alone.
              </strong>
              Call or text 988 any time. Veterans, press 1. Survivors of loss can also find support in our{" "}
              <Link href="/resources" className="font-bold underline underline-offset-2">
                resource directory
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:988" className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-white px-5 font-bold text-navy hover:bg-paper">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call 988
              </a>
              <a href="sms:838255" className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-white px-5 font-bold hover:bg-white/10">
                <MessageSquareText className="h-4 w-4" aria-hidden="true" /> Veterans: text 838255
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
