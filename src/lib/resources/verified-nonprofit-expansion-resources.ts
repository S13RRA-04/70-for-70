import type { Resource } from "@/lib/content/resources";

const VERIFIED_DATE = "2026-12-11";
const REVIEW_DUE = "2027-06-11";
const VOLATILE_REVIEW_DUE = "2027-03-11";
/** Research convention: a cost the organization's own site doesn't state. The directory omits this value rather than showing it. */
const COST_NOT_STATED = "Not stated on the org's own site";

/**
 * December 2026 expansion toward 2,500 listings: nonprofits and programs for
 * the directory's thinnest audiences (corrections, healthcare workers, injured
 * officers), the District of Columbia, and national programs it was missing.
 * Every field was checked against the organization's own site on
 * VERIFIED_DATE; unknowns are left unset, and costs a site doesn't state use
 * COST_NOT_STATED.
 */
export const VERIFIED_NONPROFIT_EXPANSION_RESOURCES: Resource[] = [
  // ---------------------------------------------------------------------
  // Corrections
  // ---------------------------------------------------------------------
  {
    name: "Desert Waters Correctional Outreach",
    url: "https://desertwaters.com/",
    description: "Nonprofit focused on the well-being of corrections staff: training for all staff, new staff, supervisors, special teams, and families, self-paced courses, coaching, and Correctional Oasis, a free monthly online publication.",
    needCategoryIds: ["mental-health", "family-support"], audienceTags: ["Corrections", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide and online",
    phone: "719-784-4727",
    eligibility: "Corrections professionals, their agencies, and their families.",
    serviceTags: ["training", "coaching", "mental-health-education"], serviceType: "Training & education", deliveryMethods: ["Online", "In-person"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://desertwaters.com/",
  },
  {
    name: "Correctional Peace Officers Foundation (CPOF)",
    url: "https://cpof.org/",
    description: "National nonprofit supporting the surviving families of correctional officers who die in the line of duty, with a Catastrophic Assistance Program and scholarships for members.",
    needCategoryIds: ["financial-assistance", "family-support"], audienceTags: ["Corrections", "Survivor", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide",
    phone: "(916) 928-0061",
    eligibility: "Surviving families of fallen correctional officers; assistance and scholarship programs are for CPOF members — see the site to apply.",
    serviceTags: ["survivor-support", "emergency-financial-assistance", "scholarships"], serviceType: "Financial assistance", deliveryMethods: ["Online"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://cpof.org/",
  },

  // ---------------------------------------------------------------------
  // First responders
  // ---------------------------------------------------------------------
  {
    name: "The Wounded Blue",
    url: "https://thewoundedblue.org/",
    description: "National nonprofit dedicated to law enforcement officers injured or disabled in the line of duty and their families: peer support from trained officer advocates, counseling and legal referrals, benefits navigation, and emergency help.",
    needCategoryIds: ["mental-health", "financial-assistance", "legal-benefits"], audienceTags: ["Law Enforcement", "Disabled", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide",
    phone: "833-892-8255 (833-TWB-TALK)",
    text: "Text BLUE to 877-810-0911",
    eligibility: "Law enforcement officers injured or disabled in the line of duty, and their families.",
    serviceTags: ["peer-support", "benefits-navigation", "information-referral", "emergency-financial-assistance"], serviceType: "Peer support", deliveryMethods: ["Telephone", "Text"], applicationStatus: "ongoing", selfReferral: true, peerLed: true, firstResponderLed: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: VOLATILE_REVIEW_DUE, verificationUrl: "https://thewoundedblue.org/",
  },
  {
    name: "The Code 9 Project",
    url: "https://www.thecode9project.org/",
    description: "Nonprofit working to prevent PTSD and suicide among first responders, emergency medical personnel, Veterans, and their families, through a 24-hour helpline and intensive one- and two-day programs.",
    needCategoryIds: ["mental-health", "family-support"], audienceTags: ["First Responder", "EMS", "Veteran", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide",
    phone: "844-467-3247 (844-HOPE-247)", hours: "24/7 helpline",
    serviceTags: ["helpline", "suicide-prevention", "training"], serviceType: "Helpline & training", deliveryMethods: ["Telephone", "In-person"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: VOLATILE_REVIEW_DUE, verificationUrl: "https://www.thecode9project.org/",
  },
  {
    name: "22ZERO",
    url: "https://22zero.org/",
    description: "Heals active service members, Veterans, first responders, and Gold and Green Star families from trauma through integrated peer coaching, with suicide prevention programs and tactical resiliency training.",
    needCategoryIds: ["mental-health"], audienceTags: ["Active Military", "Veteran", "First Responder", "Gold Star", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide",
    phone: "800-221-9154",
    availability: "For non-emergency support; in a crisis, call 911 or call or text 988 (Veterans, press 1).",
    serviceTags: ["peer-coaching", "trauma-recovery", "suicide-prevention"], serviceType: "Peer coaching", deliveryMethods: ["Telephone", "Online"], applicationStatus: "ongoing", selfReferral: true, peerLed: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://22zero.org/",
  },
  {
    name: "REBOOT Recovery — Military & First Responder Courses",
    url: "https://rebootrecovery.com/",
    description: "Trauma healing courses that help people overcome trauma together, with dedicated Military REBOOT and First Responder REBOOT courses. Join a course near you or online, or train to lead one.",
    needCategoryIds: ["mental-health", "purpose-community"], audienceTags: ["Veteran", "Active Military", "First Responder", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide and online",
    serviceTags: ["trauma-recovery", "mutual-support"], serviceType: "Peer support group", deliveryMethods: ["In-person", "Online"], applicationStatus: "ongoing", selfReferral: true, peerLed: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://rebootrecovery.com/",
  },

  // ---------------------------------------------------------------------
  // Healthcare workers
  // ---------------------------------------------------------------------
  {
    name: "Physician Support Line",
    url: "https://www.physiciansupportline.com/",
    description: "Free, confidential, anonymous peer support line staffed by volunteer psychiatrists for U.S. physicians and medical students. Call about any issue; no appointment needed. It is not a crisis line.",
    needCategoryIds: ["mental-health"], audienceTags: ["Healthcare"], cost: "Free", geographicScope: "Nationwide",
    phone: "1-888-409-0141",
    eligibility: "U.S. physicians and medical students.", availability: "Call any time to request a callback from a volunteer. In a crisis, call or text 988, call 911, or go to the nearest emergency department.",
    serviceTags: ["peer-support", "helpline"], serviceType: "Peer support line", deliveryMethods: ["Telephone"], applicationStatus: "ongoing", selfReferral: true, anonymousInitialContact: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.physiciansupportline.com/",
  },
  {
    name: "The Emotional PPE Project",
    url: "https://emotionalppe.org/",
    description: "Volunteer-run nonprofit that connects healthcare workers with hundreds of pro bono therapists through its directory, to reduce the stigma, cost, and access barriers that keep healthcare workers from getting mental health care.",
    needCategoryIds: ["mental-health"], audienceTags: ["Healthcare"], cost: "Free — therapists in the directory work pro bono", geographicScope: "Nationwide",
    eligibility: "Healthcare workers.",
    serviceTags: ["therapist-directory", "individual-therapy"], serviceType: "Directory", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://emotionalppe.org/",
  },
  {
    name: "Nurses House",
    url: "https://www.nurseshouse.org/",
    description: "Nurse-managed national fund that gives short-term financial assistance to registered nurses who can't work because of illness or injury.",
    needCategoryIds: ["financial-assistance"], audienceTags: ["Healthcare"], cost: "Free", geographicScope: "Nationwide",
    phone: "518-240-8008",
    eligibility: "Registered nurses in the U.S. who are unable to work due to illness or injury.",
    serviceTags: ["emergency-financial-assistance"], serviceType: "Financial assistance", deliveryMethods: ["Online"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.nurseshouse.org/",
  },

  // ---------------------------------------------------------------------
  // District of Columbia
  // ---------------------------------------------------------------------
  {
    name: "Friendship Place — Veterans First",
    url: "https://friendshipplace.org/programs-outreach/veterans-first/",
    description: "Rapid rehousing and homelessness prevention for Veterans and their families in the Washington, D.C. area, using the Housing First model, with case management aimed at housing stability.",
    needCategoryIds: ["housing-transportation", "family-support"], audienceTags: ["Veteran", "Family"], cost: COST_NOT_STATED, geographicScope: "Washington, D.C. area", state: "District of Columbia",
    phone: "202-658-9599 (intake)",
    eligibility: "Veterans and their families who are homeless or at risk of homelessness; call the intake line to be screened.",
    serviceTags: ["rapid-rehousing", "homelessness-prevention", "case-management"], serviceType: "Housing assistance", deliveryMethods: ["In-person", "Telephone"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: VOLATILE_REVIEW_DUE, verificationUrl: "https://friendshipplace.org/programs-outreach/veterans-first/",
  },
  {
    // Not veteran-specific: listed because DC had almost no local housing listings.
    name: "Pathways to Housing DC",
    url: "https://pathwaystohousingdc.org/",
    description: "Housing First nonprofit working to end homelessness and support recovery for people with complex health challenges in D.C., with Housing First teams, street outreach, an urgent care clinic, and a downtown day services center.",
    needCategoryIds: ["housing-transportation", "mental-health"], audienceTags: ["Veteran", "Disabled"], cost: COST_NOT_STATED, geographicScope: "Washington, D.C., and Montgomery County, MD", state: "District of Columbia",
    phone: "202-529-2972",
    eligibility: "People experiencing homelessness with mental illness, substance use, or other serious health challenges; see the site's referrals and eligibility page.",
    situationalTags: ["addiction-recovery"],
    serviceTags: ["housing-first", "street-outreach", "case-management"], serviceType: "Housing assistance", deliveryMethods: ["In-person"], applicationStatus: "ongoing", referralRequired: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://pathwaystohousingdc.org/",
  },
  {
    // Not veteran-specific: general civil legal aid in DC.
    name: "Legal Aid DC",
    url: "https://www.legalaiddc.org/",
    description: "Civil legal help for D.C. residents in housing, family law and domestic violence, public benefits, consumer, and immigration cases, plus a reentry justice project.",
    needCategoryIds: ["legal-benefits"], audienceTags: ["Veteran", "Family"], cost: COST_NOT_STATED, geographicScope: "Washington, D.C.", state: "District of Columbia",
    phone: "(202) 628-1161",
    serviceTags: ["civil-legal-aid"], serviceType: "Legal aid", deliveryMethods: ["Telephone", "In-person"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.legalaiddc.org/",
  },

  // ---------------------------------------------------------------------
  // National programs the directory was missing
  // ---------------------------------------------------------------------
  {
    name: "Objective Zero",
    url: "https://www.objectivezero.org/",
    description: "Free suicide prevention and peer support app for active-duty service members, Veterans, and their spouses: connect anonymously with trained peer supporters by text, voice, or video, and find wellness resources and free or low-cost mental health care.",
    needCategoryIds: ["mental-health"], audienceTags: ["Active Military", "Veteran", "Military Spouse"], cost: "Free", geographicScope: "Nationwide (mobile app)",
    eligibility: "Active-duty service members, Veterans, and their spouses.",
    serviceTags: ["peer-support", "suicide-prevention", "mobile-app"], serviceType: "Peer support app", deliveryMethods: ["Mobile app"], applicationStatus: "ongoing", selfReferral: true, peerLed: true, virtualAvailable: true, anonymousInitialContact: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.objectivezero.org/",
  },
  {
    name: "America's VetDogs",
    url: "https://www.vetdogs.org/",
    description: "Trains and places service dogs, guide dogs, PTSD service dogs, hearing dogs, seizure response dogs, and service dogs for MST survivors with Veterans, active-duty service members, and first responders with disabilities, through programs at its New York campus.",
    needCategoryIds: ["health-disability", "equipment-grants", "mental-health"], audienceTags: ["Veteran", "Active Military", "First Responder", "Disabled"], cost: COST_NOT_STATED, geographicScope: "Nationwide (training on its New York campus)",
    phone: "631-930-9000",
    eligibility: "Veterans, active-duty service members, and first responders with disabilities; apply online.",
    serviceTags: ["service-dogs", "guide-dogs"], serviceType: "Service dogs", deliveryMethods: ["In-person"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.vetdogs.org/",
  },
  {
    name: "Warrior Care Network (Wounded Warrior Project)",
    url: "https://www.woundedwarriorproject.org/programs/warrior-care-network",
    description: "Wounded Warrior Project's treatment partnership with Emory Healthcare, Mass General Hospital, Rush University Medical Center, and UCLA Health, treating Veterans with PTSD, TBI, MST, and related conditions.",
    needCategoryIds: ["mental-health", "health-disability"], audienceTags: ["Veteran", "Active Military"], cost: COST_NOT_STATED, geographicScope: "Atlanta, Boston, Chicago, and Los Angeles",
    phone: "904-405-1213",
    serviceTags: ["intensive-outpatient", "ptsd-treatment", "tbi-treatment"], serviceType: "Clinical care", deliveryMethods: ["In-person"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.woundedwarriorproject.org/programs/warrior-care-network",
  },
  {
    name: "Veterans Yoga Project",
    url: "https://veteransyogaproject.org/",
    description: "Evidence-informed yoga and mindfulness practices for healing trauma and stress, through live online classes, local classes, a recorded practice library, and retreats for Veterans, military families, and communities.",
    needCategoryIds: ["mental-health", "sports-fitness", "purpose-community"], audienceTags: ["Veteran", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide and online",
    phone: "(203) 936-9642",
    serviceTags: ["yoga", "mindfulness", "trauma-recovery"], serviceType: "Wellness classes", deliveryMethods: ["Online", "In-person"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true, inPersonAvailable: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://veteransyogaproject.org/",
  },
  {
    name: "DAV Patriot Boot Camp",
    url: "https://patriotbootcamp.org/",
    description: "Helps founders in the military and Veteran community, including military spouses, succeed as entrepreneurs through three-day programs and an ongoing founder community.",
    needCategoryIds: ["career-education"], audienceTags: ["Veteran", "Active Military", "Military Spouse"], cost: COST_NOT_STATED, geographicScope: "Nationwide",
    eligibility: "Service members, Veterans, and military spouses building a business.",
    serviceTags: ["entrepreneurship"], serviceType: "Entrepreneurship training", deliveryMethods: ["In-person", "Online"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://patriotbootcamp.org/",
  },
  {
    name: "Service to School (S2S)",
    url: "https://service2school.org/",
    description: "Free college and graduate school application counseling for U.S. military Veterans and service members, covering undergraduate, MBA, law, medical, and other graduate programs.",
    needCategoryIds: ["career-education"], audienceTags: ["Veteran", "Active Military", "Guard/Reserve"], cost: "Free", geographicScope: "Nationwide (virtual)",
    eligibility: "U.S. military Veterans and service members.",
    serviceTags: ["education-counseling"], serviceType: "Admissions counseling", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://service2school.org/",
  },
  {
    name: "The Station Foundation",
    url: "https://thestationfoundation.org/",
    description: "Healing programs for U.S. Special Operations Forces: immersive programs in Montana and nationwide outreach for active-duty, retired, and Gold Star Special Operations families.",
    needCategoryIds: ["mental-health", "family-support"], audienceTags: ["Active Military", "Veteran", "Gold Star", "Family"], cost: COST_NOT_STATED, geographicScope: "Montana programs; nationwide outreach",
    phone: "(406) 763-5505",
    eligibility: "Active-duty, retired, and Gold Star Special Operations Forces members and families.",
    serviceTags: ["retreat", "trauma-recovery"], serviceType: "Retreat program", deliveryMethods: ["In-person"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://thestationfoundation.org/",
  },
  {
    name: "The Trevor Project",
    url: "https://www.thetrevorproject.org/",
    description: "Suicide prevention and crisis support for LGBTQ+ young people: trained counselors by call, text, or chat 24/7, plus an affirming peer support community.",
    needCategoryIds: ["mental-health", "family-support"], audienceTags: ["Family"], cost: "Free", geographicScope: "Nationwide",
    hours: "24/7",
    eligibility: "LGBTQ+ young people.", situationalTags: ["children-dependents"],
    serviceTags: ["crisis-line", "peer-support"], serviceType: "Crisis support", deliveryMethods: ["Telephone", "Text", "Online"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.thetrevorproject.org/",
  },
  {
    name: "Tutor.com for U.S. Military Families",
    url: "https://military.tutor.com/home",
    description: "No-cost online tutoring and homework help, 24/7, for U.S. military members and their families, funded by the Department of Defense.",
    needCategoryIds: ["career-education", "family-support"], audienceTags: ["Active Military", "Guard/Reserve", "Military Spouse", "Family"], cost: "Free — funded by the Department of Defense", geographicScope: "Online",
    hours: "24/7",
    eligibility: "Eligible members of the Army, Navy, Marine Corps, Air Force, Space Force, and Coast Guard, their families, and DoD civilians; select your branch on the site to check.", situationalTags: ["children-dependents"],
    serviceTags: ["tutoring"], serviceType: "Tutoring", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true,
    organizationType: "commercial", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://military.tutor.com/home",
  },
];
