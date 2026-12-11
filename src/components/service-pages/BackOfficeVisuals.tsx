"use client";

import React from "react";
import { Files, ListChecks, Tray } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { HeroShell, Mark, Row, delay, enter } from "./ui";

const LANES = ["Records", "Referrals", "Admin"];
const ITEMS = ["Fax 1", "Fax 2", "Fax 3"];

function Lanes({ routed }: { routed: boolean }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {LANES.map((l, i) => (
        <div key={l} className="rounded-xl bg-mint p-2 text-center text-[11px] font-bold text-slate">
          {l}
          <div className="mt-2 flex h-12 items-center justify-center">
            {routed ? <span style={delay(i * 200)} className={cn(enter, "rounded-md bg-white px-2 py-1.5 text-[10px] font-bold text-teal ring-1 ring-border")}>{ITEMS[i]}</span> : <span className="h-9 w-12 rounded-md border border-dashed border-border" />}
          </div>
        </div>
      ))}
    </div>
  );
}

export function BackOfficeHero() {
  return (
    <HeroShell
      src="/photos/medical-back-office-support.jpg"
      alt="Medical back-office administrative specialist organizing unmarked folders at a sunlit desk with monitor angled away"
      tag="Shift queue · Illustrative"
      stages={["Review", "Label", "Route", "Summarize"]}
      note="Illustrative. Work stays inside your approved permissions."
      render={(s) => (
        <>
          {s <= 1 && ITEMS.map((f, i) => (
            <Row key={f} d={i * 130} right={s === 1 ? <span className="rounded bg-mint px-1.5 py-0.5 text-[10px] text-teal">{LANES[i]}</span> : <Tray size={14} className="text-slate" aria-hidden="true" />}>{f} · incoming queue</Row>
          ))}
          {s <= 1 && <Row d={450} tone="idle">Task tracker · updated at end of shift</Row>}
          {s === 2 && <Lanes routed />}
          {s === 3 && (
            <>
              <Row tone="ok" right={<Mark />}>Task tracker updated</Row>
              <Row d={200} right={<ListChecks size={16} weight="duotone" className="text-teal" aria-hidden="true" />}>End-of-shift summary: 3 completed, 1 open</Row>
            </>
          )}
        </>
      )}
    />
  );
}

export function BackOfficeScene({ step }: { step: number }) {
  return (
    <div key={step} className="space-y-3">
      {step === 0 && (
        <>
          <p className="flex items-center gap-2 text-xs font-bold text-slate"><Files size={18} weight="duotone" className="text-teal" />Start of shift</p>
          {["Fax queue", "Records requests"].map((q, i) => <Row key={q} d={i * 200} right={<span className="text-[10px] text-slate">to review</span>}>{q}</Row>)}
        </>
      )}
      {step === 1 && ITEMS.map((f, i) => <Row key={f} d={i * 180} tone="ok" right={<span className="rounded bg-white px-1.5 py-0.5 text-[10px] text-teal ring-1 ring-border">{LANES[i]}</span>}>{f} · named under your filing rules</Row>)}
      {step === 2 && (
        <>
          <Lanes routed />
          <p className="text-center text-[11px] font-medium text-slate">Routed to your staff queues. No clinical content interpreted.</p>
        </>
      )}
      {step === 3 && (
        <div className={cn(enter, "rounded-2xl bg-mint-soft p-4")}>
          <p className="text-xs font-bold text-navy">Daily summary</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center">
            <span className="rounded-xl bg-white p-3 ring-1 ring-border"><b className="block font-display text-2xl text-teal">3</b><span className="text-[11px] text-slate">completed</span></span>
            <span className="rounded-xl bg-white p-3 ring-1 ring-border"><b className="block font-display text-2xl text-amber-700">1</b><span className="text-[11px] text-slate">open</span></span>
          </div>
        </div>
      )}
    </div>
  );
}
