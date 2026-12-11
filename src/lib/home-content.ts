import type { FaqItem, ServiceIconKey } from "@/lib/wp/types";

/**
 * Feature flags — flip these when business approvals & routes are ready.
 */
export const HOME_FLAGS = {
  SHOW_PRICING: false,
  PRICE_CONFIRMED: false,
  // Insights routes (/blog/ and /blog/[slug]/) are not live yet
  SHOW_INSIGHTS: false,
} as const;

export const SITE_LINKS = {
  domain: "https://practicecrew.net",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "/contact/",
  contact: "/contact/",
  servicesOverview: "/services/",
  whoWeSupportOverview: "/who-we-support/",
  howItWorks: "/how-it-works/",
  pricing: "/pricing/",
  about: "/about/",
  privacy: "/privacy/",
  blog: "/blog/",
} as const;

export const BOOKING_CTA = {
  label: "Book a 15-Minute Call",
  shortLabel: "Book a Call",
  // Until NEXT_PUBLIC_BOOKING_URL is configured, booking goes to the contact page
  href: process.env.NEXT_PUBLIC_BOOKING_URL || "/contact/",
  fallbackHref: "/contact/",
} as const;

export interface NavServiceLink {
  label: string;
  description: string;
  href: string;
}

export const NAV_SERVICES: NavServiceLink[] = [
  {
    label: "Virtual Front Desk",
    description: "Patient calls, scheduling, confirmations, and rescheduling.",
    href: "/services/virtual-medical-receptionist/",
  },
  {
    label: "Intake & Referral Support",
    description: "Referral logging, missing-record requests, and status updates.",
    href: "/services/patient-intake-referrals/",
  },
  {
    label: "Insurance & Authorization Support",
    description: "Eligibility checks and administrative prior auth follow-up.",
    href: "/services/insurance-verification-prior-authorizations/",
  },
  {
    label: "Back-Office Support",
    description: "Fax triage, EHR updates, records requests, and daily follow-up.",
    href: "/services/medical-back-office-support/",
  },
];

export const NAV_SPECIALTIES: NavServiceLink[] = [
  {
    label: "Home Health Agencies",
    description: "Keep referrals moving from receipt to admission.",
    href: "/who-we-support/home-health/",
  },
  {
    label: "Home Care Agencies",
    description: "Keep caregiver schedules covered and families informed.",
    href: "/who-we-support/home-care/",
  },
];

export const HERO_CONTENT = {
  eyebrow: "Dedicated Healthcare Virtual Assistants",
  h1: "An extra teammate for your practice",
  subcopy:
    "Get a dedicated healthcare virtual assistant to answer patient calls, schedule visits, process referrals, verify insurance, and keep your back office moving.",
  primaryCta: BOOKING_CTA.label,
  secondaryCta: {
    label: "Explore Services",
    href: SITE_LINKS.servicesOverview,
  },
  microstats: [
    { label: "Built for", value: "US Practices & Agencies" },
    { label: "Workflow", value: "Your Documented Processes" },
    { label: "Clinical control", value: "Clear Escalation Rules" },
  ],
} as const;

export interface ConsoleTab {
  id: string;
  label: string;
  roleTitle: string;
  queueTag: string;
  statusPill: string;
  href: string;
  steps: Array<{ number: string; title: string; detail: string }>;
  escalationNote: string;
}

export const CONSOLE_TABS: ConsoleTab[] = [
  {
    id: "front-desk",
    label: "Front Desk",
    roleTitle: "Virtual Medical Receptionist",
    queueTag: "Inbound Patient Line",
    statusPill: "Scheduled & Logged",
    href: "/services/virtual-medical-receptionist/",
    steps: [
      {
        number: "01",
        title: "Answer incoming patient call",
        detail: "Greets caller with your clinic script and verifies identity.",
      },
      {
        number: "02",
        title: "Check provider scheduling rules",
        detail: "Applies visit type, duration, and location buffers.",
      },
      {
        number: "03",
        title: "Book visit or route clinical call",
        detail: "Schedules routine visits or transfers urgent calls to triage.",
      },
      {
        number: "04",
        title: "Document call outcome",
        detail: "Logs a clear, structured note in your EHR.",
      },
    ],
    escalationNote:
      "Clinical triage and medical advice stay with your nursing staff.",
  },
  {
    id: "referrals",
    label: "Referrals",
    roleTitle: "Patient Intake & Referral Support",
    queueTag: "Fax & Portal Queue",
    statusPill: "Scheduled & Logged",
    href: "/services/patient-intake-referrals/",
    steps: [
      {
        number: "01",
        title: "Log incoming referral packet",
        detail: "Captures referral from fax or portal into your intake tracker.",
      },
      {
        number: "02",
        title: "Audit against agency checklist",
        detail: "Checks facesheet, signed orders, and clinical notes.",
      },
      {
        number: "03",
        title: "Request missing records",
        detail: "Follows up with referring offices for missing items.",
      },
      {
        number: "04",
        title: "Flag stalled or ready files",
        detail: "Sends a status update to your clinical intake lead.",
      },
    ],
    escalationNote:
      "Clinical triage and medical advice stay with your nursing staff.",
  },
  {
    id: "prior-auth",
    label: "Prior Auth",
    roleTitle: "Insurance & Authorization Support",
    queueTag: "Payer Verification",
    statusPill: "Scheduled & Logged",
    href: "/services/insurance-verification-prior-authorizations/",
    steps: [
      {
        number: "01",
        title: "Verify active eligibility & benefits",
        detail: "Checks coverage, copays, deductibles, and visit limits.",
      },
      {
        number: "02",
        title: "Submit administrative auth packet",
        detail: "Uploads practice-approved info via payer portals.",
      },
      {
        number: "03",
        title: "Track & follow up on pending auths",
        detail: "Logs payer reference numbers and monitors status.",
      },
      {
        number: "04",
        title: "Route coverage exceptions",
        detail: "Escalates denials or peer-to-peer requests to your team.",
      },
    ],
    escalationNote:
      "Clinical triage and medical advice stay with your nursing staff.",
  },
  {
    id: "home-care",
    label: "Home Care",
    roleTitle: "Caregiver Scheduling Coordinator",
    queueTag: "Shift Coverage Desk",
    statusPill: "Scheduled & Logged",
    href: "/who-we-support/home-care/",
    steps: [
      {
        number: "01",
        title: "Receive caregiver call-off",
        detail: "Logs open shift priority and client schedule details.",
      },
      {
        number: "02",
        title: "Outreach to approved roster",
        detail: "Contacts eligible caregivers under your agency rules.",
      },
      {
        number: "03",
        title: "Confirm replacement & notify family",
        detail: "Updates schedule and confirms approved changes.",
      },
      {
        number: "04",
        title: "Escalate unresolved shifts",
        detail: "Alerts your on-duty coordinator immediately if open.",
      },
    ],
    escalationNote:
      "Clinical triage and medical advice stay with your nursing staff.",
  },
];

export const STACK_CHIPS = [
  "Cloud Phone Systems",
  "EHR & EMR Portals",
  "Fax & Referral Queues",
  "Payer Eligibility Portals",
  "Caregiver Scheduling",
] as const;

export interface HomeServiceCard {
  slug: string;
  title: string;
  href: string;
  iconKey: ServiceIconKey;
  valueProp: string;
  tasks: [string, string];
  exploreLabel: string;
  previewType: "call-routing" | "referral-checklist" | "eligibility-status" | "fax-triage";
}

export const HOME_SERVICE_CARDS: HomeServiceCard[] = [
  {
    slug: "virtual-medical-receptionist",
    title: "Virtual Front Desk",
    href: "/services/virtual-medical-receptionist/",
    iconKey: "front-desk",
    valueProp:
      "Keep every patient call answered and your appointment schedule full under your clinic rules.",
    tasks: [
      "Answer incoming patient calls and schedule, confirm, or reschedule visits",
      "Route urgent clinical questions to triage and document outcomes in your EHR",
    ],
    exploreLabel: "Explore Virtual Front Desk",
    previewType: "call-routing",
  },
  {
    slug: "patient-intake-referrals",
    title: "Intake & Referral Support",
    href: "/services/patient-intake-referrals/",
    iconKey: "intake",
    valueProp:
      "Log incoming referrals promptly, chase missing records, and keep referring offices updated.",
    tasks: [
      "Log new referrals and audit packets against your completeness checklist",
      "Request missing clinical documents and flag stalled cases for intake leads",
    ],
    exploreLabel: "Explore Intake & Referral Support",
    previewType: "referral-checklist",
  },
  {
    slug: "insurance-verification-prior-authorizations",
    title: "Insurance & Authorization Support",
    href: "/services/insurance-verification-prior-authorizations/",
    iconKey: "insurance",
    valueProp:
      "Verify benefits before visits and keep administrative prior authorization follow-up moving.",
    tasks: [
      "Check patient eligibility, copays, deductibles, and visit limits",
      "Submit practice-approved auth packets, track status, and route exceptions",
    ],
    exploreLabel: "Explore Insurance & Authorization Support",
    previewType: "eligibility-status",
  },
  {
    slug: "medical-back-office-support",
    title: "Back-Office Support",
    href: "/services/medical-back-office-support/",
    iconKey: "back-office",
    valueProp:
      "Clear daily fax queues, EHR chart updates, and records requests with an end-of-day wrap-up.",
    tasks: [
      "Triage incoming faxes, label records, and file them in the right chart",
      "Process medical records requests and maintain your daily task tracker",
    ],
    exploreLabel: "Explore Back-Office Support",
    previewType: "fax-triage",
  },
];

export interface AudienceTab {
  id: "home-health" | "home-care";
  label: string;
  heading: string;
  href: string;
  promise: string;
  audience: string;
  tasks: string[];
  scenarioTitle: string;
  scenarioSteps: string[];
  ownershipNote: string;
}

export const AUDIENCE_TABS: AudienceTab[] = [
  {
    id: "home-health",
    label: "Home Health",
    heading: "Home Health Agencies",
    href: "/who-we-support/home-health/",
    promise: "Keep referrals moving from receipt to admission.",
    audience: "Agency administrators, intake coordinators, and operations leaders",
    tasks: [
      "Log new referrals and audit packets against your agency checklist",
      "Request missing records from referring hospitals and clinics",
      "Verify insurance eligibility when in scope for intake",
      "Follow up on outstanding physician orders",
      "Update your EMR and flag stalled cases early",
    ],
    scenarioTitle: "Illustrative example: Incomplete referral",
    scenarioSteps: [
      "A referral arrives without all required clinical documents.",
      "Your VA logs the referral and checks it against your agency checklist.",
      "They request the missing records from the referring office.",
      "Your intake team receives a clear status update ready for review.",
    ],
    ownershipNote:
      "The home health agency always owns admission decisions and clinical oversight.",
  },
  {
    id: "home-care",
    label: "Home Care",
    heading: "Home Care Agencies",
    href: "/who-we-support/home-care/",
    promise: "Keep caregiver schedules covered and families informed.",
    audience: "Home care agency owners, schedulers, and client service managers",
    tasks: [
      "Maintain caregiver schedules and confirm upcoming shifts",
      "Coordinate last-minute call-offs and open shifts under agency rules",
      "Answer new client inquiries and route qualified families",
      "Follow up with families and confirm approved schedule changes",
    ],
    scenarioTitle: "Illustrative example: Caregiver scheduling & call-off",
    scenarioSteps: [
      "A caregiver calls off ahead of a scheduled client visit.",
      "Your VA follows the approved coverage list and logs outreach.",
      "They confirm approved schedule changes with the caregiver and family.",
      "Any unresolved shift is escalated immediately to the agency.",
    ],
    ownershipNote:
      "Your agency approves all caregiver matching rules, schedule policies, and client commitments.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "Walk through your front-desk, referral, authorization, or caregiver scheduling bottlenecks and daily workflows.",
    outcome: "Clear role scope and workflow fit",
  },
  {
    number: "02",
    title: "Matched Candidate Review",
    description:
      "Review candidates aligned to your healthcare specialty and workflow before your team selects your dedicated VA.",
    outcome: "A dedicated VA selected by your team",
  },
  {
    number: "03",
    title: "Introduction & Launch",
    description:
      "Introduce your selected VA to your team, align on written escalation rules, and launch daily administrative support.",
    outcome: "Live support inside your workflow",
  },
] as const;

export const BOUNDARIES_CONTENT = {
  heading: "Your VA handles the admin queue. Your team keeps clinical control.",
  delegated: {
    eyebrow: "Delegated admin execution",
    title: "Handled by your PracticeCrew VA",
    items: [
      "Answering calls, scheduling, and appointment confirmations",
      "Logging referrals, auditing checklists, and requesting missing records",
      "Eligibility checks and administrative prior-auth follow-up",
      "Fax triage, chart updates, and records requests",
      "Caregiver shift confirmations and call-off outreach under your rules",
    ],
  },
  clinical: {
    eyebrow: "Clinical & policy authority",
    title: "Retained by your practice or agency",
    items: [
      "Clinical triage and urgent symptom decisions",
      "Home health admission acceptance and care plan approvals",
      "Clinical justification for prior authorizations and appeals",
      "Final scheduling policies and caregiver matching rules",
    ],
  },
} as const;

export interface ProofItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

// TODO: Business to supply approved proof items (testimonials or verified operational proof)
export const APPROVED_PROOF: ProofItem[] = [];

export const INSIGHTS_POSTS = [
  {
    slug: "how-to-reduce-incomplete-home-health-referrals",
    category: "Home Health Operations",
    readTime: "4 min read",
    title:
      "How Home Health Intake Teams Cut Referral Delays Without Adding In-House Overhead",
    href: "/blog/how-to-reduce-incomplete-home-health-referrals/",
  },
  {
    slug: "front-desk-call-escalation-playbook-medical-practices",
    category: "Practice Operations",
    readTime: "5 min read",
    title:
      "Building a Clear Front-Desk Call Escalation Playbook for Medical Practices",
    href: "/blog/front-desk-call-escalation-playbook-medical-practices/",
  },
] as const;

export const HOME_FAQS: FaqItem[] = [
  {
    question:
      "How is a PracticeCrew VA different from a general virtual assistant?",
    answer:
      "PracticeCrew focuses exclusively on healthcare practices, home health agencies, and home care agencies. Your VA is dedicated to your team and follows your documented scheduling, intake, and administrative workflows.",
  },
  {
    question: "Who owns clinical decisions and patient care?",
    answer:
      "Your practice or agency. The VA handles delegated administrative tasks under your rules.",
  },
  {
    question: "Can we start with one focused role like front desk or intake?",
    // [VERIFY] Confirm minimum role scope / hours when commercial terms are finalized
    answer:
      "Yes. You can focus your dedicated VA on a primary workflow—such as Virtual Front Desk, Intake & Referral Support, Insurance & Authorization Support, or Back-Office Support—aligned to your practice rules.",
  },
  {
    question: "What happens during the 15-minute discovery call?",
    // [VERIFY] Confirm exact discovery call agenda / calendar tool details if changed
    answer:
      "We review your daily front-desk, intake, authorization, or caregiver scheduling bottlenecks, the EHR and phone tools you use, and your escalation boundaries to map out role scope and workflow fit.",
  },
];

export const FINAL_CTA_CONTENT = {
  heading: "Ready to give your practice an extra teammate?",
  subcopy:
    "Book a 15-minute discovery call to walk through your daily front-desk, intake, authorization, or scheduling bottlenecks.",
  primaryLabel: BOOKING_CTA.label,
  primaryHref: BOOKING_CTA.href,
  secondaryLabel: "Send an Inquiry",
  secondaryHref: SITE_LINKS.contact,
} as const;

export const FOOTER_CONTENT = {
  description:
    "Dedicated healthcare virtual assistants for US medical practices, home health agencies, and home care agencies.",
  phiNotice:
    "Please do not include patient health information (PHI) in website inquiry forms or emails.",
  email: "hello@practicecrew.net",
} as const;

export const PROBLEM_CONTENT = {
  eyebrow: "YOUR PRACTICE NEEDS ROOM TO GROW",
  heading:
    "More Patients. More Responsibilities. Not Enough Hours in the Day.",
  paragraphs: [
    "Running a healthcare practice involves much more than patient appointments. Every day brings incoming calls, scheduling requests, patient inquiries, referral coordination, insurance verification, authorization follow-ups, and administrative responsibilities.",
    "When these tasks compete for your team's attention, important workflows can slow down.",
    "Practice Crew provides dedicated healthcare virtual assistants to take care of the administrative workload, helping your practice stay organized, responsive, and focused on delivering quality patient care.",
  ],
  ctaLabel: "Find Your Virtual Assistant",
  /** Taken from the first paragraph; drives the workload illustration. */
  workload: [
    "Incoming calls",
    "Scheduling requests",
    "Patient inquiries",
    "Referral coordination",
    "Insurance verification",
    "Authorization follow-ups",
  ],
} as const;

export const PRICING_CONTENT = {
  eyebrow: "SIMPLE AND FLEXIBLE STAFFING",
  heading: "Healthcare Support That Fits Your Practice and Your Budget.",
  paragraphs: [
    "Whether you need assistance with a specific administrative function or ongoing support for your daily operations, Practice Crew helps you find a staffing arrangement that fits your requirements.",
    "Our pricing is structured around your selected support, working hours, and operational needs.",
  ],
  price: { prefix: "Starting at", amount: "$10", unit: "/hour" },
  expectHeading: "What to Expect",
  expectations: [
    "Dedicated virtual assistant options",
    "Flexible support arrangements",
    "Healthcare-focused administrative assistance",
    "Support tailored to your workflow requirements",
    "Clear pricing based on your staffing needs",
  ],
  ctaLabel: "Get Your Custom Quote",
  disclaimer:
    "Contact our team to discuss availability, minimum hours, candidate selection, replacement arrangements, and onboarding terms.",
} as const;
