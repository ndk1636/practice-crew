"use client";

import React from "react";
import Image from "next/image";
import {
  BellRinging,
  Check,
  ClipboardText,
  Database,
  FileText,
  PaperPlaneTilt,
  SealCheck,
  Warning,
} from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { PauseButton } from "./PauseButton";
import { useStepper } from "./useStepper";
import styles from "./hh.module.css";

const STAGES = [
  { label: "New hospital referral", icon: BellRinging },
  { label: "Referral logged", icon: ClipboardText },
  { label: "Missing documents identified", icon: Warning },
  { label: "Records request prepared", icon: PaperPlaneTilt },
  { label: "Records received, EMR updated", icon: Database },
  { label: "Ready for Clinical Review", icon: SealCheck },
];

type Tone = "wait" | "warn" | "done";

const TONES: Record<Tone, string> = {
  wait: "bg-mint-soft text-slate",
  warn: "bg-amber-100 text-amber-900",
  done: "bg-mint text-teal-hover",
};

/** Each row's [status, tone] for a given stage. */
const ROWS: { name: string; at: (s: number) => [string, Tone] }[] = [
  {
    name: "Facesheet",
    at: (s) => (s >= 2 ? ["On file", "done"] : ["To check", "wait"]),
  },
  {
    name: "Clinical notes",
    at: (s) =>
      s >= 4 ? ["Received", "done"] : s === 3 ? ["Requested", "warn"] : s === 2 ? ["Missing", "warn"] : ["To check", "wait"],
  },
  {
    name: "Physician order",
    at: (s) =>
      s >= 4 ? ["Signed copy received", "done"] : s === 3 ? ["Requested", "warn"] : s === 2 ? ["Pending signature", "warn"] : ["To check", "wait"],
  },
  {
    name: "EMR status",
    at: (s) => (s >= 4 ? ["Updated", "done"] : s >= 1 ? ["Open referral", "wait"] : ["Not entered", "wait"]),
  },
];

export function ReferralWorkspace() {
  const { ref, step, paused, reducedMotion, select, toggle } = useStepper(
    STAGES.length,
    2400,
    STAGES.length - 1
  );
  const stage = STAGES[step];
  const StageIcon = stage.icon;
  const ready = step === STAGES.length - 1;

  return (
    <div ref={ref}>
      <div className="grid gap-4 sm:grid-cols-[2fr_3fr]">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-white sm:aspect-auto">
          <Image
            src="/photos/home-health-intake.jpg"
            alt="Home health intake coordinator organizing referral packets at a sunlit desk with laptop screen angled away"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 22vw"
            className="object-cover object-[38%_center]"
          />
        </div>

        {/* The referral file */}
        <div>
          <span aria-hidden="true" className="ml-5 inline-block rounded-t-lg bg-white px-3 pt-1.5 text-[11px] font-bold text-navy">
            Example referral
          </span>
          <div className="rounded-2xl bg-white p-4 shadow-[0_28px_56px_-28px_rgba(16,41,67,0.45)]">
            <div
              key={step}
              className={cn(
                styles.enter,
                "flex min-h-[56px] items-center gap-3 rounded-xl px-3 py-2",
                ready ? "bg-teal text-white" : "bg-navy text-white"
              )}
            >
              <StageIcon size={22} weight="duotone" aria-hidden="true" className="shrink-0" />
              <span className="text-sm leading-tight font-bold">{stage.label}</span>
            </div>

            <ul aria-label="Example document status" className="mt-3 divide-y divide-border">
              {ROWS.map((row) => {
                const [status, tone] = row.at(step);
                return (
                  <li key={row.name} className="flex min-h-[44px] items-center gap-2.5">
                    <FileText size={18} weight="duotone" aria-hidden="true" className="shrink-0 text-teal" />
                    <span className="flex-1 text-xs font-semibold text-navy">{row.name}</span>
                    <span key={status} className={cn(styles.enter, "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-bold", TONES[tone])}>
                      {tone === "done" && <Check size={11} weight="bold" aria-hidden="true" />}
                      {tone === "warn" && <Warning size={11} weight="bold" aria-hidden="true" />}
                      {status}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div role="group" aria-label="Choose a workflow step" className="mt-2 grid grid-cols-6 gap-1">
              {STAGES.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  aria-label={`Step ${i + 1}: ${s.label}`}
                  aria-current={i === step ? "step" : undefined}
                  onClick={() => select(i)}
                  className="flex min-h-[32px] cursor-pointer items-center rounded"
                >
                  <span className={cn("block h-1.5 w-full rounded-full transition-colors duration-300", i <= step ? "bg-teal" : "bg-border")} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2 flex min-h-[44px] items-center justify-between gap-3 text-[11px] font-medium text-slate">
        <span>Illustrative workflow. Your agency makes all clinical and admission decisions.</span>
        {!reducedMotion && (
          <PauseButton paused={paused} onToggle={toggle} label="workflow" className="shrink-0 text-navy hover:text-teal" />
        )}
      </div>
    </div>
  );
}
