"use client";

import React from "react";
import Image from "next/image";
import { CalendarCheck, Check, Warning } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { PauseButton } from "@/components/home-health/PauseButton";
import { useStepper } from "@/components/home-health/useStepper";
import styles from "@/components/home-health/hh.module.css";

const STAGES = [
  { label: "Call-off", note: "Caregiver calls off before the 8:00 visit" },
  { label: "Coverage check", note: "Approved coverage list opened" },
  { label: "Outreach logged", note: "Each call and text logged, with time" },
  { label: "Covered", note: "Replacement confirmed under your agency rules" },
];

const ROWS = [
  { time: "8:00", client: "Client visit A" },
  { time: "10:30", client: "Client visit B" },
  { time: "1:00", client: "Client visit C" },
];

function rowA(step: number) {
  if (step === 0) return { text: "Called off", tone: "warn" as const };
  if (step === 1) return { text: "Open shift", tone: "warn" as const };
  if (step === 2) return { text: "Outreach in progress", tone: "warn" as const };
  return { text: "Covered", tone: "ok" as const };
}

export function ShiftBoard() {
  const { ref, step, paused, reducedMotion, select, toggle } = useStepper(STAGES.length, 3200, STAGES.length - 1);
  const a = rowA(step);

  return (
    <div ref={ref} className="rounded-3xl bg-white p-4 text-navy shadow-lg sm:p-5">
      <div className="relative h-28 overflow-hidden rounded-2xl sm:h-32">
        <Image
          src="/photos/home-care-scheduling.jpg"
          alt="Home care scheduling coordinator wearing a headset and taking notes at a warm oak desk"
          width={1200}
          height={900}
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="h-full w-full object-cover object-[50%_30%]"
        />
        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2 py-1 text-[11px] font-bold text-navy">
          <CalendarCheck size={14} weight="duotone" className="text-teal" aria-hidden="true" />
          Today&apos;s shift board · Illustrative
        </span>
      </div>

      <ul className="mt-3 space-y-2" aria-hidden="true">
        {ROWS.map((r, i) => {
          const first = i === 0;
          const warn = first && a.tone === "warn";
          return (
            <li key={r.time} className={cn("flex min-h-[48px] items-center gap-3 rounded-xl border px-3 text-xs font-semibold transition-colors duration-500", warn ? "border-dashed border-amber-500 bg-amber-50" : first ? "border-teal/40 bg-mint-soft" : "border-border bg-white")}>
              <span className="w-10 shrink-0 font-display font-bold tabular-nums">{r.time}</span>
              <span className="flex-1">{r.client}</span>
              {first ? (
                <span key={step} className={cn(styles.enter, "inline-flex items-center gap-1", warn ? "text-amber-800" : "text-teal")}>
                  {warn ? <Warning size={14} weight="bold" /> : <Check size={14} weight="bold" />}
                  {a.text}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-teal">
                  <Check size={14} weight="bold" />
                  Confirmed
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Call-off stages">
        {STAGES.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-current={i === step ? "step" : undefined}
            onClick={() => select(i)}
            className={cn("min-h-[44px] flex-1 cursor-pointer rounded-lg px-2 text-[11px] font-bold transition-colors duration-300", i === step ? "bg-navy text-white" : i < step ? "bg-teal/15 text-navy" : "bg-mint text-slate hover:bg-teal/15")}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-2 min-h-[2.5rem] text-sm font-medium">{STAGES[step].note}</p>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] text-slate">Illustrative workflow. Your agency approves all schedule policies.</p>
        {!reducedMotion && <PauseButton paused={paused} onToggle={toggle} label="demo" className="text-teal hover:text-navy" />}
      </div>
    </div>
  );
}
