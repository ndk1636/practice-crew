"use client";

import React from "react";
import { Check, ClipboardText, ListMagnifyingGlass, PhoneX, SealCheck } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { PauseButton } from "@/components/home-health/PauseButton";
import { useStepper } from "@/components/home-health/useStepper";
import styles from "@/components/home-health/hh.module.css";

const SCENES = [
  { icon: PhoneX, title: "Call-off received", rows: ["warn:Morning visit uncovered", "ok:Client and visit time noted", "warn:Replacement needed"] },
  { icon: ListMagnifyingGlass, title: "Approved coverage list", rows: ["ok:Your approved list opened", "ok:Outreach order follows your rules", "warn:No replacement yet"] },
  { icon: ClipboardText, title: "Outreach logged", rows: ["ok:Every attempt logged with time", "ok:Replacement confirmed under your rules", "ok:Schedule updated"] },
  { icon: SealCheck, title: "Escalation if unresolved", rows: ["warn:Shift still open", "ok:On-duty coordinator alerted at once", "ok:Your agency decides next step"] },
];

export function CallOffJourney({ steps }: { steps: string[] }) {
  const { ref, step, paused, reducedMotion, select, toggle } = useStepper(steps.length, 4500);
  const scene = SCENES[step] ?? SCENES[0];
  const Icon = scene.icon;

  return (
    <div ref={ref} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        <ol className="space-y-1">
          {steps.map((text, i) => {
            const active = i === step;
            const done = i < step;
            return (
              <li key={text} className="relative">
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className={cn("absolute top-12 -bottom-3 left-[33px] w-0.5 transition-colors duration-500", done ? "bg-[#7CE0DB]" : "bg-white/15")} />
                )}
                <button
                  type="button"
                  aria-current={active ? "step" : undefined}
                  onClick={() => select(i)}
                  className={cn("flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-colors duration-300 focus-visible:outline-white!", active ? "border-[#7CE0DB]/60 bg-white/10" : "border-transparent hover:bg-white/5")}
                >
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold transition-colors duration-300", active ? "bg-[#7CE0DB] text-navy" : done ? "bg-teal text-white" : "bg-white/10 text-white")}>
                    {done ? <Check size={16} weight="bold" aria-hidden="true" /> : i + 1}
                  </span>
                  <span className="pt-1.5 text-sm leading-relaxed text-white sm:text-[0.95rem]">{text}</span>
                </button>
              </li>
            );
          })}
        </ol>
        {!reducedMotion && <PauseButton paused={paused} onToggle={toggle} label="scenario" className="mt-2 ml-2 text-white/85 hover:text-white focus-visible:outline-white!" />}
      </div>

      <div aria-hidden="true" className="lg:col-span-5">
        <div key={step} className={cn(styles.enter, "rounded-3xl bg-white p-5 sm:p-6")}>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white"><Icon size={26} weight="duotone" /></span>
            <span className="font-display text-base leading-tight font-bold text-navy">{scene.title}</span>
          </div>
          <ul className="mt-5 space-y-2.5">
            {scene.rows.map((r, i) => {
              const [kind, label] = r.split(":");
              const warn = kind === "warn";
              return (
                <li key={label} style={{ "--d": `${150 + i * 180}ms` } as React.CSSProperties} className={cn(styles.enter, "flex min-h-[48px] items-center gap-2.5 rounded-xl border px-3 text-xs font-semibold text-navy", warn ? "border-dashed border-amber-500 bg-amber-50" : "border-border bg-mint-soft")}>
                  <span className={cn("h-2 w-2 shrink-0 rounded-full", warn ? "bg-amber-600" : "bg-teal")} />
                  {label}
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-center text-[11px] font-medium text-slate">Illustrative workflow</p>
        </div>
      </div>
    </div>
  );
}
