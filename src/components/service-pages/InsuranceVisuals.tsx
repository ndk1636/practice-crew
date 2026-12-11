"use client";

import React from "react";
import { ClockCountdown, FileArrowUp, ListChecks, ShieldCheck } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { HeroShell, Mark, Row, delay, enter } from "./ui";

const BENEFITS = ["Coverage status", "Copay and deductible", "Visit limits"];

function Packet({ n }: { n: number }) {
  return (
    <div className="flex items-end gap-1.5">
      {["Practice-approved form", "Supporting documents", "Reference sheet"].map((d, i) => (
        <span key={d} style={delay(i * 180)} className={cn(enter, "flex h-16 flex-1 items-end rounded-lg border p-2 text-[10px] font-bold", i < n ? "border-teal/40 bg-mint-soft text-navy" : "border-dashed border-border text-slate")}>{d}</span>
      ))}
    </div>
  );
}

export function InsuranceHero() {
  return (
    <HeroShell
      src="/photos/insurance-verification-specialist.jpg"
      alt="Healthcare insurance verification specialist wearing a headset at a bright desk with monitor angled away"
      tag="Eligibility desk · Illustrative"
      stages={["Eligibility", "Packet", "Status", "Exceptions"]}
      note="Illustrative. No payer approval is ever guaranteed."
      render={(s) => (
        <>
          {s === 0 && (
            <>
              {BENEFITS.map((b, i) => <Row key={b} d={i * 160} tone="ok" right={<Mark />}>{b} recorded</Row>)}
              <Row d={500}>Administrative packet · next if needed</Row>
            </>
          )}
          {s === 1 && (
            <>
              <Packet n={3} />
              <Row d={500} tone="ok" right={<FileArrowUp size={16} weight="duotone" className="text-teal" aria-hidden="true" />}>Administrative packet submitted</Row>
            </>
          )}
          {s === 2 && (
            <>
              <Row tone="idle" right={<span className="text-[10px] text-slate">Ref logged</span>}>Authorization request · pending</Row>
              <Row d={200} right={<ClockCountdown size={16} weight="duotone" className="text-teal" aria-hidden="true" />}>Routine payer follow-up scheduled</Row>
            </>
          )}
          {s === 3 && (
            <>
              <Row tone="ok" right={<Mark />}>Findings recorded in your system</Row>
              <Row d={200} tone="warn" right={<ShieldCheck size={14} weight="bold" className="text-amber-700" aria-hidden="true" />}>Denial or clinical request routed to your team</Row>
            </>
          )}
        </>
      )}
    />
  );
}

export function InsuranceScene({ step }: { step: number }) {
  return (
    <div key={step} className="space-y-2">
      {step === 0 && (
        <>
          <p className="flex items-center gap-2 text-xs font-bold text-slate"><ListChecks size={18} weight="duotone" className="text-teal" />Ahead of scheduled care</p>
          {BENEFITS.map((b, i) => <Row key={b} d={i * 180} tone="ok" right={<Mark />}>{b}</Row>)}
        </>
      )}
      {step === 1 && <Packet n={3} />}
      {step === 2 && (
        <ol className="space-y-2 border-l-2 border-teal/30 pl-4">
          {["Request submitted", "Reference number logged", "Routine follow-up"].map((t, i) => (
            <li key={t} style={delay(i * 220)} className={cn(enter, "relative rounded-lg bg-mint-soft px-3 py-2.5 text-xs font-semibold text-navy")}>
              <span className="absolute top-1/2 -left-[22px] h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-teal" />
              {t}
            </li>
          ))}
        </ol>
      )}
      {step === 3 && (
        <>
          <Row tone="ok" right={<Mark />}>Findings documented with date and payer reference</Row>
          <Row d={250} tone="warn" right={<Mark warn />}>Clinical justification stays with your practice</Row>
        </>
      )}
    </div>
  );
}
