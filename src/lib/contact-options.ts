/** Shared by the contact wizard (client) and /api/contact (server allowlists). */

export const ORGANIZATION_TYPES = [
  {
    value: "Medical Practice",
    description: "Clinics and physician practices handling calls, referrals and payer work.",
  },
  {
    value: "Home Health Agency",
    description: "Skilled home health teams coordinating intake, referrals and authorizations.",
  },
  {
    value: "Home Care Agency",
    description: "Non-medical care agencies coordinating schedules and caregiver communication.",
  },
  {
    value: "Other Healthcare Organization",
    description: "Another healthcare business with administrative work to hand off.",
  },
] as const;

export const MEDICAL_SPECIALTIES = [
  "Primary Care / Family Medicine",
  "Internal Medicine",
  "Pediatrics",
  "OB/GYN",
  "Cardiology",
  "Dermatology",
  "Orthopedics",
  "Behavioral Health",
  "Physical Therapy / Rehab",
  "Urgent Care",
  "Multi-Specialty Group",
  "Other",
] as const;

export const SERVICE_OPTIONS = [
  {
    value: "Virtual Front Desk / Patient Calls",
    description: "Answer and route patient calls, take messages, keep the front desk covered.",
  },
  {
    value: "Appointment Scheduling",
    description: "Book, confirm and reschedule appointments within your rules.",
  },
  {
    value: "Patient Intake & Referrals",
    description: "Log referrals, chase missing information and keep intake moving.",
  },
  {
    value: "Insurance Verification",
    description: "Check eligibility and benefits and record the results for your team.",
  },
  {
    value: "Prior Authorization Support",
    description: "Prepare packets, submit requests and track status follow-ups.",
  },
  {
    value: "Medical Back-Office Support",
    description: "Faxes, records requests, routing and other recurring admin tasks.",
  },
] as const;

export const ORGANIZATION_VALUES: string[] = ORGANIZATION_TYPES.map((o) => o.value);
export const SERVICE_VALUES: string[] = SERVICE_OPTIONS.map((s) => s.value);

export const MAX_TEXT = 2000;
