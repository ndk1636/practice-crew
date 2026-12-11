"use client";

import React, { useRef, useState } from "react";
import { Check, Pause, Play } from "@phosphor-icons/react";
import { useInView, usePrefersReducedMotion } from "@/components/services/useMotion";
import { cn } from "@/lib/cn";
import { HIRING_STAGES } from "./stages";
import { STAGE_ICONS, STAGE_VISUALS } from "./StageVisuals";
import styles from "./hiw.module.css";

const COUNT = HIRING_STAGES.length;

export function HiringJourney() {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [reading, setReading] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>();
  const reducedMotion = usePrefersReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const shown = preview ?? selected;
  const autoplay = inView && !reducedMotion;
  const held = paused || reading || preview !== null;

  /** A deliberate choice stops the rotation so the visitor can read. */
  const choose = (i: number) => {
    setSelected(i);
    setPreview(null);
    setPaused(true);
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const next = {
      ArrowRight: (i + 1) % COUNT,
      ArrowDown: (i + 1) % COUNT,
      ArrowLeft: (i + COUNT - 1) % COUNT,
      ArrowUp: (i + COUNT - 1) % COUNT,
      Home: 0,
      End: COUNT - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  };

  return (
    <div ref={ref} className="mt-10">
      <div role="tablist" aria-label="Hiring stages" className="grid gap-2 md:grid-cols-3 md:gap-4">
        {HIRING_STAGES.map((stage, i) => {
          const Icon = STAGE_ICONS[i];
          const active = i === shown;
          const done = i < shown;
          return (
            <button
              key={stage.number}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`stage-tab-${i}`}
              aria-selected={i === selected}
              aria-controls={`stage-panel-${i}`}
              tabIndex={i === selected ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setPreview(i)}
              onPointerLeave={() => setPreview(null)}
              className="group cursor-pointer rounded-xl text-left"
            >
              <span aria-hidden="true" className="block h-1.5 overflow-hidden rounded-full bg-border">
                {(done || active) && (
                  <span
                    key={active ? "active" : "done"}
                    onAnimationEnd={() => {
                      if (!reducedMotion) setSelected((s) => (s + 1) % COUNT);
                    }}
                    className={cn(
                      "block h-full bg-teal",
                      active && autoplay && preview === null && !paused && styles.dwell,
                      active && held && styles.held
                    )}
                  />
                )}
              </span>
              <span
                className={cn(
                  "mt-2 flex min-h-[64px] items-center gap-3 rounded-xl border p-3 transition-colors duration-200",
                  active
                    ? "border-teal bg-mint"
                    : "border-transparent group-hover:bg-mint-soft"
                )}
              >
                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                    active
                      ? "bg-teal text-white"
                      : done
                        ? "bg-navy text-white"
                        : "border border-border bg-white text-slate"
                  )}
                >
                  {done ? (
                    <Check size={18} weight="bold" aria-hidden="true" />
                  ) : (
                    <Icon size={21} weight="duotone" aria-hidden="true" />
                  )}
                </span>
                <span>
                  <span className="block text-xs font-semibold text-teal-hover">
                    Stage {stage.number}
                  </span>
                  <span className="block font-display text-base leading-tight font-bold text-navy">
                    {stage.title}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {!reducedMotion && (
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-navy hover:text-teal"
          >
            {paused ? (
              <Play size={12} weight="fill" aria-hidden="true" />
            ) : (
              <Pause size={12} weight="fill" aria-hidden="true" />
            )}
            {paused ? "Play journey" : "Pause journey"}
          </button>
        </div>
      )}

      {/* All panels share one grid cell, so height never changes between stages */}
      <div
        onPointerEnter={(e) => e.pointerType === "mouse" && setReading(true)}
        onPointerLeave={() => setReading(false)}
        onFocus={() => setReading(true)}
        onBlur={() => setReading(false)}
        className="mt-3 grid overflow-hidden rounded-3xl border border-border bg-white shadow-[0_28px_56px_-40px_rgba(16,41,67,0.45)]"
      >
        {HIRING_STAGES.map((stage, i) => {
          const active = i === shown;
          const Visual = STAGE_VISUALS[i];
          return (
            <div
              key={stage.number}
              role="tabpanel"
              id={`stage-panel-${i}`}
              aria-labelledby={`stage-tab-${i}`}
              tabIndex={active ? 0 : -1}
              className={cn(
                "col-start-1 row-start-1 grid transition-opacity duration-300 lg:grid-cols-12",
                active ? "opacity-100" : "invisible opacity-0"
              )}
            >
              <div className="p-6 sm:p-9 lg:col-span-7">
                <h3 className="font-display text-2xl font-bold text-navy">
                  {stage.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">
                  {stage.summary}
                </p>
                <h4 className="mt-6 text-sm font-bold text-navy">
                  What Happens in This Stage
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-navy">
                  {stage.whatHappens.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-l-2 border-teal pl-4 text-sm leading-relaxed text-navy">
                  <span className="font-bold">Your team&apos;s role: </span>
                  {stage.practiceRole}
                </p>
              </div>

              <div
                aria-hidden="true"
                className={cn(
                  "flex flex-col justify-center bg-mint px-4 py-8 sm:px-8 lg:col-span-5",
                  active && styles.play
                )}
              >
                <div className="mx-auto w-full max-w-sm space-y-3">
                  <Visual />
                  <p className="text-center text-[11px] font-medium text-slate">
                    Illustrative example
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
