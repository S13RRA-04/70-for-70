import { VERIFIED_EXPANSION_RESOURCES } from "@/lib/resources/verified-expansion-resources";
import { VERIFIED_PATHWAY_RESOURCES } from "@/lib/resources/verified-pathway-resources";
import { VERIFIED_GAP_RESOURCES } from "@/lib/resources/verified-gap-resources";
import { VERIFIED_VET_CENTER_RESOURCES } from "@/lib/resources/verified-vet-center-resources";
import { VERIFIED_VA_HEALTH_CARE_RESOURCES } from "@/lib/resources/verified-va-health-care-resources";
import { VERIFIED_VA_BENEFIT_OFFICE_RESOURCES } from "@/lib/resources/verified-va-benefit-office-resources";
import { VERIFIED_FISHER_HOUSE_RESOURCES } from "@/lib/resources/verified-fisher-house-resources";
import { VERIFIED_NONPROFIT_EXPANSION_RESOURCES } from "@/lib/resources/verified-nonprofit-expansion-resources";
import { VERIFIED_SSVF_RESOURCES } from "@/lib/resources/verified-ssvf-resources";

/** All official-source-verified records that augment or update the bundled directory. */
export const VERIFIED_RESOURCES = [
  ...VERIFIED_EXPANSION_RESOURCES,
  ...VERIFIED_PATHWAY_RESOURCES,
  ...VERIFIED_GAP_RESOURCES,
  ...VERIFIED_VET_CENTER_RESOURCES,
  ...VERIFIED_VA_HEALTH_CARE_RESOURCES,
  ...VERIFIED_VA_BENEFIT_OFFICE_RESOURCES,
  ...VERIFIED_FISHER_HOUSE_RESOURCES,
  ...VERIFIED_NONPROFIT_EXPANSION_RESOURCES,
  ...VERIFIED_SSVF_RESOURCES,
];
