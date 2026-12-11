"use client";

import React from "react";
import { Clock, FileText, PaperPlaneTilt, Tray } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { HeroShell, Mark, Row, delay, enter } from "./ui";

const DOCS: Array<[string, boolean]> = [["Facesheet", true], ["Clinical notes", false], ["Physician order", false]];

function Checklist({ resolved }: { resolved: boolean }) {
  return (
    <>
      {DOCS.map(([n, ok], i) => (
        <Row key={n} d={i * 120} tone={ok || resolved ? "ok" : "warn"} right={<Mark warn={!ok && !resolved} />}>
          {n} {ok || resolved ? "received" : "missing"}
        </Row>
      ))}
    </>
  );
}

const STATUS = ["Received", "Incomplete", "Awaiting records", "Flagged for intake lead"];

export function IntakeHero() {
  return (
    <HeroShell
      src="/photos/intake-referral-coordinator.jpg"
      alt="Healthcare intake coordinator organizing unmarked referral folders at a bright desk with laptop angled away"
      tag="Referral packet · Illustrative"
      stages={["Log", "Audit", "Request", "Update"]}
      note="Illustrative. Your team makes all admission decisions."
      render={(s) => (
        <>
          <Row tone="dark" right={<span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px]">{STATUS[s]}</span>}>Referral packet · tracker status</Row>
          {s === 0 ? (
            <>
              <Row d={150} tone="ok" right={<Tray size={16} weight="duotone" className="text-teal" aria-hidden="true" />}>Source, time and status logged in your tracker</Row>
              <Row d={300}>Packet audit against your checklist · next</Row>
              <Row d={450}>Missing-records requests · if needed</Row>
            </>
          ) : <Checklist resolved={false} />}
          {s === 2 && <Row d={400} right={<PaperPlaneTilt size={14} weight="bold" className="text-teal" aria-hidden="true" />}>Records request sent to referring office</Row>}
          {s === 3 && <Row d={400} tone="warn" right={<Clock size={14} weight="bold" className="text-amber-700" aria-hidden="true" />}>Stalled items flagged to your intake lead</Row>}
        </>
      )}
    />
  );
}

export function IntakeScene({ step }: { step: number }) {
  const cols = [
    ["Received", step === 0 ? 1 : 0],
    ["Awaiting records", step === 1 || step === 2 ? 1 : 0],
    ["Flagged for lead", step === 3 ? 1 : 0],
  ] as const;
  return (
    <div key={step} className="space-y-3">
      <div className="grid grid-cols-3 gap-2" role="presentation">
        {cols.map(([name, n]) => (
          <div key={name} className="rounded-xl bg-mint p-2 text-center text-[11px] font-bold text-slate">
            {name}
            <div className="mt-2 flex h-14 items-center justify-center">
              {n ? <span className={cn(enter, "flex h-12 w-10 items-center justify-center rounded-md bg-white text-teal shadow-xs ring-1 ring-border")}><FileText size={22} weight="duotone" /></span> : <span className="h-12 w-10 rounded-md border border-dashed border-border" />}
            </div>
          </div>
        ))}
      </div>
      {step === 1 && <Checklist resolved={false} />}
      {step === 2 && (
        <>
          <Row tone="ok" right={<Mark />}>Request 1 sent · time logged</Row>
          <Row d={250} tone="idle" right={<Clock size={14} className="text-slate" aria-hidden="true" />}>Follow-up 2 scheduled</Row>
        </>
      )}
      {step === 0 && <Row d={150} tone="ok" right={<Mark />}>Logged from your designated intake queue</Row>}
      {step === 3 && <div style={delay(150)} className={cn(enter, "rounded-xl border border-dashed border-amber-500 bg-amber-50 p-3 text-xs font-semibold text-amber-900")}>Packet still incomplete. Intake lead alerted with a note of every attempt.</div>}
    </div>
  );
}
