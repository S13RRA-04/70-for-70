import type { Resource } from "@/lib/content/resources";

export type OrganizationType = NonNullable<Resource["organizationType"]>;

type ClassifiableOrganization = Pick<Resource, "name" | "url" | "description" | "organizationType">;

const GOVERNMENT_EVIDENCE = /\b(?:federally-run|state-operated|state-run|state organization|government program|county-operated|city-operated|municipal program)\b/i;
const NONPROFIT_EVIDENCE = /(?:\b501\s*\(c\)\s*\(3\)|\b501c3\b|\bnonprofit\b|\bnon-profit\b|\bnot-for-profit\b)/i;
const COMMERCIAL_EVIDENCE = /\b(?:for-profit|commercial provider|private practice)\b/i;
const PEER_COMMUNITY_EVIDENCE = /\b(?:peer-led|volunteer-led|mutual-support|mutual support)\b/i;

/**
 * Uses only explicit record data and authoritative domain classes. A `.org`
 * hostname, a fee, or a provider's name alone is not evidence of legal status.
 */
export function classifyOrganization(resource: ClassifiableOrganization): OrganizationType | undefined {
  if (resource.organizationType) return resource.organizationType;

  let hostname = "";
  try {
    hostname = new URL(resource.url).hostname.toLowerCase();
  } catch {
    // URL validity is handled by the resource-standards audit.
  }

  if (hostname === "va.gov" || hostname.endsWith(".va.gov") || hostname.endsWith(".gov") || hostname.endsWith(".mil")) {
    return "government";
  }
  if (hostname.endsWith(".edu")) return "education";

  const evidence = `${resource.name} ${resource.description}`;
  if (GOVERNMENT_EVIDENCE.test(evidence)) return "government";
  if (NONPROFIT_EVIDENCE.test(evidence)) return "nonprofit";
  if (COMMERCIAL_EVIDENCE.test(evidence)) return "commercial";
  if (PEER_COMMUNITY_EVIDENCE.test(evidence)) return "peer-community";
  return undefined;
}

export function organizationTypeLabel(type: OrganizationType): string {
  switch (type) {
    case "government": return "Government";
    case "nonprofit": return "Nonprofit";
    case "commercial": return "Commercial";
    case "peer-community": return "Community / peer";
    case "education": return "Education";
    case "other": return "Other organization";
  }
}
