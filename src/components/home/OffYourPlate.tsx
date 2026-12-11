import React from "react";
import {
  CalendarCheck,
  FileArrowUp,
  PhoneCall,
  Printer,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";

const TASKS = [
  {
    icon: PhoneCall,
    label: "Patient Calls",
    detail: "Answered & routed",
  },
  {
    icon: FileArrowUp,
    label: "Referrals",
    detail: "Logged & audited",
  },
  {
    icon: ShieldCheck,
    label: "Eligibility",
    detail: "Verified pre-visit",
  },
  {
    icon: Printer,
    label: "Fax Queues",
    detail: "Labeled & filed",
  },
  {
    icon: CalendarCheck,
    label: "Scheduling",
    detail: "Visits & shifts",
  },
] as const;

export function OffYourPlate() {
  return (
    <section
      aria-labelledby="off-plate-heading"
      className="border-b border-border bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-teal uppercase">
            Daily Queue Relief
          </p>
          <h2
            id="off-plate-heading"
            className="mt-1.5 font-display text-xl font-bold text-navy sm:text-2xl"
          >
            What your VA can take off your plate
          </h2>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {TASKS.map(({ icon: Icon, label, detail }) => (
            <li
              key={label}
              className="flex flex-col items-center rounded-xl border border-border bg-mint-soft/55 px-4 py-5 text-center transition-colors hover:border-teal/35 hover:bg-mint/60"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-teal shadow-2xs ring-1 ring-border">
                <Icon size={22} weight="duotone" aria-hidden="true" />
              </span>
              <span className="mt-3 font-display text-sm font-bold text-navy">
                {label}
              </span>
              <span className="mt-0.5 text-xs text-slate">{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
