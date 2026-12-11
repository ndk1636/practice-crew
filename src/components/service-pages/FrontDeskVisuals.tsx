"use client";

import React from "react";
import { CalendarCheck, NotePencil, PhoneCall, PhoneIncoming, ShieldCheck } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { HeroShell, Mark, Row, delay, enter } from "./ui";

const SLOTS = ["9:00", "9:30", "10:00", "10:30"];

function Slots({ taken, hold }: { taken: number[]; hold?: number }) {
  return (
    <div className="grid grid-cols-4 gap-1.5">
      {SLOTS.map((t, i) => (
        <span key={t} className={cn("flex h-11 flex-col items-center justify-center rounded-lg text-[11px] font-bold tabular-nums transition-colors duration-500", taken.includes(i) ? "bg-teal text-white" : hold === i ? "border border-dashed border-teal bg-mint-soft text-navy" : "bg-mint text-slate")}>
          {t}
        </span>
      ))}
    </div>
  );
}

export function FrontDeskHero() {
  return (
    <HeroShell
      src="/photos/front-desk-receptionist.jpg"
      alt="Virtual medical receptionist wearing a headset at a bright practice desk with monitor angled away"
      tag="Front desk · Illustrative"
      stages={["Answer", "Check rules", "Book or route", "Log"]}
      note="Illustrative workflow. Your practice sets every rule."
      render={(s) => (
        <>
          <Row tone={s === 0 ? "dark" : "idle"} right={s === 0 ? <PhoneIncoming size={16} weight="bold" aria-hidden="true" /> : <Mark />}>
            {s === 0 ? "Incoming patient call · greeting per your script" : "Caller identity verified per clinic protocol"}
          </Row>
          {s === 0 && (
            <>
              <Slots taken={[]} />
              <Row d={150} tone="ok" right={<Mark />}>Greeting follows your approved script</Row>
            </>
          )}
          {s >= 1 && <Slots taken={s >= 2 ? [2] : [0]} hold={s === 1 ? 2 : undefined} />}
          {s === 1 && <Row d={150}>Provider availability and visit-type rules checked</Row>}
          {s === 2 && (
            <>
              <Row tone="ok" d={150} right={<CalendarCheck size={16} weight="duotone" className="text-teal" aria-hidden="true" />}>Appointment booked inside your calendar rules</Row>
              <Row tone="warn" d={350} right={<ShieldCheck size={14} weight="bold" className="text-amber-700" aria-hidden="true" />}>Clinical question routed to your designated contact</Row>
            </>
          )}
          {s === 3 && <Row tone="ok" d={150} right={<NotePencil size={16} weight="duotone" className="text-teal" aria-hidden="true" />}>Call note logged in your designated system</Row>}
        </>
      )}
    />
  );
}

export function FrontDeskScene({ step }: { step: number }) {
  return (
    <div key={step} className="space-y-2">
      {step === 0 && (
        <>
          <div className={cn(enter, "flex items-center gap-3 rounded-2xl bg-navy p-4 text-white")}>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#7CE0DB] text-navy"><PhoneCall size={22} weight="fill" /></span>
            <span className="text-sm font-bold">Patient call answered</span>
          </div>
          <Row d={200} tone="ok" right={<Mark />}>Practice greeting used</Row>
          <Row d={380} tone="ok" right={<Mark />}>Identity verified per clinic protocol</Row>
        </>
      )}
      {step === 1 && (
        <>
          <p className="text-xs font-bold text-slate">Provider availability</p>
          <Slots taken={[0, 3]} hold={2} />
          <Row d={200} right={<Mark />}>Visit-type rule applied</Row>
          <Row d={380} right={<Mark />}>Scheduling buffer respected</Row>
        </>
      )}
      {step === 2 && (
        <div className="grid grid-cols-2 gap-2">
          <div className={cn(enter, "rounded-2xl border border-teal/40 bg-mint-soft p-3 text-xs font-bold text-navy")}>
            <CalendarCheck size={22} weight="duotone" className="text-teal" />
            <p className="mt-2">Book</p>
            <p className="mt-1 font-medium text-slate">Visit scheduled in your calendar</p>
          </div>
          <div style={delay(250)} className={cn(enter, "rounded-2xl border border-dashed border-amber-500 bg-amber-50 p-3 text-xs font-bold text-amber-900")}>
            <ShieldCheck size={22} weight="duotone" />
            <p className="mt-2">Route</p>
            <p className="mt-1 font-medium">Clinical questions go to your clinical contact</p>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className={cn(enter, "rounded-2xl border border-border bg-mint-soft p-4 text-xs font-medium text-navy")}>
          <p className="flex items-center gap-2 font-bold"><NotePencil size={18} weight="duotone" className="text-teal" />Call note</p>
          <div className="mt-3 space-y-2">
            <span className="block h-2 w-11/12 rounded bg-navy/15" />
            <span className="block h-2 w-9/12 rounded bg-navy/15" />
            <span className="block h-2 w-10/12 rounded bg-navy/15" />
          </div>
          <p className="mt-3 text-slate">Outcome, caller and next step, logged in your designated system.</p>
        </div>
      )}
    </div>
  );
}
