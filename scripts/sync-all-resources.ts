import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";

import type { Resource } from "../src/lib/content/resources";

const require = createRequire(import.meta.url);
const { classifyOrganization } = require("../src/lib/resources/organization-type.ts") as typeof import("../src/lib/resources/organization-type");
const { RESOURCES } = require("../src/lib/content/resources.ts") as typeof import("../src/lib/content/resources");
const { VERIFIED_PATHWAY_RESOURCES } = require("../src/lib/resources/verified-pathway-resources.ts") as typeof import("../src/lib/resources/verified-pathway-resources");
const { VERIFIED_EXPANSION_RESOURCES } = require("../src/lib/resources/verified-expansion-resources.ts") as typeof import("../src/lib/resources/verified-expansion-resources");
const { VERIFIED_GAP_RESOURCES } = require("../src/lib/resources/verified-gap-resources.ts") as typeof import("../src/lib/resources/verified-gap-resources");
const { VERIFIED_VET_CENTER_RESOURCES } = require("../src/lib/resources/verified-vet-center-resources.ts") as typeof import("../src/lib/resources/verified-vet-center-resources");
const { VERIFIED_VA_HEALTH_CARE_RESOURCES } = require("../src/lib/resources/verified-va-health-care-resources.ts") as typeof import("../src/lib/resources/verified-va-health-care-resources");
const { VERIFIED_VA_BENEFIT_OFFICE_RESOURCES } = require("../src/lib/resources/verified-va-benefit-office-resources.ts") as typeof import("../src/lib/resources/verified-va-benefit-office-resources");
const { VERIFIED_FISHER_HOUSE_RESOURCES } = require("../src/lib/resources/verified-fisher-house-resources.ts") as typeof import("../src/lib/resources/verified-fisher-house-resources");
const { VERIFIED_NONPROFIT_EXPANSION_RESOURCES } = require("../src/lib/resources/verified-nonprofit-expansion-resources.ts") as typeof import("../src/lib/resources/verified-nonprofit-expansion-resources");
const { VERIFIED_SSVF_RESOURCES } = require("../src/lib/resources/verified-ssvf-resources.ts") as typeof import("../src/lib/resources/verified-ssvf-resources");

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const supabaseCli = resolve(projectRoot, "node_modules/supabase/dist/supabase.js");
const RETIRED_RESOURCE_KEYS = new Set([
  "100-club-of-minnesota",
  "9line-veteran-services",
  "alaska-hero-flight",
  "alaska-native-veterans-association",
  "alaska-state-chaplain-s-foundation",
  "braach-shepherds-0-veterans",
  "burlington-vet-center",
  "buckeye-adaptive-sports",
  "california-veterans-legal-task-force",
  "code-blue-support",
  "connecticut-firefighters-foundation",
  "council-bluffs-vet-center",
  "ct-fallen-police-officers-memorial-foundation",
  "davenport-vet-center",
  "dubuque-vet-center",
  "fort-dodge-vet-center",
  "have-alaska",
  "indiana-gold-star-families",
  "indiana-warrior-partnership",
  "iowa-city-vet-center",
  "liberty-house",
  "maine-heroes",
  "new-jersey-housing-and-mortgage-finance-agency-njhmfa-veterans-programs",
  "ohio-department-of-veterans-services-military-family-relief-fund",
  "operation-code",
  "rallypoint",
  "shepherd-s-cove-ministries",
  "southern-law-enforcement-foundation",
  "the-100-club-of-connecticut",
  "the-hundred-club-of-indiana",
  "the-mission-continues",
  "us-military-endurance-sports-usmes",
  "va-omaha-regional-benefit-office",
  "volunteers-of-america-illinois-veterans-services",
  "waterloo-vet-center",
]);

function resourceKey(resource: Pick<Resource, "name">): string {
  return resource.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

// Later, more deeply verified sources enrich matching bundled records.
const resourcesByKey = new Map<string, Resource>();
for (const resource of [...RESOURCES, ...VERIFIED_EXPANSION_RESOURCES, ...VERIFIED_PATHWAY_RESOURCES, ...VERIFIED_GAP_RESOURCES, ...VERIFIED_VET_CENTER_RESOURCES, ...VERIFIED_VA_HEALTH_CARE_RESOURCES, ...VERIFIED_VA_BENEFIT_OFFICE_RESOURCES, ...VERIFIED_FISHER_HOUSE_RESOURCES, ...VERIFIED_NONPROFIT_EXPANSION_RESOURCES, ...VERIFIED_SSVF_RESOURCES]) {
  const key = resourceKey(resource);
  resourcesByKey.set(key, { ...(resourcesByKey.get(key) ?? {}), ...resource } as Resource);
}

const allRows = [...resourcesByKey.entries()].map(([key, resource]) => ({
  resource_key: key,
  name: resource.name,
  url: resource.url,
  description: resource.description,
  organization_type: classifyOrganization(resource) ?? null,
  verification_status: resource.verificationStatus ?? (resource.verifiedDate ? "reviewed" : "pending-review"),
  why_included: resource.whyIncluded ?? null,
  need_category_ids: resource.needCategoryIds,
  audience_tags: resource.audienceTags,
  situational_tags: resource.situationalTags ?? [],
  service_tags: resource.serviceTags ?? [],
  service_type: resource.serviceType ?? null,
  delivery_methods: resource.deliveryMethods ?? [],
  application_status: resource.applicationStatus ?? "unknown",
  review_due: resource.reviewDue ?? null,
  verification_url: resource.verificationUrl ?? null,
  cost: resource.cost,
  geographic_scope: resource.geographicScope,
  state: resource.state ?? null,
  crisis_resource: resource.crisisResource ?? false,
  crisis_audience: resource.crisisAudience ?? null,
  phone: resource.phone ?? null,
  text_contact: resource.text ?? null,
  hours: resource.hours ?? null,
  veteran_led: resource.veteranLed ?? null,
  first_responder_led: resource.firstResponderLed ?? null,
  faith_based: resource.faithBased ?? null,
  faith_affiliation_source: resource.faithAffiliationSource ?? null,
  peer_led: resource.peerLed ?? null,
  virtual_available: resource.virtualAvailable ?? null,
  in_person_available: resource.inPersonAvailable ?? null,
  self_referral: resource.selfReferral ?? null,
  employer_involvement_required: resource.employerInvolvementRequired ?? null,
  anonymous_initial_contact: resource.anonymousInitialContact ?? null,
  outside_agency_provider: resource.outsideAgencyProvider ?? null,
  insurance_required: resource.insuranceRequired ?? null,
  referral_required: resource.referralRequired ?? null,
  application_required: resource.applicationRequired ?? null,
  documentation_required: resource.documentationRequired ?? null,
  confidentiality_policy_url: resource.confidentialityPolicyUrl ?? null,
  eligibility: resource.eligibility ?? null,
  availability: resource.availability ?? null,
  last_verified_at: resource.verifiedDate ?? null,
  verification_source: resource.verificationUrl ?? null,
  is_active: !RETIRED_RESOURCE_KEYS.has(key),
}));

// --only=gap / --only=vet-centers syncs just the records in that file, leaving every
// other row (including fixes applied directly in the database) untouched.
const onlyArgument = process.argv.find((argument) => argument.startsWith("--only="))?.slice("--only=".length);
const ONLY_SOURCES: Record<string, Resource[]> = { gap: VERIFIED_GAP_RESOURCES, "vet-centers": VERIFIED_VET_CENTER_RESOURCES, "va-health-care": VERIFIED_VA_HEALTH_CARE_RESOURCES, "va-benefit-offices": VERIFIED_VA_BENEFIT_OFFICE_RESOURCES, "fisher-houses": VERIFIED_FISHER_HOUSE_RESOURCES, "nonprofits": VERIFIED_NONPROFIT_EXPANSION_RESOURCES, "ssvf": VERIFIED_SSVF_RESOURCES };
if (onlyArgument && !ONLY_SOURCES[onlyArgument]) throw new Error(`--only supports: ${Object.keys(ONLY_SOURCES).join(", ")}`);
const onlyKeys = onlyArgument ? new Set(ONLY_SOURCES[onlyArgument].map(resourceKey)) : null;
// --key=<resource_key> (repeatable) narrows the sync to specific records, e.g.
// one newly added listing, so nothing else in the database is rewritten.
const keyArguments = process.argv.filter((argument) => argument.startsWith("--key=")).map((argument) => argument.slice("--key=".length));
const unknownKeys = keyArguments.filter((key) => !resourcesByKey.has(key));
if (unknownKeys.length > 0) throw new Error(`Unknown resource key(s): ${unknownKeys.join(", ")}`);
const rows = allRows
  .filter((row) => !onlyKeys || onlyKeys.has(row.resource_key))
  .filter((row) => keyArguments.length === 0 || keyArguments.includes(row.resource_key));
const dryRun = process.argv.includes("--dry-run");

const columns = Object.keys(rows[0]);
const assignments = columns
  .filter((column) => column !== "resource_key")
  .map((column) => {
    if (column === "verification_status") {
      return `${column} = case
        when excluded.${column} = 'pending-review' and resource_records.${column} <> 'pending-review'
          then resource_records.${column}
        else excluded.${column}
      end`;
    }
    if (column === "last_verified_at" || column === "verification_source") {
      return `${column} = coalesce(excluded.${column}, resource_records.${column})`;
    }
    if (column === "is_active") {
      return `${column} = resource_records.${column} and excluded.${column}`;
    }
    return `${column} = excluded.${column}`;
  })
  .concat("updated_at = now()")
  .join(",\n      ");

function buildSql(batch: typeof rows): string {
  const payload = JSON.stringify(batch);
  if (payload.includes("$resource_json$")) throw new Error("Resource payload contains the SQL delimiter.");

  return `
begin;
with source as (
  select *
  from jsonb_populate_recordset(
    null::public.resource_records,
    $resource_json$${payload}$resource_json$::jsonb
  )
)
insert into public.resource_records (${columns.join(", ")}, updated_at)
select ${columns.join(", ")}, now()
from source
on conflict (resource_key) do update set
      ${assignments};
commit;
`;
}

function buildRetirementSql(): string {
  const payload = JSON.stringify([...RETIRED_RESOURCE_KEYS]);
  return `
update public.resource_records
set is_active = false, updated_at = now()
where resource_key in (
  select jsonb_array_elements_text($retired_keys$${payload}$retired_keys$::jsonb)
);
`;
}

if (dryRun) {
  console.log(`Dry run: would sync ${rows.length} resources.`);
  for (const row of rows) console.log(`  ${row.resource_key}${row.state ? ` (${row.state})` : ""}`);
  process.exit(0);
}

const sqlPath = resolve(tmpdir(), `forthe22-resource-sync-${process.pid}.sql`);
try {
  const batchSize = 100;
  const offsetArgument = process.argv.find((argument) => argument.startsWith("--offset="));
  const startingOffset = offsetArgument ? Number(offsetArgument.slice("--offset=".length)) : 0;
  if (!Number.isInteger(startingOffset) || startingOffset < 0 || startingOffset > rows.length) {
    throw new Error("--offset must be an integer within the resource row range.");
  }

  for (let offset = startingOffset; offset < rows.length; offset += batchSize) {
    const batch = rows.slice(offset, offset + batchSize);
    writeFileSync(sqlPath, buildSql(batch), "utf8");
    execFileSync(process.execPath, [supabaseCli, "db", "query", "--linked", "--file", sqlPath], {
      cwd: projectRoot,
      stdio: "inherit",
    });
    console.log(`Synced ${Math.min(offset + batch.length, rows.length)} of ${rows.length} resources.`);
  }

  writeFileSync(sqlPath, buildRetirementSql(), "utf8");
  execFileSync(process.execPath, [supabaseCli, "db", "query", "--linked", "--file", sqlPath], {
    cwd: projectRoot,
    stdio: "inherit",
  });
} finally {
  rmSync(sqlPath, { force: true });
}

console.log(`Synced ${rows.length} unique resources to resource_records.`);
