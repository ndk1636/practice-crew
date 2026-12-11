"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  ShieldCheck,
} from "@phosphor-icons/react";

interface WorkflowTab {
  id: string;
  label: string;
  roleTitle: string;
  queueTag: string;
  statusLabel: string;
  href: string;
  steps: { title: string; detail: string; tag: string }[];
  boundary: string;
}

const WORKFLOW_TABS: WorkflowTab[] = [
  {
    id: "front-desk",
    label: "Front Desk",
    roleTitle: "Virtual Medical Receptionist",
    queueTag: "Inbound Patient Line",
    statusLabel: "Scheduled & Logged",
    href: "/services/virtual-medical-receptionist/",
    steps: [
      {
        title: "Answer incoming patient call",
        detail: "Greets caller with practice script and verifies demographics.",
        tag: "01",
      },
      {
        title: "Apply provider scheduling rules",
        detail: "Checks visit type, duration, and location buffers in your EHR.",
        tag: "02",
      },
      {
        title: "Book visit or route clinical call",
        detail: "Confirms appointment or transfers urgent symptoms to triage.",
        tag: "03",
      },
      {
        title: "Document call outcome",
        detail: "Writes structured note and confirmation in patient chart.",
        tag: "04",
      },
    ],
    boundary: "Clinical triage and medical advice stay with your nursing staff.",
  },
  {
    id: "intake",
    label: "Referrals",
    roleTitle: "Patient Intake & Referral Support",
    queueTag: "Fax & Portal Queue",
    statusLabel: "Records Requested",
    href: "/services/patient-intake-referrals/",
    steps: [
      {
        title: "Log incoming referral packet",
        detail: "Captures referral from fax or portal into your intake tracker.",
        tag: "01",
      },
      {
        title: "Audit against agency checklist",
        detail: "Verifies facesheet, signed orders, and recent clinical notes.",
        tag: "02",
      },
      {
        title: "Request missing records",
        detail: "Follows up with referring office and updates referral status.",
        tag: "03",
      },
      {
        title: "Hand off complete packet",
        detail: "Flags ready or stalled files for your clinical intake lead.",
        tag: "04",
      },
    ],
    boundary: "Admission acceptance and clinical review stay with your agency.",
  },
  {
    id: "insurance",
    label: "Prior Auth",
    roleTitle: "Insurance & Authorization Support",
    queueTag: "Payer Verification",
    statusLabel: "Benefits Verified",
    href: "/services/insurance-verification-prior-authorizations/",
    steps: [
      {
        title: "Check active eligibility & benefits",
        detail: "Verifies plan coverage, copays, deductibles, and visit limits.",
        tag: "01",
      },
      {
        title: "Submit administrative auth packet",
        detail: "Uploads practice-approved documentation to payer portal.",
        tag: "02",
      },
      {
        title: "Track & follow up on pending auths",
        detail: "Logs payer reference numbers and monitors expiring approvals.",
        tag: "03",
      },
      {
        title: "Route coverage exceptions",
        detail: "Escalates denials or peer-to-peer requests immediately.",
        tag: "04",
      },
    ],
    boundary: "Clinical justification and payer appeals remain with your clinicians.",
  },
  {
    id: "home-care",
    label: "Home Care",
    roleTitle: "Caregiver Scheduling Coordinator",
    queueTag: "Shift Coverage Desk",
    statusLabel: "Shift Covered",
    href: "/who-we-support/home-care/",
    steps: [
      {
        title: "Log caregiver call-off",
        detail: "Identifies open shift priority and client care requirements.",
        tag: "01",
      },
      {
        title: "Outreach to approved roster",
        detail: "Contacts eligible caregivers following your agency rules.",
        tag: "02",
      },
      {
        title: "Confirm replacement & notify family",
        detail: "Updates schedule and confirms approved change with family.",
        tag: "03",
      },
      {
        title: "Escalate unresolved gaps",
        detail: "Alerts on-duty care coordinator if a shift needs escalation.",
        tag: "04",
      },
    ],
    boundary: "Your agency sets all caregiver matching rules and shift policies.",
  },
];

export function OperationalWorkflowBoard() {
  const [activeId, setActiveId] = useState<string>(WORKFLOW_TABS[0].id);
  const activeTab =
    WORKFLOW_TABS.find((t) => t.id === activeId) ?? WORKFLOW_TABS[0];

  return (
    <div className="relative rounded-2xl border border-border bg-white shadow-[0_18px_45px_-20px_rgba(16,41,67,0.16)]">
      {/* Console Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-2xl border-b border-border bg-navy px-5 py-3.5 text-white">
        <div className="flex items-center gap-2.5">
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#7CE0DB]"
            aria-hidden="true"
          />
          <span className="font-display text-xs font-bold tracking-wider uppercase">
            Operations Console
          </span>
          <span className="hidden rounded bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/80 sm:inline-block">
            Illustrative Workflow
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/80">
          <Clock size={13} weight="bold" aria-hidden="true" />
          US Time-Zone Aligned
        </span>
      </div>

      {/* Interactive Role Selector */}
      <div
        role="tablist"
        aria-label="Healthcare virtual assistant workflows"
        className="grid grid-cols-2 gap-1.5 border-b border-border bg-mint-soft/70 p-2 sm:grid-cols-4"
      >
        {WORKFLOW_TABS.map((tab) => {
          const isSelected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              id={`tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveId(tab.id)}
              className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-150 ${
                isSelected
                  ? "bg-white text-navy shadow-xs ring-1 ring-border"
                  : "text-slate hover:bg-white/60 hover:text-navy"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active Workflow Panel */}
      <div
        role="tabpanel"
        id={`panel-${activeTab.id}`}
        aria-labelledby={`tab-${activeTab.id}`}
        className="p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/80 pb-4">
          <div>
            <div className="text-[11px] font-semibold tracking-wider text-teal uppercase">
              {activeTab.queueTag}
            </div>
            <h2 className="mt-0.5 font-display text-lg font-bold text-navy">
              {activeTab.roleTitle}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal">
            <CheckCircle size={14} weight="fill" aria-hidden="true" />
            {activeTab.statusLabel}
          </span>
        </div>

        {/* Connected Timeline Steps */}
        <ol className="relative mt-5 space-y-3 before:absolute before:top-4 before:bottom-4 before:left-[15px] before:w-px before:bg-border">
          {activeTab.steps.map((step) => (
            <li key={step.tag} className="relative flex items-start gap-3.5">
              <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-white font-display text-xs font-bold text-navy shadow-2xs">
                {step.tag}
              </span>
              <div className="flex-1 rounded-lg border border-border/70 bg-mint-soft/35 px-3.5 py-2.5">
                <div className="text-sm font-semibold text-navy">
                  {step.title}
                </div>
                <div className="mt-0.5 text-xs leading-relaxed text-slate">
                  {step.detail}
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* Escalation Guardrail + Role Link */}
        <div className="mt-5 flex flex-col gap-3 rounded-xl border border-teal/20 bg-mint p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <ShieldCheck
              size={18}
              weight="duotone"
              className="mt-0.5 shrink-0 text-teal"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-navy">
              <span className="font-semibold">Escalation boundary: </span>
              {activeTab.boundary}
            </p>
          </div>
          <Link
            href={activeTab.href}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-teal transition-colors hover:text-teal-hover"
          >
            Role details
            <ArrowRight size={13} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
