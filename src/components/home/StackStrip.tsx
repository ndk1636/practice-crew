import React from "react";
import { STACK_CHIPS } from "@/lib/home-content";

export function StackStrip() {
  return (
    <section
      aria-label="Daily operational environments"
      className="border-y border-border bg-white py-5"
    >
      <div className="mx-auto flex max-w-[1240px] min-[1700px]:max-w-[1400px] flex-col gap-3 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <span className="shrink-0 text-[11px] font-semibold tracking-[0.12em] text-slate uppercase">
          Works inside your daily stack
        </span>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.875rem] font-medium text-navy">
          {STACK_CHIPS.map((chip, idx) => (
            <li key={chip} className="inline-flex items-center gap-6">
              <span>{chip}</span>
              {idx < STACK_CHIPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-1 w-1 rounded-full bg-teal/60 sm:inline-block"
                />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
