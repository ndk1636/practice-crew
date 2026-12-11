"use client";

import React from "react";
import Image from "next/image";
import { Check, Warning } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { PauseButton } from "@/components/home-health/PauseButton";
import { useStepper } from "@/components/home-health/useStepper";
import styles from "@/components/home-health/hh.module.css";

export const enter = styles.enter;
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** A status row: tone ok (teal), warn (amber, dashed), idle (neutral) */
export function Row({
  tone = "idle",
  children,
  right,
  d = 0,
  className,
}: {
  tone?: "ok" | "warn" | "idle" | "dark";
  children: React.ReactNode;
  right?: React.ReactNode;
  d?: number;
  className?: string;
}) {
  return (
    <div
      style={delay(d)}
      className={cn(
        enter,
        "flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3 text-xs font-semibold text-navy transition-colors duration-500",
        tone === "warn" && "border-dashed border-amber-500 bg-amber-50 text-amber-900",
        tone === "ok" && "border-teal/40 bg-mint-soft",
        tone === "idle" && "border-border bg-white",
        tone === "dark" && "border-navy bg-navy text-white",
        className
      )}
    >
      <span className="flex-1">{children}</span>
      {right}
    </div>
  );
}

export function Mark({ warn }: { warn?: boolean }) {
  return warn ? (
    <Warning size={14} weight="bold" className="shrink-0 text-amber-700" aria-hidden="true" />
  ) : (
    <Check size={14} weight="bold" className="shrink-0 text-teal" aria-hidden="true" />
  );
}

/** Hero card: photo strip, a live scene driven by the stage, stage buttons, pause. */
export function HeroShell({
  src,
  alt,
  tag,
  stages,
  render,
  note,
  intervalMs = 3400,
}: {
  src: string;
  alt: string;
  tag: string;
  stages: string[];
  render: (step: number) => React.ReactNode;
  note: string;
  intervalMs?: number;
}) {
  const { ref, step, paused, reducedMotion, select, toggle } = useStepper(stages.length, intervalMs, stages.length - 1);
  return (
    <div ref={ref} className="rounded-3xl border border-border bg-white p-4 text-navy shadow-lg sm:p-5">
      <div className="relative h-28 overflow-hidden rounded-2xl sm:h-32">
        <Image src={src} alt={alt} width={1200} height={900} priority sizes="(max-width: 1024px) 100vw, 50vw" className="h-full w-full object-cover object-[50%_30%]" />
        <span className="absolute bottom-2 left-2 rounded-md bg-white/95 px-2 py-1 text-[11px] font-bold text-navy">{tag}</span>
      </div>
      <div key={step} aria-hidden="true" className="mt-3 min-h-[256px] space-y-2">
        {render(step)}
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Workflow stages">
        {stages.map((s, i) => (
          <button
            key={s}
            type="button"
            aria-current={i === step ? "step" : undefined}
            onClick={() => select(i)}
            className={cn("min-h-[44px] flex-1 cursor-pointer rounded-lg px-2 text-[11px] font-bold transition-colors duration-300", i === step ? "bg-navy text-white" : i < step ? "bg-teal/15 text-navy" : "bg-mint text-slate hover:bg-teal/15")}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] text-slate">{note}</p>
        {!reducedMotion && <PauseButton paused={paused} onToggle={toggle} label="demo" className="text-teal hover:text-navy" />}
      </div>
    </div>
  );
}
