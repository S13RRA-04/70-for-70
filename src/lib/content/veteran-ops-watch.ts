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
 * carry. It's stored on each resource_records row (vow_slug) and kept
 * current monthly by scripts/sync-vow-overlap.ts.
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

/** The matching organization page on VOW, for a listing the monthly sync matched. */
export function vowOrganizationUrl(vowSlug: string | undefined): string | undefined {
  return vowSlug ? `${VOW.url}organizations/${vowSlug}` : undefined;
}
