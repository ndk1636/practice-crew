"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  CalendarCheck,
  ClipboardText,
  FileText,
  Pause,
  PhoneCall,
  Play,
  ShieldCheck,
} from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { useInView, usePrefersReducedMotion } from "./useMotion";
import styles from "./services.module.css";

const QUEUES = [
  { label: "Patient calls", status: "Answered and routed", icon: PhoneCall },
  { label: "Appointments", status: "Booked and confirmed", icon: CalendarCheck },
  { label: "Referrals", status: "Logged and checked", icon: ClipboardText },
  { label: "Insurance verification", status: "Findings recorded", icon: ShieldCheck },
  { label: "Back-office tasks", status: "Tracker updated", icon: FileText },
] as const;

export function ServicesHeroVisual() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>();
  const reducedMotion = usePrefersReducedMotion();
  const running = inView && !paused && !engaged && !reducedMotion;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(
      () => setActive((i) => (i + 1) % QUEUES.length),
      2800
    );
    return () => window.clearInterval(timer);
  }, [running]);

  return (
    <div ref={ref} className={cn(!running && !engaged && styles.paused)}>
      <div className="flex flex-col-reverse gap-4 sm:grid sm:grid-cols-[minmax(0,46fr)_minmax(0,10fr)_minmax(0,44fr)] sm:gap-0">
        <ul
          aria-label="Daily work a PracticeCrew VA supports (illustrative)"
          className="grid grid-cols-2 gap-2 sm:grid-cols-1 sm:grid-rows-5 sm:gap-0"
          onPointerEnter={() => setEngaged(true)}
          onPointerLeave={() => setEngaged(false)}
          onFocus={() => setEngaged(true)}
          onBlur={() => setEngaged(false)}
        >
          {QUEUES.map((queue, i) => {
            const Icon = queue.icon;
            const isActive = i === active;
            return (
              <li key={queue.label} className="flex items-center last:col-span-2 sm:py-1.5 sm:last:col-span-1">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(i)}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={cn(
                    "flex h-full min-h-[56px] w-full cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 text-left transition-[background-color,border-color,box-shadow] duration-300",
                    isActive
                      ? "border-teal bg-white shadow-[0_14px_30px_-18px_rgba(16,41,67,0.35)]"
                      : "border-border bg-white/70 hover:border-teal/40"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-300",
                      isActive ? "bg-teal text-white" : "bg-mint text-teal"
                    )}
                  >
                    <Icon size={18} weight="duotone" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.8125rem] leading-tight font-bold text-navy">
                      {queue.label}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 block text-[11px] leading-tight font-medium",
                        isActive ? "text-teal" : "text-slate"
                      )}
                    >
                      {queue.status}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Connectors: row centres sit at 10/30/50/70/90% and converge on the photo */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 500"
          preserveAspectRatio="none"
          fill="none"
          className="hidden h-full w-full sm:block"
        >
          {QUEUES.map((queue, i) => (
            <path
              key={queue.label}
              d={`M0 ${50 + i * 100} C 55 ${50 + i * 100}, 45 250, 100 250`}
              vectorEffect="non-scaling-stroke"
              stroke="var(--color-teal)"
              strokeOpacity={0.2}
              strokeWidth={1.5}
            />
          ))}
          <path
            key={active}
            className={styles.flow}
            d={`M0 ${50 + active * 100} C 55 ${50 + active * 100}, 45 250, 100 250`}
            vectorEffect="non-scaling-stroke"
            stroke="var(--color-teal)"
            strokeWidth={2.5}
          />
        </svg>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mint shadow-[0_28px_56px_-28px_rgba(16,41,67,0.35)] sm:aspect-auto sm:min-h-[400px] sm:rounded-t-[999px]">
          <Image
            src="/photos/front-desk-receptionist.jpg"
            alt="Virtual medical receptionist wearing a headset and taking notes at a front desk"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 44vw, 25vw"
            className="object-cover object-[52%_center]"
          />
        </div>
      </div>

      <div className="mt-3 flex min-h-[36px] items-center justify-between gap-3 text-[11px] font-medium text-slate">
        <span>Illustrative workflow</span>
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-2 font-semibold text-navy hover:text-teal"
          >
            {paused ? (
              <Play size={12} weight="fill" aria-hidden="true" />
            ) : (
              <Pause size={12} weight="fill" aria-hidden="true" />
            )}
            {paused ? "Play animation" : "Pause animation"}
          </button>
        )}
      </div>
    </div>
  );
}
