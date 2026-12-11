"use client";

import React from "react";
import { Check, FileText, PhoneCall } from "@phosphor-icons/react";
import type { ServiceIconKey } from "@/lib/wp/types";
import { cn } from "@/lib/cn";
import { useInView } from "./useMotion";
import styles from "./services.module.css";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function FrontDesk() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal text-white">
          <PhoneCall size={17} weight="fill" />
        </span>
        <div className="flex h-9 flex-1 items-center gap-[3px] overflow-hidden">
          {[10, 18, 28, 16, 34, 22, 12, 26, 36, 20, 14, 30, 18, 10, 22, 14].map((h, i) => (
            <span
              key={i}
              style={{ height: h, ...delay((i % 5) * 110) }}
              className={cn(styles.bar, "w-1 rounded-full bg-teal/60")}
            />
          ))}
        </div>
      </div>
      <div className="text-[11px] leading-none font-medium text-slate">
        Example schedule
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
        <span className="rounded-lg bg-white py-1.5 text-slate">9:00</span>
        <span style={delay(450)} className={cn(styles.rise, "inline-flex items-center justify-center gap-1 rounded-lg bg-teal py-1.5 text-white")}>
          <Check size={11} weight="bold" /> 10:30
        </span>
        <span className="rounded-lg bg-white py-1.5 text-slate">1:15</span>
      </div>
    </div>
  );
}

function Intake() {
  return (
    <ul className="flex h-full flex-col justify-between text-[11px] font-semibold text-navy">
      {["Referral logged", "Records requested", "Status sent to intake"].map((row, i) => (
        <li key={row} className="flex items-center gap-2.5 rounded-lg bg-white px-2.5 py-1">
          <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" fill="none">
            <rect x="0.75" y="0.75" width="14.5" height="14.5" rx="4" fill="var(--color-mint)" />
            <path d="M4 8.5l2.7 2.7L12 5.5" pathLength={1} style={delay(250 + i * 350)} className={styles.draw} stroke="var(--color-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {row}
        </li>
      ))}
    </ul>
  );
}

function Insurance() {
  return (
    <div className="flex h-full items-center gap-4">
      <svg viewBox="0 0 80 80" className="h-[76px] w-[76px] shrink-0" fill="none">
        <path d="M40 6l28 10v22c0 17-11 29-28 36C23 67 12 55 12 38V16L40 6z" fill="white" stroke="var(--color-teal)" strokeOpacity="0.25" strokeWidth="2" />
        <path d="M40 6l28 10v22c0 17-11 29-28 36C23 67 12 55 12 38V16L40 6z" pathLength={1} className={styles.draw} stroke="var(--color-teal)" strokeWidth="2.5" />
        <path d="M28 39l9 9 16-18" pathLength={1} style={delay(700)} className={styles.draw} stroke="var(--color-teal)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="flex-1 space-y-2.5">
        {["Eligibility", "Benefits", "Authorization"].map((row, i) => (
          <div key={row} className="grid grid-cols-[5.5rem_1fr] items-center gap-2 text-[11px] font-semibold text-navy">
            {row}
            <span className="h-1.5 overflow-hidden rounded-full bg-white">
              <span style={{ width: `${[100, 100, 60][i]}%`, ...delay(300 + i * 250) }} className={cn(styles.grow, "block h-full rounded-full bg-teal")} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BackOffice() {
  return (
    <div className="flex h-full flex-col justify-between text-[11px] font-semibold text-navy">
      {[
        ["Fax queue", "Sorted"],
        ["Records request", "Sent"],
        ["EHR update", "Done"],
      ].map(([item, state], i) => (
        <div key={item} style={delay(i * 200)} className={styles.rise}>
          <div style={delay(i * 60)} className={cn(styles.nudge, "mr-1.5 flex items-center gap-2 rounded-lg bg-white px-2.5 py-1")}>
            <FileText size={15} weight="duotone" className="text-teal" />
            <span className="flex-1">{item}</span>
            <span className="text-teal">{state}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

const ART: Record<ServiceIconKey, () => React.JSX.Element> = {
  "front-desk": FrontDesk,
  intake: Intake,
  insurance: Insurance,
  "back-office": BackOffice,
};

export function ServiceCardArt({ iconKey }: { iconKey: ServiceIconKey }) {
  const [ref, inView] = useInView<HTMLDivElement>(true);
  const Art = ART[iconKey];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "mt-5 h-[124px] rounded-xl bg-gradient-to-br from-mint to-mint-soft p-3.5",
        inView && styles.play
      )}
    >
      <Art />
    </div>
  );
}
