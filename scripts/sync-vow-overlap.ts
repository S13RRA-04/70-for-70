/**
 * Monthly Veteran Ops Watch overlap sync.
 *
 * Marks which For The 22 directory listings are also listed on Veteran Ops
 * Watch (VOW) by setting resource_records.vow_slug, which drives the
 * "Vetted by Veteran Ops Watch" badge. It never changes any other field of a
 * listing.
 *
 * A listing matches only when BOTH:
 *   1. its name matches a VOW organization slug from VOW's public sitemap, and
 *   2. that VOW organization page links to the same website as the listing.
 * Shared domains (va.gov, .mil) and chapter-vs-national names are handled by
 * requiring both, per listing.
 *
 * Safety:
 *   - Aborts if VOW's sitemap looks truncated (too few organizations).
 *   - A VOW page that can't be fetched leaves that listing unchanged.
 *   - Aborts before writing if it would remove more than 15% of current
 *     badges (pass --force after checking the dry-run output).
 *
 * Usage (needs SUPABASE_SERVICE_ROLE_KEY; SUPABASE_URL defaults to the
 * project's):
 *   node scripts/sync-vow-overlap.ts --dry-run   # report only
 *   node scripts/sync-vow-overlap.ts             # write changes
 *
 * Runs monthly from .github/workflows/vow-sync.yml.
 */

import { appendFileSync } from "node:fs";

const SUPABASE_URL = process.env.SUPABASE_URL ?? "https://wjwgzphvpulkofvuksko.supabase.co";
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const DRY_RUN = process.argv.includes("--dry-run");
const FORCE = process.argv.includes("--force");

const VOW_ORIGIN = "https://veteranopswatch.org";
const USER_AGENT = "ForThe22-ResourceSync/1.0 (+https://forthe22.org)";
const REQUEST_GAP_MS = 500;
const MIN_SITEMAP_ORGS = 2000;
const MAX_REMOVAL_SHARE = 0.15;
const IGNORED_HOSTS = new Set(["googletagmanager.com", "google-analytics.com", "fonts.googleapis.com", "fonts.gstatic.com", "veteranopswatch.org"]);

interface Row {
  resource_key: string;
  name: string;
  url: string;
  vow_slug: string | null;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** fetch with retries on 429/5xx/network errors, honoring Retry-After. Returns null when it gives up. */
async function politeFetch(url: string, init: RequestInit = {}, tries = 4): Promise<Response | null> {
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const response = await fetch(url, { ...init, headers: { "User-Agent": USER_AGENT, ...init.headers } });
      if (response.status !== 429 && response.status < 500) return response;
      const retryAfter = Number(response.headers.get("retry-after"));
      await sleep(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 5000 * 3 ** (attempt - 1));
    } catch {
      await sleep(5000 * 3 ** (attempt - 1));
    }
  }
  return null;
}

function host(url: string): string {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
}

const sameSite = (a: string, b: string) => Boolean(a && b) && (a === b || a.endsWith(`.${b}`) || b.endsWith(`.${a}`));

const norm = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");

/** VOW slugs a listing's name could match: exact, or VOW's "<name>-official-…" page variants. */
function nameCandidates(name: string, vowSlugs: readonly string[]): string[] {
  const base = norm(name.split(/ — | - | \(|: /)[0]);
  const keys = new Set([base, norm(name)]);
  if (base.startsWith("the-")) keys.add(base.slice(4));
  const usable = [...keys].filter((key) => key.length >= 6);
  return vowSlugs.filter((slug) => usable.some((key) => slug === key || slug.startsWith(`${key}-official`))).sort().slice(0, 3);
}

async function supabase(path: string, init: RequestInit = {}): Promise<Response> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: SERVICE_KEY!, Authorization: `Bearer ${SERVICE_KEY}`, "Content-Type": "application/json", ...init.headers },
  });
  if (!response.ok) throw new Error(`Supabase ${init.method ?? "GET"} ${path} failed: ${response.status} ${await response.text()}`);
  return response;
}

async function loadRows(): Promise<Row[]> {
  const rows: Row[] = [];
  const pageSize = 1000;
  for (let from = 0; ; from += pageSize) {
    const response = await supabase("resource_records?select=resource_key,name,url,vow_slug&is_active=eq.true&order=resource_key", {
      headers: { Range: `${from}-${from + pageSize - 1}` },
    });
    const page = (await response.json()) as Row[];
    rows.push(...page);
    if (page.length < pageSize) return rows;
  }
}

async function loadVowSlugs(): Promise<string[]> {
  const response = await politeFetch(`${VOW_ORIGIN}/sitemap.xml`);
  if (!response?.ok) throw new Error(`Couldn't fetch VOW's sitemap (${response?.status ?? "network error"}).`);
  const xml = await response.text();
  const slugs = [...new Set([...xml.matchAll(/veteranopswatch\.org\/organizations\/([a-z0-9-]+)</g)].map((m) => m[1]))];
  if (slugs.length < MIN_SITEMAP_ORGS) throw new Error(`VOW's sitemap lists only ${slugs.length} organizations (expected ${MIN_SITEMAP_ORGS}+); aborting.`);
  return slugs;
}

const pageHostCache = new Map<string, Set<string> | null>();

/** Outbound hosts on a VOW organization page, or null if it couldn't be fetched. */
async function vowPageHosts(slug: string): Promise<Set<string> | null> {
  if (pageHostCache.has(slug)) return pageHostCache.get(slug)!;
  const response = await politeFetch(`${VOW_ORIGIN}/organizations/${slug}`);
  await sleep(REQUEST_GAP_MS);
  let hosts: Set<string> | null = null;
  if (response?.ok) {
    const html = await response.text();
    hosts = new Set([...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => host(m[1])).filter((h) => h && !IGNORED_HOSTS.has(h)));
  } else if (response?.status === 404) {
    hosts = new Set();
  }
  pageHostCache.set(slug, hosts);
  return hosts;
}

function summarize(lines: string[]) {
  const text = lines.join("\n");
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);
}

async function main() {
  if (!SERVICE_KEY) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set.");

  const [rows, vowSlugs] = await Promise.all([loadRows(), loadVowSlugs()]);
  console.log(`${rows.length} active listings; ${vowSlugs.length} VOW organizations.`);

  const added: { row: Row; slug: string }[] = [];
  const changed: { row: Row; slug: string }[] = [];
  const removed: Row[] = [];
  let unreachable = 0;
  let checked = 0;

  for (const row of rows) {
    const candidates = nameCandidates(row.name, vowSlugs);
    let next: string | null = null;
    let unknown = false;
    for (const slug of candidates) {
      const hosts = await vowPageHosts(slug);
      if (hosts === null) {
        unknown = true;
        continue;
      }
      if ([...hosts].some((h) => sameSite(host(row.url), h))) {
        next = slug;
        unknown = false;
        break;
      }
    }
    checked += candidates.length > 0 ? 1 : 0;
    if (checked > 0 && checked % 100 === 0) console.log(`…checked ${checked} name matches`);

    if (unknown && next === null) {
      unreachable += 1;
      continue; // couldn't confirm either way: leave this listing as it is
    }
    if (next === row.vow_slug) continue;
    if (next === null) removed.push(row);
    else if (row.vow_slug === null) added.push({ row, slug: next });
    else changed.push({ row, slug: next });
  }

  const currentlyMatched = rows.filter((row) => row.vow_slug).length;
  const lines = [
    `## Veteran Ops Watch overlap sync${DRY_RUN ? " (dry run)" : ""}`,
    "",
    `- Active listings: ${rows.length}; currently badged: ${currentlyMatched}`,
    `- Name matches checked against VOW pages: ${checked}`,
    `- New badges: ${added.length}`,
    `- Updated VOW page: ${changed.length}`,
    `- Badges removed: ${removed.length}`,
    `- Left unchanged (VOW page unreachable): ${unreachable}`,
    "",
    ...added.map(({ row, slug }) => `- ➕ ${row.name} → ${slug}`),
    ...changed.map(({ row, slug }) => `- 🔁 ${row.name}: ${row.vow_slug} → ${slug}`),
    ...removed.map((row) => `- ➖ ${row.name} (was ${row.vow_slug})`),
  ];

  if (currentlyMatched > 0 && removed.length / currentlyMatched > MAX_REMOVAL_SHARE && !FORCE) {
    summarize([...lines, "", `**Aborted:** this would remove ${removed.length} of ${currentlyMatched} badges. Check the list, then rerun with --force if it's right.`]);
    process.exitCode = 1;
    return;
  }

  if (!DRY_RUN) {
    const now = new Date().toISOString();
    const writes = [
      ...added.map(({ row, slug }) => ({ key: row.resource_key, slug })),
      ...changed.map(({ row, slug }) => ({ key: row.resource_key, slug })),
      ...removed.map((row) => ({ key: row.resource_key, slug: null })),
    ];
    for (const write of writes) {
      await supabase(`resource_records?resource_key=eq.${encodeURIComponent(write.key)}`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ vow_slug: write.slug, vow_matched_at: now }),
      });
    }
    lines.push("", `Wrote ${writes.length} change(s). The directory picks them up within about 5 minutes.`);
  }

  summarize(lines);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
