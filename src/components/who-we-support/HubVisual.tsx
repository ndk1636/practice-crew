"use client";

import React from "react";
import { CalendarCheck, FileText } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { PauseButton } from "@/components/home-health/PauseButton";
import { useStepper } from "@/components/home-health/useStepper";

const LANES = [
  { icon: FileText, name: "Home health", steps: ["Referral received", "Records requested", "Intake team updated", "Admission decision: your agency"] },
  { icon: CalendarCheck, name: "Home care", steps: ["Call-off received", "Coverage list checked", "Outreach logged", "Covered under your rules"] },
];

export function HubVisual() {
  const { ref, step, paused, reducedMotion, select, toggle } = useStepper(4, 2800, 3);
  return (
    <div ref={ref} className="rounded-3xl border border-border bg-white p-4 shadow-lg sm:p-5">
      <p className="text-[11px] font-bold text-slate">Two agency workflows · Illustrative</p>
      <div className="mt-3 space-y-4">
        {LANES.map((l) => {
          const Icon = l.icon;
          return (
            <div key={l.name}>
              <div className="flex items-center gap-2 text-sm font-bold text-navy">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-mint text-teal"><Icon size={18} weight="duotone" aria-hidden="true" /></span>
                {l.name}
              </div>
              <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden="true">
                {l.steps.map((_, i) => (
                  <span key={i} className={cn("h-1.5 rounded-full transition-colors duration-500", i <= step ? "bg-teal" : "bg-border")} />
                ))}
              </div>
              <p key={step} aria-live="polite" className="mt-2 min-h-[1.25rem] text-xs font-semibold text-navy">{l.steps[step]}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5" role="group" aria-label="Workflow stage">
          {[0, 1, 2, 3].map((i) => (
            <button key={i} type="button" aria-label={`Stage ${i + 1}`} aria-current={i === step ? "step" : undefined} onClick={() => select(i)} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg">
              <span className={cn("h-3 w-3 rounded-full transition-colors", i === step ? "bg-navy" : "bg-border")} />
            </button>
          ))}
        </div>
        {!reducedMotion && <PauseButton paused={paused} onToggle={toggle} label="demo" className="text-teal hover:text-navy" />}
      </div>
      <p className="text-[11px] text-slate">Your agency keeps every clinical, admission and scheduling decision.</p>
    </div>
  );
}
