import { VOW_VETTED_LISTINGS } from "@/lib/content/veteran-ops-watch-listings";

/**
 * Veteran Ops Watch (VOW) — an independent, veteran-owned directory
 * (https://veteranopswatch.org/). A "Vetted by Veteran Ops Watch" badge on a
 * For The 22 listing means the same organization is listed in VOW's
 * directory, and VOW's founder, Edward Landry, personally vets every
 * organization VOW lists: by taking part in its program and/or through a
 * direct relationship with its leadership (Edward Landry to Cody Hitson,
 * December 2026).
 *
 * The overlap is per listing, not per website: shared domains (va.gov, .mil,
 * a national org's chapter pages) would otherwise badge listings VOW doesn't
 * carry. See `veteran-ops-watch-listings.ts` for how it's built.
 */
export const VOW = {
  name: "Veteran Ops Watch",
  url: "https://veteranopswatch.org/",
  /** Named on VOW's own About page; Navy veteran (1989–1995). */
  founder: "Edward Landry",
  logoSrc: "/partners/veteran-ops-watch-logo.png",
  /** On-page anchor for the explainer that each badge links to. */
  explainerId: "vow-vetted",
} as const;

/** True when this directory listing (by its /resources/:id slug) is one VOW also lists. */
export function isVowVetted(listingId: string): boolean {
  return Object.hasOwn(VOW_VETTED_LISTINGS, listingId);
}

/** The matching organization page on VOW, for listings it also carries. */
export function vowOrganizationUrl(listingId: string): string | undefined {
  const slug = VOW_VETTED_LISTINGS[listingId];
  return slug ? `${VOW.url}organizations/${slug}` : undefined;
}
