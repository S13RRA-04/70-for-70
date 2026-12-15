import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { BackToResults } from "@/components/resources/back-to-results";
import { DepressionCheckIn, type CheckInResource } from "@/components/resources/depression-check-in";
import { CHECK_IN_RECOMMENDATIONS, DEPRESSION_SIGNS } from "@/lib/content/depression-check-in";
import { getPublishedDirectoryItems } from "@/lib/data/resource-directory";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Depression Check-In",
  description:
    "Recognize the signs of depression and take a private, 2-minute check-in (the PHQ-9), then find programs for veterans, first responders, and their families.",
  canonical: "/resources/check-in",
});

/**
 * A static segment, so it takes precedence over /resources/[slug]. Only the
 * listings the check-in can suggest are sent to the client, and only if
 * they're currently published.
 */
export default async function DepressionCheckInPage() {
  const items = await getPublishedDirectoryItems();
  const wanted = new Set(Object.values(CHECK_IN_RECOMMENDATIONS).flatMap((group) => [...group.talk, ...group.care]));
  const resources: Record<string, CheckInResource> = {};
  for (const item of items) {
    if (wanted.has(item.id)) {
      resources[item.id] = { id: item.id, name: item.name, summary: item.summary, url: item.url, ...(item.startLabel && { startLabel: item.startLabel }) };
    }
  }

  return (
    <>
      <PageHero
        face="stage"
        pillar="connection"
        title="Depression check-in"
        description="Nine questions, about two minutes. Your answers stay in this browser. Nothing is sent, saved, or tracked."
      />
      <section className="pb-16 pt-2">
        <Container className="flex flex-col gap-8">
          <BackToResults />

          <section aria-labelledby="signs-h" className="flex flex-col gap-3 rounded-xl border border-line bg-white p-6 sm:p-8">
            <h2 id="signs-h" className="font-display text-2xl uppercase text-navy">Signs of depression</h2>
            <p className="max-w-3xl text-base text-copy">
              Depression isn&apos;t always sadness. For people trained to push through, it often shows up as anger, numbness, or
              pulling away. If several of these have stuck around for two weeks or more, it&apos;s worth checking in:
            </p>
            <ul className="grid max-w-4xl list-disc gap-x-8 gap-y-1 pl-5 text-base text-copy sm:grid-cols-2">
              {DEPRESSION_SIGNS.map((sign) => <li key={sign}>{sign}</li>)}
            </ul>
            <p className="max-w-3xl text-base text-copy">
              Depression is common and treatable. Noticing it is the first step, for yourself or for someone you serve with.
            </p>
          </section>

          <DepressionCheckIn resources={resources} />
        </Container>
      </section>
    </>
  );
}
