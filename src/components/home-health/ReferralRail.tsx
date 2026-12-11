"use client";

import React from "react";
import { useInView } from "@/components/services/useMotion";
import { cn } from "@/lib/cn";
import styles from "./hh.module.css";

const MILESTONES = [
  "Referral intake",
  "Document follow-up",
  "Administrative tracking",
  "Clinical review handoff",
];

/** One referral's route through the page: three VA stages, then the agency. */
export function ReferralRail() {
  const [ref, inView] = useInView<HTMLDivElement>(true);

  return (
    <div ref={ref} className={cn("relative mt-10", inView && styles.play)}>
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-0.5 bg-border md:top-[7px] md:right-[12.5%] md:bottom-auto md:left-[12.5%] md:h-0.5 md:w-auto">
        <span className={cn(styles.rail, "hidden h-full w-full bg-teal md:block")} />
      </span>
      <ol className="relative grid gap-3 md:grid-cols-4">
        {MILESTONES.map((m, i) => (
          <li key={m} className="flex items-center gap-3 md:flex-col md:gap-2 md:text-center">
            <span aria-hidden="true" className={cn("h-4 w-4 shrink-0 rounded-full border-[3px] bg-white", i === 3 ? "border-navy" : "border-teal")} />
            <span className="text-xs font-bold text-navy">
              {m}
              {i === 3 && <span className="font-medium text-slate"> (your agency)</span>}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
