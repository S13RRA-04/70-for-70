import type { MetadataRoute } from "next";
import { US_STATES_GRID } from "@/lib/content/us-states";
import { slugifyResourceName } from "@/lib/content/resources";
import { getPublishedDirectory } from "@/lib/data/resource-directory";
import { getPublishedLiveEvents } from "@/lib/data/live-events";
import { PREMIERES } from "@/lib/content/premieres";
import { HAS_LISTED_AUCTION_ITEMS } from "@/lib/content/live-auction";
import { COMPLETED_RUCK_MISSIONS } from "@/lib/content/ruck-missions";
import { SITE_URL, TRI_BIKE_BUILD_URL, TRI_JOURNAL_PATH, TRI_JOURNAL_URL, TRI_PAGE_PATH } from "@/lib/constants";
import { getJournalEntries } from "@/lib/data/journal";
import { getBikeBuildLastUpdated } from "@/lib/content/building-the-bike";
import { isOrgLive } from "@/lib/launch-gate";
import { getVoiceGallery } from "@/lib/data/voices";
import { participantLandingPages, RESOURCE_PARTNERS_PATH } from "@/lib/content/resource-partners";
import { MISSION_BRIEF_ISSUES, MISSION_BRIEF_ISSUES_PATH, issuePath } from "@/lib/content/mission-brief-issues";

const ORG_ROUTES = [
  "", "/about", "/resources", "/veteran-brands", "/crisis",
  "/campaigns", TRI_PAGE_PATH, TRI_JOURNAL_PATH, "/campaigns/ruck", "/campaigns/stages",
  "/campaigns/stages/events", "/campaigns/seen", "/campaigns/22-for-the-22",
  "/campaigns/22-for-the-22/promokit", "/campaigns/22-for-the-22/rules",
  "/network", "/impact", "/standards", "/transparency", "/70k", "/donate",
  "/contact", "/privacy", "/terms", "/press", "/voices",
  "/voices/talent", "/voices/talent/recording-guide", "/voices/talent/permissions",
  "/roots", "/resources/check-in", "/advocacy", "/memorial", "/volunteer", "/ambassadors", "/founding-team",
  "/resource-partners", "/resource-partners/kit", "/newsletter", "/speaking",
  MISSION_BRIEF_ISSUES_PATH, ...MISSION_BRIEF_ISSUES.map(issuePath),
];

/**
 * `lastModified` is only set where a real date exists (a resource's
 * verification, a journal entry's publish date). Stamping static pages with
 * the request time told crawlers every page changed on every fetch, which
 * teaches them to ignore lastmod for the whole site.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isOrgLive()) return [{ url: `${SITE_URL}/`, lastModified: new Date() }];

  const orgEntries: MetadataRoute.Sitemap = ORG_ROUTES.map((path) => ({ url: `${SITE_URL}${path}` }));
  const stateEntries: MetadataRoute.Sitemap = US_STATES_GRID.map((state) => ({
    url: `${SITE_URL}/resources/${state.code.toLowerCase()}`,
  }));
  // The same published, de-duplicated list the detail pages render, so the sitemap never lists a URL that 404s.
  const { resources } = await getPublishedDirectory();
  const resourceEntries: MetadataRoute.Sitemap = resources.map((resource) => ({
    url: `${SITE_URL}/resources/${slugifyResourceName(resource.name)}`,
    ...(resource.verifiedDate && { lastModified: new Date(resource.verifiedDate) }),
  }));
  const [liveEvents, journalEntries, voices] = await Promise.all([getPublishedLiveEvents(), getJournalEntries(), getVoiceGallery()]);
  const campaignEntries: MetadataRoute.Sitemap = [
    // The bike build's lastModified tracks its newest timeline entry.
    { url: TRI_BIKE_BUILD_URL, lastModified: new Date(getBikeBuildLastUpdated()) },
    ...journalEntries.map((entry) => ({
      url: `${TRI_JOURNAL_URL}/${entry.slug}`,
      ...(entry.published_at && { lastModified: new Date(entry.published_at) }),
    })),
    ...COMPLETED_RUCK_MISSIONS.map((mission) => ({
      url: `${SITE_URL}/campaigns/ruck/missions/${mission.slug}`,
      lastModified: new Date(mission.date),
    })),
    ...(HAS_LISTED_AUCTION_ITEMS ? [{ url: `${SITE_URL}/campaigns/stages/auction` }] : []),
    ...PREMIERES.map((premiere) => ({ url: `${SITE_URL}${TRI_PAGE_PATH}/premiere/${premiere.slug}` })),
    ...participantLandingPages().map((participant) => ({ url: `${SITE_URL}${RESOURCE_PARTNERS_PATH}/${participant.slug}` })),
    ...voices.map((voice) => ({ url: `${SITE_URL}/voices/${voice.slug}`, lastModified: new Date(`${voice.publishedOn}T00:00:00Z`) })),
    ...liveEvents.map((event) => ({
      url: `${SITE_URL}/campaigns/stages/${event.slug}`,
      lastModified: new Date(event.updated_at),
    })),
  ];

  return [...orgEntries, ...campaignEntries, ...stateEntries, ...resourceEntries];
}
