import Link from "next/link";
import { ArrowRight, HandHeart, LifeBuoy, Megaphone, School, Users, UserPlus } from "lucide-react";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { SponsorInquiryForm } from "@/components/forms/sponsor-inquiry-form";
import { CONTACT_EMAIL } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact For The 22 about media, partnerships, sponsorships, ROOTS, volunteering, the founding team, or general questions. In crisis? Call 988 and press 1.",
  canonical: "/contact",
});

/**
 * Most visitors have a specific reason to reach out, and each one has a
 * better home than the general form: these route them there first. The
 * general form below still takes media, partnership, sponsorship, in-kind,
 * and general questions.
 */
const DOORS = [
  {
    icon: UserPlus,
    title: "Volunteer",
    body: "Lend your time and experience to help build For The 22.",
    href: "/volunteer",
    cta: "Volunteer",
  },
  {
    icon: Users,
    title: "Founding team",
    body: "Interested in a leadership or advisory role? See the open positions.",
    href: "/founding-team",
    cta: "See the roles",
  },
  {
    icon: School,
    title: "Schools & ROOTS",
    body: "Schools, educators, and community organizations interested in ROOTS For The 22.",
    href: "/roots?topic=school#roots-form",
    cta: "Contact ROOTS",
  },
  {
    icon: Megaphone,
    title: "Media",
    body: "Press kit, story ideas, verified facts, photos, and the founder bio.",
    href: "/press",
    cta: "Visit the newsroom",
  },
  {
    icon: HandHeart,
    title: "Suggest a resource",
    body: "Know a program that should be in the directory? Every submission is reviewed.",
    href: "/resources#ask",
    cta: "Go to the directory",
  },
] as const;

export default async function ContactPage(props: PageProps<"/contact">) {
  const searchParams = await props.searchParams;
  const itemParam = Array.isArray(searchParams.item) ? searchParams.item[0] : searchParams.item;

  return (
    <>
      <PageHero
        face="stage"
        eyebrow="Get in touch"
        title="Contact"
        description="Questions, partnerships, media, or ways to help: here's the fastest route to the right place."
      >
        <Link
          href="/crisis"
          className="inline-flex items-center gap-2 rounded-lg border-2 border-help bg-white px-4 py-3 text-sm font-semibold text-navy hover:bg-paper"
        >
          <LifeBuoy className="h-5 w-5 shrink-0 text-help" aria-hidden="true" />
          In crisis? Call or text 988 (veterans press 1), or call 911. Get help now
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </PageHero>

      {/* Find the right door */}
      <section aria-labelledby="doors-h" className="border-y border-line bg-white py-14 sm:py-16">
        <Container className="flex flex-col gap-6">
          <h2 id="doors-h" className="font-display text-[clamp(28px,3.2vw,40px)] uppercase leading-none text-navy">
            Find the right door
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DOORS.map((door) => (
              <li key={door.title}>
                <Link href={door.href} className="group flex h-full flex-col gap-2 rounded-xl border border-line bg-paper p-5 hover:border-navy">
                  <door.icon className="h-6 w-6 text-olive" aria-hidden="true" />
                  <span className="font-display text-[22px] uppercase leading-tight text-navy">{door.title}</span>
                  <span className="text-sm leading-relaxed text-copy">{door.body}</span>
                  <span className="mt-auto pt-2 text-sm font-bold text-help group-hover:text-help-dark group-hover:underline">
                    {door.cta} &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* General inquiries */}
      <section aria-labelledby="form-h" className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-3">
            <h2 id="form-h" className="font-display text-[clamp(28px,3.2vw,40px)] uppercase leading-none text-navy">
              Everything else
            </h2>
            <p className="text-base leading-relaxed text-copy">
              Partnerships, sponsorships, in-kind support, media requests, and general questions. Pick a topic and send a message.
            </p>
            {CONTACT_EMAIL && (
              <p className="text-sm text-muted">
                Prefer email?{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-navy underline underline-offset-2 hover:text-help">
                  {CONTACT_EMAIL}
                </a>
              </p>
            )}
          </div>
          <div className="rounded-xl border border-line bg-white p-6 shadow-[0_1px_0_#dedad0,0_12px_32px_rgba(18,30,61,0.06)] sm:p-8">
            <SponsorInquiryForm prefillItem={itemParam} />
          </div>
        </Container>
      </section>
    </>
  );
}
