"use client";

import React from "react";
import { Check } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { PauseButton } from "@/components/home-health/PauseButton";
import { useStepper } from "@/components/home-health/useStepper";

export type WorkflowStep = { step: number; label: string; detail: string };

/** Interactive 4-step workflow. Each service supplies its own purpose-built scene. */
export function WorkflowStepper({
  steps,
  scene: Scene,
  intervalMs = 4500,
}: {
  steps: WorkflowStep[];
  scene: React.ComponentType<{ step: number }>;
  intervalMs?: number;
}) {
  const { ref, step, paused, reducedMotion, select, toggle } = useStepper(steps.length, intervalMs, steps.length - 1);

  return (
    <div ref={ref} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-6">
        <ol className="space-y-1">
          {steps.map((s, i) => {
            const active = i === step;
            const done = i < step;
            return (
              <li key={s.step} className="relative">
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className={cn("absolute top-12 -bottom-3 left-[33px] w-0.5 transition-colors duration-500", done ? "bg-teal" : "bg-teal/20")} />
                )}
                <button
                  type="button"
                  aria-current={active ? "step" : undefined}
                  onClick={() => select(i)}
                  className={cn("flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-colors duration-300", active ? "border-teal/50 bg-white shadow-2xs" : "border-transparent hover:bg-white/60")}
                >
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold transition-colors duration-300", active ? "bg-navy text-white" : done ? "bg-teal text-white" : "bg-white text-teal ring-1 ring-border")}>
                    {done ? <Check size={16} weight="bold" aria-hidden="true" /> : s.step}
                  </span>
                  <span>
                    <span className="block font-display text-base font-bold text-navy">{s.label}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate">{s.detail}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        {!reducedMotion && <PauseButton paused={paused} onToggle={toggle} label="walkthrough" className="mt-2 ml-2 text-teal hover:text-navy" />}
      </div>
      <div aria-hidden="true" className="lg:col-span-6">
        <div className="rounded-3xl border border-teal/15 bg-white p-5 shadow-xs sm:p-6 lg:sticky lg:top-24">
          <Scene step={step} />
          <p className="mt-4 text-center text-[11px] font-medium text-slate">Illustrative workflow. Your practice approves every rule.</p>
        </div>
      </div>
    </div>
  );
}
