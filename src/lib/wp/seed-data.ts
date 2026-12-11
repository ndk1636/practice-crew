import type {
  BlogPost,
  FaqItem,
  HiringStep,
  ServiceItem,
  SpecialtyItem,
} from "./types";

export const SITE_CONFIG = {
  brandName: "PracticeCrew",
  tagline: "Healthcare Virtual Assistants",
  domain: "https://practicecrew.net",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "/contact/",
  primaryCtaLabel: "Book a 15-Minute Call",
  secondaryCtaLabel: "Explore Services",
  email: "hello@practicecrew.net",
  // Pricing is intentionally omitted from public nav/copy until business confirms terms
  showPricing: false,
} as const;

export const SERVICES_SEED: ServiceItem[] = [
  {
    slug: "virtual-medical-receptionist",
    href: "/services/virtual-medical-receptionist/",
    navLabel: "Virtual Front Desk",
    h1: "Virtual Medical Receptionist & Front Desk Support",
    shortDescription:
      "Answer patient calls, schedule visits, confirm appointments, and handle rescheduling under your clinic rules.",
    valueProposition:
      "Keep every patient call answered and your schedule full without overloading your in-office front desk.",
    tasks: [
      "Answer incoming patient calls promptly with practice-approved greetings",
      "Schedule, confirm, and reschedule appointments inside your calendar rules",
      "Route urgent clinical questions directly to the practice's designated clinical contact",
      "Document call outcomes and approved patient messages in the practice's designated system",
    ],
    workflowTitle: "Illustrative Front Desk Call Workflow",
    workflow: [
      {
        step: 1,
        label: "Answer & Verify",
        detail: "VA answers the incoming patient call and verifies identity per clinic protocol.",
      },
      {
        step: 2,
        label: "Check Rules",
        detail: "Reviews provider availability, visit type rules, and scheduling buffers.",
      },
      {
        step: 3,
        label: "Book or Route",
        detail: "Schedules the visit or routes clinical questions to the practice's designated clinical contact.",
      },
      {
        step: 4,
        label: "Document Outcome",
        detail: "Logs a clear, structured note in the practice's designated system.",
      },
    ],
    escalationBoundary:
      "Your practice retains full ownership of clinical triage, medical advice, escalation rules, and schedule exceptions.",
    faqs: [
      {
        question: "How does a virtual medical receptionist handle urgent patient calls?",
        answer:
          "Your VA follows your written escalation protocol—routing urgent or clinical calls immediately to the practice's designated clinical contact while logging non-urgent requests.",
      },
      {
        question: "How does the VA work with our scheduling and phone workflow?",
        answer:
          "During onboarding, your practice defines the scheduling rules, approved greetings, and designated system access the VA will follow. Specific tool access and call-routing setup are confirmed with your team before launch.",
      },
      {
        question: "What happens if a patient asks a question outside the approved script?",
        answer:
          "The VA never guesses or gives clinical guidance. They take a structured message and route it to the right internal staff member.",
      },
    ],
    relatedLinks: [
      {
        label: "Intake & Referral Support",
        href: "/services/patient-intake-referrals/",
      },
      {
        label: "Medical Back-Office Support",
        href: "/services/medical-back-office-support/",
      },
    ],
    iconKey: "front-desk",
    seo: {
      title: "Virtual Medical Receptionist & Front Desk Support – PracticeCrew",
      description:
        "Dedicated virtual medical receptionist for patient calls, appointment scheduling, confirmations and rescheduling, working inside your practice's approved rules and escalation protocol.",
      canonicalPath: "/services/virtual-medical-receptionist/",
    },
  },
  {
    slug: "patient-intake-referrals",
    href: "/services/patient-intake-referrals/",
    navLabel: "Intake & Referral Support",
    h1: "Patient Intake & Referral Support",
    shortDescription:
      "Log new referrals, request missing records, update referral sources, and keep onboarding packets moving.",
    valueProposition:
      "Stop losing referrals to unanswered faxes and incomplete packets—every referral is logged, tracked, and followed through.",
    tasks: [
      "Log incoming referrals from fax queues, portals, and email into your intake tracker",
      "Audit referral packets against your completeness checklist",
      "Request missing clinical notes, facesheets, or physician orders from referring offices",
      "Send timely status updates to referral coordinators and flag stalled cases",
    ],
    workflowTitle: "Illustrative Referral Intake Workflow",
    workflow: [
      {
        step: 1,
        label: "Receive and log referral",
        detail: "VA captures the incoming referral from your designated intake queue and logs it in your tracker.",
      },
      {
        step: 2,
        label: "Check document completeness",
        detail: "Audits the packet against your agency checklist for facesheets, clinical notes, and physician orders.",
      },
      {
        step: 3,
        label: "Request missing records",
        detail: "Contacts the referring office to request missing documentation and logs each follow-up attempt.",
      },
      {
        step: 4,
        label: "Update referral status and flag blockers",
        detail: "Updates packet status in your tracker and flags stalled or incomplete files for your intake lead.",
      },
    ],
    escalationBoundary:
      "Admission decisions, clinical eligibility determinations, and care plan approvals remain with your clinical leadership.",
    faqs: [
      {
        question: "What can a VA do when a referral arrives incomplete?",
        answer:
          "The VA logs the referral immediately, identifies missing items using your agency checklist, contacts the referring office for records, and flags the file for your intake coordinator.",
      },
      {
        question: "How do referring offices receive status updates?",
        answer:
          "Using your approved templates and channels, the VA confirms receipt and communicates administrative status so referral partners are never left guessing.",
      },
      {
        question: "Who decides whether a patient is accepted for care?",
        answer:
          "Your clinical and intake leadership always own admission and clinical acceptance decisions.",
      },
    ],
    relatedLinks: [
      {
        label: "Home Health Virtual Assistants",
        href: "/who-we-support/home-health/",
      },
      {
        label: "Insurance & Authorization Support",
        href: "/services/insurance-verification-prior-authorizations/",
      },
    ],
    iconKey: "intake",
    seo: {
      title: "Patient Intake & Referral Support – PracticeCrew",
      description:
        "Dedicated help logging referrals, auditing packets against your checklist, requesting missing records and keeping referral sources updated, while your team keeps every admission decision.",
      canonicalPath: "/services/patient-intake-referrals/",
    },
  },
  {
    slug: "insurance-verification-prior-authorizations",
    href: "/services/insurance-verification-prior-authorizations/",
    navLabel: "Insurance & Authorization Support",
    h1: "Insurance Verification & Prior Authorization Support",
    shortDescription:
      "Run eligibility and benefit checks, submit administrative prior auth packets, and track payer follow-ups.",
    valueProposition:
      "Give your clinicians and billing team clean coverage details before the visit—without tying up in-house staff on payer hold lines.",
    tasks: [
      "Verify active patient eligibility, copays, deductibles, and visit limits",
      "Compile and submit administrative prior authorization requests using practice-approved information",
      "Track pending authorization statuses and conduct payer follow-ups",
      "Document payer findings in the practice's designated system and escalate coverage exceptions",
    ],
    workflowTitle: "Illustrative Eligibility & Prior Auth Workflow",
    workflow: [
      {
        step: 1,
        label: "Check eligibility & benefits",
        detail: "VA verifies active coverage, plan details, copays, and visit limits ahead of scheduled care.",
      },
      {
        step: 2,
        label: "Submit administrative packet",
        detail: "Assembles and submits practice-approved documentation for administrative prior authorization.",
      },
      {
        step: 3,
        label: "Track status & follow up",
        detail: "Logs reference numbers, tracks pending requests, and conducts routine payer follow-ups.",
      },
      {
        step: 4,
        label: "Document & escalate exceptions",
        detail: "Records findings in your designated system and routes denials or clinical requests to your team.",
      },
    ],
    escalationBoundary:
      "Clinical justification, medical necessity determinations, and payer appeals remain with your practice—we never guarantee payer approval or reimbursement.",
    faqs: [
      {
        question: "Does PracticeCrew write clinical justification for prior authorizations?",
        answer:
          "No. Your clinicians provide and approve all clinical justification and medical necessity details. Your VA handles administrative packet assembly, submission, status tracking, and routine follow-up.",
      },
      {
        question: "How does the VA document findings and escalate exceptions?",
        answer:
          "Verified eligibility details, payer reference numbers, and status updates are recorded in the practice's designated system. Coverage gaps, denials, or peer-to-peer requests are flagged immediately for your billing or clinical lead.",
      },
      {
        question: "Does PracticeCrew guarantee payer approval or reimbursement?",
        answer:
          "No. Payer determinations depend on plan terms and clinical documentation; PracticeCrew provides administrative follow-through without promising approvals or payment.",
      },
    ],
    relatedLinks: [
      {
        label: "Patient Intake & Referral Support",
        href: "/services/patient-intake-referrals/",
      },
      {
        label: "Medical Back-Office Support",
        href: "/services/medical-back-office-support/",
      },
    ],
    iconKey: "insurance",
    seo: {
      title: "Insurance Verification & Prior Auth Support – PracticeCrew",
      description:
        "Delegate eligibility checks, benefits verification and administrative prior authorization follow-up to a dedicated VA, with clinical justification staying with your practice.",
      canonicalPath: "/services/insurance-verification-prior-authorizations/",
    },
  },
  {
    slug: "medical-back-office-support",
    href: "/services/medical-back-office-support/",
    navLabel: "Back-Office Support",
    h1: "Medical Back-Office Support",
    shortDescription:
      "Manage fax queues, EHR updates, medical records requests, and daily administrative follow-up.",
    valueProposition:
      "Clear the daily administrative backlog—faxes, chart updates, and records requests handled consistently every shift.",
    tasks: [
      "Complete routine EHR updates using practice-approved information",
      "Manage medical fax queues by sorting, labeling, and routing incoming items",
      "Process outbound and inbound medical records requests and follow-ups",
      "Handle administrative data entry and daily task tracker follow-up",
    ],
    workflowTitle: "Illustrative Daily Back-Office Workflow",
    workflow: [
      {
        step: 1,
        label: "Review incoming fax and records queue",
        detail: "VA reviews incoming fax items and medical records requests at the start of each shift.",
      },
      {
        step: 2,
        label: "Identify and categorize incoming documents",
        detail: "Categorizes each document under your practice's approved naming and filing rules.",
      },
      {
        step: 3,
        label: "Route documents to the appropriate team",
        detail: "Routes labeled items to the designated staff queue without interpreting clinical content.",
      },
      {
        step: 4,
        label: "Update the approved task tracker and summarize outstanding work",
        detail: "Updates your daily tracker and sends a concise summary of completed and open items.",
      },
    ],
    escalationBoundary:
      "Clinical decisions and record interpretation remain with your practice. Your VA never interprets clinical records and works strictly under your approved workflows and access permissions.",
    faqs: [
      {
        question: "Does the VA interpret clinical records or lab results?",
        answer:
          "No. Your VA sorts, labels, and routes documents according to your written rules—clinical interpretation and medical decisions always remain with your practice.",
      },
      {
        question: "How does the VA access our task tracker or practice systems?",
        answer:
          "Your practice defines the approved workflows and grants role-based access permissions during onboarding. We do not claim pre-built third-party integrations.",
      },
      {
        question: "How do we track what back-office work was completed each day?",
        answer:
          "The VA updates your approved daily task tracker and provides a clear end-of-shift summary of completed tasks and outstanding follow-ups.",
      },
    ],
    relatedLinks: [
      {
        label: "Home Health Virtual Assistants",
        href: "/who-we-support/home-health/",
      },
      {
        label: "Home Care Virtual Assistants",
        href: "/who-we-support/home-care/",
      },
      {
        label: "Insurance & Authorization Support",
        href: "/services/insurance-verification-prior-authorizations/",
      },
    ],
    iconKey: "back-office",
    seo: {
      title: "Medical Back-Office Support – PracticeCrew",
      description:
        "Dedicated help managing faxes, records requests, administrative EHR updates and daily task tracking, strictly within your approved permissions.",
      canonicalPath: "/services/medical-back-office-support/",
    },
  },
];

export const SPECIALTIES_SEED: SpecialtyItem[] = [
  {
    slug: "home-health",
    href: "/who-we-support/home-health/",
    name: "Home Health Agencies",
    eyebrow: "Home Health",
    heroPromise: "Keep referrals moving from receipt to admission.",
    audience: "Agency administrators, intake coordinators, and operations leaders",
    shortDescription:
      "Dedicated support to log new referrals, chase missing records, track physician orders, and keep your EMR up to date.",
    leadTasks: [
      "Log new referrals and audit packets against your agency intake checklist",
      "Request missing clinical notes, facesheets, and signed physician orders",
      "Verify insurance eligibility when in scope for your intake workflow",
      "Update your EMR and flag stalled cases before admission windows slip",
    ],
    illustrativeScenario: {
      title: "Illustrative Home Health Scenario",
      steps: [
        "A hospital referral arrives without all required clinical documents.",
        "Your VA logs the referral immediately and checks it against your agency checklist.",
        "They contact the referring office to request missing records and update the EMR.",
        "Your intake team receives a clear status update ready for clinical review.",
      ],
      ownershipNote:
        "The home health agency always owns admission decisions and clinical oversight.",
    },
    faqs: [
      {
        question: "What can a VA do when a referral is incomplete?",
        answer:
          "Your VA logs the referral, identifies missing items using your checklist, requests records from the referring office, and flags the file for your intake coordinator.",
      },
      {
        question: "How are outstanding physician orders tracked?",
        answer:
          "The VA maintains an active follow-up tracker for unsigned or pending orders, logs outreach attempts, and escalates overdue items to your clinical team.",
      },
      {
        question: "How does onboarding work with our agency's intake workflow?",
        answer:
          "During onboarding, your agency provides its intake checklist, documentation rules, and approved system access permissions so your VA aligns with your workflow before launch.",
      },
    ],
    relatedServices: [
      {
        label: "Intake & Referral Support",
        href: "/services/patient-intake-referrals/",
      },
      {
        label: "Insurance & Authorization Support",
        href: "/services/insurance-verification-prior-authorizations/",
      },
      {
        label: "Back-Office Support",
        href: "/services/medical-back-office-support/",
      },
    ],
    illustrationKey: "home-health",
    seo: {
      title: "Home Health Virtual Assistants – PracticeCrew",
      description:
        "Get a dedicated home health VA to log referrals, request missing records, follow up on physician orders and update your intake team.",
      canonicalPath: "/who-we-support/home-health/",
    },
  },
  {
    slug: "home-care",
    href: "/who-we-support/home-care/",
    name: "Home Care Agencies",
    eyebrow: "Home Care",
    heroPromise: "Keep caregiver schedules covered and families informed.",
    audience: "Home care agency owners, schedulers, and client service managers",
    shortDescription:
      "Dedicated support for caregiver scheduling, call-off coordination, new client inquiries, and timely family follow-ups.",
    leadTasks: [
      "Maintain caregiver schedules and confirm upcoming shift assignments",
      "Coordinate last-minute call-offs and open shifts using your approved coverage list",
      "Answer new client inquiries and route qualified leads to your care manager",
      "Follow up with families and confirm approved schedule updates",
    ],
    illustrativeScenario: {
      title: "Illustrative Home Care Scheduling Scenario",
      steps: [
        "A caregiver calls off ahead of a morning client visit.",
        "Your VA checks your approved coverage list and begins structured outreach.",
        "They log every outreach attempt and confirm the replacement under your agency rules.",
        "Any unresolved shift is escalated immediately to your on-duty coordinator.",
      ],
      ownershipNote:
        "Your agency approves all schedule policies, caregiver matching rules, and client commitments.",
    },
    faqs: [
      {
        question: "Can the VA help coordinate last-minute call-offs?",
        answer:
          "Yes. Your VA follows your approved caregiver coverage list, logs outreach, confirms approved replacements, and escalates unresolved shifts right away.",
      },
      {
        question: "Who approves schedule changes?",
        answer:
          "Your agency sets the scheduling rules and approval thresholds. Routine confirmations follow your playbook, while exceptions escalate to your scheduler or manager.",
      },
      {
        question: "Can a VA follow up with new families?",
        answer:
          "Yes. They answer incoming family inquiries promptly, capture intake details, and schedule consultations with your care manager.",
      },
    ],
    relatedServices: [
      {
        label: "Virtual Front Desk",
        href: "/services/virtual-medical-receptionist/",
      },
      {
        label: "Back-Office Support",
        href: "/services/medical-back-office-support/",
      },
    ],
    illustrationKey: "home-care",
    seo: {
      title: "Home Care Virtual Assistants – PracticeCrew",
      description:
        "Hire a dedicated home care VA for caregiver scheduling, call-off coordination, client inquiries and family follow-ups.",
      canonicalPath: "/who-we-support/home-care/",
    },
  },
];

export const HIRING_STEPS_SEED: HiringStep[] = [
  {
    number: "01",
    title: "15-Minute Discovery Call",
    description:
      "Share your daily bottlenecks—patient calls, referrals, insurance checks, caregiver scheduling, or back-office queues—and the tools you use.",
    outcome: "Clear role scope & workflow fit",
  },
  {
    number: "02",
    title: "Matched Candidate Review",
    description:
      "We align candidate experience to your specialty, communication style, and US time-zone coverage before you interview and select your teammate.",
    outcome: "Dedicated VA selected by your team",
  },
  {
    number: "03",
    title: "Structured Onboarding & Launch",
    description:
      "Your VA integrates into your phone system, EHR/EMR, and written escalation rules with clear daily check-ins and ongoing operational support.",
    outcome: "Live support inside your workflow",
  },
];

export const HOME_FAQS_SEED: FaqItem[] = [
  {
    question: "How is a PracticeCrew VA different from a general virtual assistant?",
    answer:
      "PracticeCrew focuses exclusively on healthcare practices, home health agencies, and home care agencies. Your VA is dedicated to your team and works inside your existing EHR, EMR, phone, and scheduling workflows.",
  },
  {
    question: "Who owns clinical decisions and patient care?",
    answer:
      "Your practice or agency always retains 100% ownership of clinical triage, medical advice, admission decisions, and payer appeals. Your VA handles administrative coordination and follows your written escalation rules.",
  },
  {
    question: "Can we start with one focused role like front desk or intake?",
    answer:
      "Yes. Most practices start by offloading their highest-friction queue—such as incoming calls, incomplete referrals, eligibility checks, or caregiver call-offs—and expand from there.",
  },
  {
    question: "What happens during the 15-minute discovery call?",
    answer:
      "We review your current admin workload, EHR/EMR and phone setup, coverage hours, and escalation boundaries so you can see exactly how a dedicated VA fits your operation.",
  },
];

export const BLOG_POSTS_SEED: BlogPost[] = [
  {
    id: 1,
    slug: "how-to-reduce-incomplete-home-health-referrals",
    title: "How Home Health Intake Teams Cut Referral Delays Without Adding In-House Overhead",
    excerpt:
      "A practical look at separating referral logging and missing-document follow-up from clinical admission review.",
    contentHtml:
      "<p>Incomplete referrals slow down admissions and frustrate hospital discharge planners. When your clinical intake coordinators spend half their morning chasing facesheets and unsigned orders, high-priority cases wait.</p><p>By assigning a dedicated intake VA to log incoming packets, audit completeness against your agency checklist, and follow up with referring offices, your clinical team can focus purely on admission decisions.</p>",
    publishedAt: "2026-11-18T10:00:00Z",
    updatedAt: "2026-11-18T10:00:00Z",
    authorName: "PracticeCrew Editorial Team",
    category: "Home Health Operations",
    readingTimeMinutes: 4,
    seo: {
      title: "How Home Health Intake Teams Cut Referral Delays – PracticeCrew",
      description:
        "Learn how home health intake teams separate referral logging and missing-document follow-up from clinical admission review.",
      canonicalPath: "/blog/how-to-reduce-incomplete-home-health-referrals/",
    },
  },
  {
    id: 2,
    slug: "front-desk-call-escalation-playbook-medical-practices",
    title: "Building a Clear Front-Desk Call Escalation Playbook for Medical Practices",
    excerpt:
      "Define which patient calls a virtual medical receptionist schedules, documents, or routes immediately to clinical staff.",
    contentHtml:
      "<p>Every medical practice relies on clear boundaries at the front desk. Patients want fast answers for scheduling and confirmations, while clinical questions must reach triage without delay.</p><p>Documenting your scheduling rules, approved message templates, and urgent escalation paths ensures consistent patient service from day one.</p>",
    publishedAt: "2026-11-28T10:00:00Z",
    updatedAt: "2026-11-28T10:00:00Z",
    authorName: "PracticeCrew Editorial Team",
    category: "Practice Operations",
    readingTimeMinutes: 5,
    seo: {
      title: "Front-Desk Call Escalation Playbook for Medical Practices – PracticeCrew",
      description:
        "Define clear boundaries for virtual medical receptionists—scheduling, documentation, and clinical call routing.",
      canonicalPath: "/blog/front-desk-call-escalation-playbook-medical-practices/",
    },
  },
];
