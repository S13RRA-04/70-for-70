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

  // ---------------------------------------------------------------------
  // Caregivers
  // ---------------------------------------------------------------------
  {
    name: "Caregiver Action Network — Caregiver Help Desk",
    url: "https://www.caregiveraction.org/",
    description: "National family caregiver organization with a Caregiver Help Desk you can call, plus resources, caregiver stories, and a community of people who understand.",
    needCategoryIds: ["family-support"], audienceTags: ["Caregiver", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide",
    phone: "(855) 227-3640",
    eligibility: "Family caregivers.",
    serviceTags: ["caregiver-support", "information-referral"], serviceType: "Helpline", deliveryMethods: ["Telephone", "Online"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.caregiveraction.org/",
  },
  {
    name: "Family Caregiver Alliance",
    url: "https://www.caregiver.org/",
    description: "Support, resources, and guidance for family caregivers of adults with physical and cognitive impairments such as Parkinson's, stroke, and dementia, including a state-by-state list of caregiver service organizations.",
    needCategoryIds: ["family-support"], audienceTags: ["Caregiver", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide",
    phone: "800-445-8106",
    eligibility: "Family caregivers of adults with physical or cognitive impairments.",
    serviceTags: ["caregiver-support", "information-referral"], serviceType: "Information & referral", deliveryMethods: ["Online", "Telephone"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.caregiver.org/",
  },
  {
    name: "Well Spouse Association",
    url: "https://wellspouse.org/",
    description: "Peer support for people caring for a spouse or partner with chronic illness or disability: more than 25 monthly peer support groups, online groups, webinars, respite events, and an annual conference.",
    needCategoryIds: ["family-support", "mental-health"], audienceTags: ["Caregiver", "Military Spouse", "Family"], cost: "Membership is $39 a year", geographicScope: "Nationwide and online",
    phone: "(732) 577-8899",
    eligibility: "Spousal and partner caregivers.",
    serviceTags: ["caregiver-support", "mutual-support", "peer-support"], serviceType: "Peer support", deliveryMethods: ["Online", "In-person"], applicationStatus: "ongoing", selfReferral: true, peerLed: true, virtualAvailable: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://wellspouse.org/",
  },
  {
    name: "Alzheimer's Association 24/7 Helpline",
    url: "https://www.alz.org/help-support/resources/helpline",
    description: "Free 24/7 helpline for people living with dementia, caregivers, families, and the public, with free care consultations and help registering for free caregiver support groups and education programs.",
    needCategoryIds: ["family-support", "health-disability"], audienceTags: ["Caregiver", "Family", "Veteran"], cost: "Free", geographicScope: "Nationwide",
    phone: "800-272-3900", hours: "24/7",
    serviceTags: ["helpline", "caregiver-support"], serviceType: "Helpline", deliveryMethods: ["Telephone"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.alz.org/help-support/resources/helpline",
  },
  {
    name: "Lotsa Helping Hands",
    url: "https://lotsahelpinghands.com/",
    description: "Free online care team tool: a shared care calendar where friends and family sign up for tasks like meal delivery and rides to appointments.",
    needCategoryIds: ["family-support"], audienceTags: ["Caregiver", "Family"], cost: "Free", geographicScope: "Online",
    serviceTags: ["care-coordination"], serviceType: "Online tool", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true,
    organizationType: "commercial", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://lotsahelpinghands.com/",
  },

  // ---------------------------------------------------------------------
  // First responders, families, and regional programs
  // ---------------------------------------------------------------------
  {
    name: "Firefighter Behavioral Health Alliance (FBHA)",
    url: "https://www.ffbha.org/",
    description: "Behavioral health and suicide prevention workshops for fire departments, EMS, and dispatch organizations, a directory of behavioral health clinicians, and a confidential way to report a fire or EMS suicide.",
    needCategoryIds: ["mental-health"], audienceTags: ["Fire", "EMS", "Dispatch"], cost: COST_NOT_STATED, geographicScope: "Nationwide",
    serviceTags: ["training", "suicide-prevention", "therapist-directory", "fire-ems"], serviceType: "Training & education", deliveryMethods: ["In-person", "Online"], applicationStatus: "ongoing", selfReferral: true, firstResponderLed: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.ffbha.org/",
  },
  {
    name: "Wives Behind the Badge",
    url: "https://wivesbehindthebadge.org/",
    description: "Support network for the spouses and families of law enforcement officers, offering community and resources from work-life balance advice to mental health support, financial planning, and legal services.",
    needCategoryIds: ["family-support", "purpose-community"], audienceTags: ["Law Enforcement", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide",
    eligibility: "Spouses and families of law enforcement officers.",
    serviceTags: ["peer-support", "information-referral"], serviceType: "Family support network", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true, peerLed: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://wivesbehindthebadge.org/",
  },
  {
    name: "Children of Fallen Patriots Foundation",
    url: "https://fallenpatriots.org/",
    description: "College and trade school scholarships, educational assistance, and career support for military children who lost a parent in the line of duty. The foundation is becoming part of the Tunnel to Towers Foundation.",
    needCategoryIds: ["career-education", "financial-assistance", "family-support"], audienceTags: ["Gold Star", "Survivor", "Family"], cost: "Free", geographicScope: "Nationwide",
    eligibility: "Military children who lost a parent in the line of duty.", situationalTags: ["children-dependents"],
    serviceTags: ["scholarships", "education-counseling"], serviceType: "Scholarships", deliveryMethods: ["Online"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: VOLATILE_REVIEW_DUE, verificationUrl: "https://fallenpatriots.org/",
  },
  {
    name: "Veterans Count (Easterseals New Hampshire)",
    url: "https://vetscount.org/",
    description: "Easterseals New Hampshire's program providing case management and emergency financial assistance for the unexpected needs of service members, Veterans, and their families.",
    needCategoryIds: ["financial-assistance", "family-support"], audienceTags: ["Veteran", "Active Military", "Guard/Reserve", "Family"], cost: COST_NOT_STATED, geographicScope: "New Hampshire", state: "New Hampshire",
    serviceTags: ["case-management", "emergency-financial-assistance"], serviceType: "Case management", deliveryMethods: ["In-person", "Telephone"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://vetscount.org/",
  },
  {
    name: "NC4ME — North Carolina for Military Employment",
    url: "https://www.nc4me.org/",
    description: "Works to make North Carolina the top state for military employment, connecting Veterans, military spouses, student Veterans, and NC Guard members directly with North Carolina employers.",
    needCategoryIds: ["career-education"], audienceTags: ["Veteran", "Military Spouse", "Guard/Reserve"], cost: COST_NOT_STATED, geographicScope: "North Carolina", state: "North Carolina",
    serviceTags: ["employment-services"], serviceType: "Employment services", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.nc4me.org/",
  },

  // ---------------------------------------------------------------------
  // Veterans service and community organizations
  // ---------------------------------------------------------------------
  {
    name: "Military Order of the Purple Heart",
    url: "https://www.purpleheart.org/",
    description: "Congressionally chartered organization of combat-wounded Veterans, serving since 1932, that fosters camaraderie among combat-wounded Veterans and provides service to all Veterans and their families.",
    needCategoryIds: ["purpose-community", "legal-benefits"], audienceTags: ["Veteran", "Disabled", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide through local chapters",
    serviceTags: ["veteran-community", "benefits-navigation"], serviceType: "Veterans service organization", deliveryMethods: ["In-person"], applicationStatus: "ongoing", selfReferral: true, veteranLed: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.purpleheart.org/",
  },
  {
    name: "Jewish War Veterans of the U.S.A.",
    url: "https://www.jwv.org/",
    description: "National Veterans organization and voice for Jewish service members and Veterans in the United States.",
    needCategoryIds: ["purpose-community"], audienceTags: ["Veteran", "Active Military", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide",
    phone: "202-265-6280",
    serviceTags: ["veteran-community"], serviceType: "Veterans service organization", deliveryMethods: ["In-person", "Online"], applicationStatus: "ongoing", selfReferral: true, veteranLed: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.jwv.org/",
  },
  {
    name: "American Widow Project",
    url: "https://americanwidowproject.org/",
    description: "Community for military widows: a welcome pack for new members, a Growing Through Grief virtual retreat, and service-project grants honoring each widow's hero.",
    needCategoryIds: ["family-support", "mental-health", "purpose-community"], audienceTags: ["Survivor", "Gold Star", "Military Spouse"], cost: COST_NOT_STATED, geographicScope: "Nationwide and online",
    eligibility: "Military widows.",
    serviceTags: ["bereavement", "peer-support", "grief-retreat"], serviceType: "Peer support", deliveryMethods: ["Online", "In-person"], applicationStatus: "ongoing", selfReferral: true, peerLed: true, virtualAvailable: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://americanwidowproject.org/",
  },
  {
    name: "Heroes Linked",
    url: "https://www.heroeslinked.org/",
    description: "Heroes Network connects those serving, Veterans, their spouses, and Gold Star families with mentors to help them launch meaningful careers.",
    needCategoryIds: ["career-education"], audienceTags: ["Active Military", "Veteran", "Military Spouse", "Gold Star"], cost: COST_NOT_STATED, geographicScope: "Nationwide (virtual)",
    serviceTags: ["mentorship", "employment-services"], serviceType: "Career mentorship", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.heroeslinked.org/",
  },
  {
    name: "Modern Military Association of America",
    url: "https://modernmilitary.org/",
    description: "The nation's largest advocacy group for the LGBTQ+ military community, offering programs, resources, and community for LGBTQ+ service members, Veterans, and their families at every stage of military life.",
    needCategoryIds: ["purpose-community", "legal-benefits"], audienceTags: ["Active Military", "Veteran", "Family"], cost: COST_NOT_STATED, geographicScope: "Nationwide",
    serviceTags: ["advocacy", "veteran-community"], serviceType: "Advocacy & community", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://modernmilitary.org/",
  },
  {
    name: "Minority Veterans of America",
    url: "https://www.minorityvets.org/",
    description: "Building an inclusive community of minority Veterans and allies. Membership is free and open to minority Veterans, their families, and allies.",
    needCategoryIds: ["purpose-community"], audienceTags: ["Veteran", "Family"], cost: "Free membership", geographicScope: "Nationwide",
    serviceTags: ["veteran-community", "advocacy"], serviceType: "Community & advocacy", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true, veteranLed: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.minorityvets.org/",
  },
  {
    name: "Irreverent Warriors",
    url: "https://www.irreverentwarriors.org/",
    description: "Veteran community organization fighting to end Veteran suicide through events that bring Veterans together, with a crisis coordinator available 24/7 for free counseling.",
    needCategoryIds: ["purpose-community", "mental-health"], audienceTags: ["Veteran"], cost: "Free", geographicScope: "Nationwide events",
    phone: "(760) 582-6295 (24/7 coordinator)",
    availability: "In a crisis, you can also call or text 988 and press 1.",
    serviceTags: ["veteran-community", "peer-support", "suicide-prevention"], serviceType: "Peer community", deliveryMethods: ["In-person", "Telephone"], applicationStatus: "ongoing", selfReferral: true, peerLed: true, veteranLed: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: VOLATILE_REVIEW_DUE, verificationUrl: "https://www.irreverentwarriors.org/",
  },
  {
    name: "Operation We Are Here",
    url: "https://www.operationwearehere.com/",
    description: "A clearinghouse of resources for military and Veteran families and the civilians who support them.",
    needCategoryIds: ["family-support"], audienceTags: ["Military Spouse", "Family", "Civilian Supporter"], cost: "Free", geographicScope: "Online",
    serviceTags: ["information-referral"], serviceType: "Resource directory", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.operationwearehere.com/",
  },

  // ---------------------------------------------------------------------
  // Careers and entrepreneurship
  // ---------------------------------------------------------------------
  {
    name: "SBA Boots to Business",
    url: "https://www.sba.gov/counseling/boots-to-business/",
    description: "The Small Business Administration's entrepreneurship training for service members and military spouses, starting with a free two-day in-person Introduction to Entrepreneurship course at participating installations.",
    needCategoryIds: ["career-education"], audienceTags: ["Active Military", "Guard/Reserve", "Military Spouse"], cost: "Free at participating installations", geographicScope: "Nationwide at participating installations",
    eligibility: "Service members, including National Guard and Reserve, and military spouses.",
    serviceTags: ["entrepreneurship"], serviceType: "Entrepreneurship training", deliveryMethods: ["In-person"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.sba.gov/counseling/boots-to-business/",
  },
  {
    name: "VetFran (International Franchise Association)",
    url: "https://www.franchise.org/franchising-for-veterans/",
    description: "A free educational resource for U.S. Veterans moving into franchise ownership; every VetFran member brand offers financial incentives for Veterans.",
    needCategoryIds: ["career-education", "financial-assistance"], audienceTags: ["Veteran"], cost: "Free", geographicScope: "Nationwide",
    serviceTags: ["entrepreneurship"], serviceType: "Entrepreneurship resource", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "nonprofit", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.franchise.org/franchising-for-veterans/",
  },

  // ---------------------------------------------------------------------
  // VA programs (each from its own va.gov page)
  // ---------------------------------------------------------------------
  {
    name: "VA Veteran Readiness and Employment (VR&E, Chapter 31)",
    url: "https://www.va.gov/careers-employment/vre/",
    description: "Employment support and services for Veterans and service members whose service-connected disability limits or prevents their ability to work, including exploring employment options and education or training needs.",
    needCategoryIds: ["career-education", "health-disability"], audienceTags: ["Veteran", "Active Military", "Disabled"], cost: "Free", geographicScope: "Nationwide",
    eligibility: "Veterans and service members with a service-connected disability who meet VA's requirements; there's no time limit for those discharged on or after January 1, 2013.",
    serviceTags: ["vocational-rehabilitation", "employment-services"], serviceType: "Vocational rehabilitation", deliveryMethods: ["In-person", "Online"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.va.gov/careers-employment/vre/",
  },
  {
    name: "The PACT Act and Your VA Benefits",
    url: "https://www.va.gov/resources/the-pact-act-and-your-va-benefits/",
    description: "The PACT Act expands VA health care and benefits for Veterans and survivors affected by exposure to burn pits, Agent Orange, and other toxic substances, adding more than 20 presumptive conditions.",
    needCategoryIds: ["legal-benefits", "health-disability"], audienceTags: ["Veteran", "Survivor", "Family"], cost: "Free", geographicScope: "Nationwide",
    phone: "800-698-2411",
    serviceTags: ["benefits-navigation", "toxic-exposure"], serviceType: "Benefits information", deliveryMethods: ["Online", "Telephone"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.va.gov/resources/the-pact-act-and-your-va-benefits/",
  },
  {
    name: "VA Airborne Hazards and Open Burn Pit Registry",
    url: "https://www.publichealth.va.gov/exposures/burnpits/",
    description: "VA information on exposure to burn pits and other airborne hazards during military service, possible health problems, and VA benefits, with a web-based self-assessment registry.",
    needCategoryIds: ["health-disability", "legal-benefits"], audienceTags: ["Veteran", "Active Military"], cost: "Free", geographicScope: "Nationwide",
    phone: "877-222-8387",
    serviceTags: ["toxic-exposure", "health-registry"], serviceType: "Health registry", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.publichealth.va.gov/exposures/burnpits/",
  },
  {
    name: "VA Home Loans",
    url: "https://www.va.gov/housing-assistance/home-loans/",
    description: "VA-backed home loans and Native American Direct Loans help eligible Veterans, service members, and surviving spouses buy, build, improve, or refinance a home. A Certificate of Eligibility shows your lender you qualify.",
    needCategoryIds: ["housing-transportation", "financial-assistance"], audienceTags: ["Veteran", "Active Military", "Survivor"], cost: "Loan terms vary; you must meet credit and income requirements", geographicScope: "Nationwide",
    serviceTags: ["home-loans"], serviceType: "Home loan benefit", deliveryMethods: ["Online"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.va.gov/housing-assistance/home-loans/",
  },
  {
    name: "VA Disability Housing Grants",
    url: "https://www.va.gov/housing-assistance/disability-housing-grants/",
    description: "Housing grants for Veterans and service members with certain service-connected disabilities to buy or change a home, such as installing ramps or widening doorways, so they can live more independently.",
    needCategoryIds: ["housing-transportation", "equipment-grants", "health-disability"], audienceTags: ["Veteran", "Active Military", "Disabled"], cost: "Free (grant)", geographicScope: "Nationwide",
    serviceTags: ["home-modification", "grants"], serviceType: "Housing grant", deliveryMethods: ["Online"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.va.gov/housing-assistance/disability-housing-grants/",
  },
  {
    name: "VA Life Insurance",
    url: "https://www.va.gov/life-insurance/",
    description: "VA life insurance options for Veterans, service members, spouses, and dependent children. Beneficiaries of qualifying policies can get free financial counseling and online will preparation.",
    needCategoryIds: ["financial-assistance", "family-support"], audienceTags: ["Veteran", "Active Military", "Family", "Survivor"], cost: "Premiums vary by policy", geographicScope: "Nationwide",
    phone: "800-669-8477",
    serviceTags: ["life-insurance", "financial-counseling"], serviceType: "Insurance benefit", deliveryMethods: ["Online", "Telephone"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.va.gov/life-insurance/",
  },
  {
    name: "VA Burial Benefits and Memorial Items",
    url: "https://www.va.gov/burials-memorials/",
    description: "Help for service members, Veterans, and family members to plan and pay for a burial or memorial service in a VA national cemetery, order memorial items, and get a pre-need eligibility decision.",
    needCategoryIds: ["legal-benefits", "family-support"], audienceTags: ["Veteran", "Family", "Survivor"], cost: "Free", geographicScope: "Nationwide",
    serviceTags: ["burial-benefits"], serviceType: "Burial benefit", deliveryMethods: ["Online", "Telephone"], applicationStatus: "ongoing", selfReferral: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.va.gov/burials-memorials/",
  },
  {
    name: "Veterans Legacy Memorial",
    url: "https://www.vlm.cem.va.gov/",
    description: "VA's online memorial pages honoring Veterans who served in the U.S. Armed Forces. Search for your Veteran and share their stories and memories.",
    needCategoryIds: ["family-support"], audienceTags: ["Family", "Survivor", "Gold Star"], cost: "Free", geographicScope: "Online",
    serviceTags: ["memorial"], serviceType: "Online memorial", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.vlm.cem.va.gov/",
  },
  {
    name: "VA National Center for PTSD",
    url: "https://www.ptsd.va.gov/",
    description: "Research-based handouts, apps, videos, and courses about PTSD and its treatment, for Veterans, their families, and health care providers.",
    needCategoryIds: ["mental-health"], audienceTags: ["Veteran", "Family", "First Responder"], cost: "Free", geographicScope: "Online",
    serviceTags: ["mental-health-education"], serviceType: "Education & resources", deliveryMethods: ["Online"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.ptsd.va.gov/",
  },
  {
    name: "PTSD Coach (VA app)",
    url: "https://mobile.va.gov/app/ptsd-coach",
    description: "VA's mobile app with tools, educational resources, and self-assessments to help manage the stresses of daily life with PTSD.",
    needCategoryIds: ["mental-health"], audienceTags: ["Veteran", "Active Military", "First Responder", "Family"], cost: "Free", geographicScope: "Mobile app",
    serviceTags: ["mobile-app", "self-help"], serviceType: "Mobile app", deliveryMethods: ["Mobile app"], applicationStatus: "ongoing", selfReferral: true, virtualAvailable: true, anonymousInitialContact: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://mobile.va.gov/app/ptsd-coach",
  },
  {
    name: "VA Community Care",
    url: "https://department.va.gov/vha/community-care/",
    description: "When care isn't available through VA, community care through VA's community provider partnerships may be an option, so Veterans get timely access to care.",
    needCategoryIds: ["health-disability"], audienceTags: ["Veteran"], cost: "Depends on your VA health care eligibility", geographicScope: "Nationwide",
    eligibility: "Veterans enrolled in VA health care who meet community care criteria.",
    serviceTags: ["primary-care", "specialty-care"], serviceType: "Health care access", deliveryMethods: ["In-person"], applicationStatus: "ongoing", referralRequired: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://department.va.gov/vha/community-care/",
  },
  {
    name: "VA Vision Care",
    url: "https://www.va.gov/health-care/about-va-health-benefits/vision-care/",
    description: "If you qualify for VA health care, you may be able to get some or all of your vision care through VA.",
    needCategoryIds: ["health-disability"], audienceTags: ["Veteran", "Disabled"], cost: "Depends on your VA health care eligibility", geographicScope: "Nationwide",
    serviceTags: ["vision-care"], serviceType: "Health care benefit", deliveryMethods: ["In-person"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.va.gov/health-care/about-va-health-benefits/vision-care/",
  },
  {
    name: "VA Survivors' and Dependents' Educational Assistance (DEA, Chapter 35)",
    url: "https://www.va.gov/family-and-caregiver-benefits/education-and-careers/dependents-education-assistance/",
    description: "Education benefits for the child or spouse of a Veteran or service member who has died, is captured or missing, or is permanently and totally disabled due to a service-connected disability.",
    needCategoryIds: ["career-education", "financial-assistance", "family-support"], audienceTags: ["Family", "Survivor", "Gold Star", "Military Spouse"], cost: "Free (education benefit)", geographicScope: "Nationwide",
    situationalTags: ["children-dependents"],
    serviceTags: ["education-benefits"], serviceType: "Education benefit", deliveryMethods: ["Online"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.va.gov/family-and-caregiver-benefits/education-and-careers/dependents-education-assistance/",
  },
  {
    name: "VA Fry Scholarship",
    url: "https://www.va.gov/family-and-caregiver-benefits/education-and-careers/fry-scholarship/",
    description: "The Marine Gunnery Sergeant John David Fry Scholarship: education benefits for the children and surviving spouses of service members and Selected Reserve members who died on or after September 11, 2001.",
    needCategoryIds: ["career-education", "financial-assistance", "family-support"], audienceTags: ["Gold Star", "Survivor", "Family"], cost: "Free (education benefit)", geographicScope: "Nationwide",
    situationalTags: ["children-dependents"],
    serviceTags: ["education-benefits", "scholarships"], serviceType: "Education benefit", deliveryMethods: ["Online"], applicationStatus: "ongoing", applicationRequired: true,
    organizationType: "government", verificationStatus: "verified", verifiedDate: VERIFIED_DATE, reviewDue: REVIEW_DUE, verificationUrl: "https://www.va.gov/family-and-caregiver-benefits/education-and-careers/fry-scholarship/",
  },
];
