"use client";

import React from "react";
import { Check } from "@phosphor-icons/react";
import { useInView } from "@/components/services/useMotion";
import { PROBLEM_CONTENT } from "@/lib/home-content";
import { cn } from "@/lib/cn";
import styles from "./problem-solution.module.css";

/** Where each task sits before it is organised. */
const SCATTER = [
  { x: "-6%", y: "26px", r: "-7deg" },
  { x: "11%", y: "-14px", r: "5deg" },
  { x: "-10%", y: "34px", r: "4deg" },
  { x: "9%", y: "-30px", r: "-6deg" },
  { x: "-4%", y: "18px", r: "7deg" },
  { x: "7%", y: "-24px", r: "-4deg" },
];

export function WorkloadVisual() {
  const [ref, inView] = useInView<HTMLDivElement>(true);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "overflow-hidden rounded-3xl border border-teal/15 bg-mint px-6 py-9 sm:px-12 sm:py-12",
        inView && styles.play
      )}
    >
      <ul className="mx-auto max-w-sm space-y-3">
        {PROBLEM_CONTENT.workload.map((task, i) => (
          <li
            key={task}
            style={
              {
                "--x": SCATTER[i].x,
                "--y": SCATTER[i].y,
                "--r": SCATTER[i].r,
                "--d": `${i * 90}ms`,
              } as React.CSSProperties
            }
            className={cn(
              styles.slip,
              "flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-white bg-white px-4 text-sm font-semibold text-navy shadow-[0_10px_24px_-16px_rgba(16,41,67,0.4)]"
            )}
          >
            {task}
            <span
              className={cn(
                styles.check,
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal text-white"
              )}
            >
              <Check size={13} weight="bold" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
