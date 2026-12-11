import React from "react";
import {
  ArrowRight,
  Headset,
  Hospital,
  House,
  CalendarCheck,
  Stethoscope,
} from "@phosphor-icons/react/dist/ssr";
import motion from "@/components/services/services.module.css";
import { cn } from "@/lib/cn";
import { PlayOnView } from "./PlayOnView";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

function Specialization() {
  return (
    <div className="grid h-full grid-cols-3 gap-2">
      {[
        { label: "Medical offices", icon: Hospital },
        { label: "Home health intake", icon: House },
        { label: "Home care scheduling", icon: CalendarCheck },
      ].map(({ label, icon: Icon }, i) => (
        <div key={label} style={delay(i * 220)} className={cn(motion.rise, "flex")}>
          <div style={delay(i * 80)} className="flex w-full flex-col items-center justify-center gap-1.5 rounded-xl bg-white px-1.5 text-center text-[11px] leading-tight font-semibold text-navy transition-transform duration-300 group-hover:-translate-y-1">
            <Icon size={24} weight="duotone" className="text-teal" />
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

function Workflows() {
  return (
    <ul className="flex h-full flex-col justify-between gap-1.5">
      {["Written scripts", "Checklists", "Scheduling rules", "Access permissions"].map((item, i) => (
        <li key={item} className="flex items-center gap-2.5 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy">
          <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" fill="none">
            <rect width="16" height="16" rx="4" fill="var(--color-mint)" />
            <path d="M4 8.5l2.7 2.7L12 5.5" pathLength={1} style={delay(200 + i * 350)} className={motion.draw} stroke="var(--color-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Teammate() {
  return (
    <div className="flex h-full items-center gap-3">
      <span style={delay(0)} className={cn(motion.rise, "flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-teal text-white")}>
        <Headset size={30} weight="duotone" />
      </span>
      <span className="h-0.5 w-6 shrink-0 bg-teal/25">
        <span style={delay(300)} className={cn(motion.grow, "block h-full w-full bg-teal")} />
      </span>
      <ul className="flex-1 space-y-2">
        {["Daily cadence", "Referring partners", "Communication standards"].map((item, i) => (
          <li key={item} style={delay(450 + i * 250)} className={motion.rise}>
            <span style={delay(i * 60)} className={cn(motion.nudge, "mr-1.5 block rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy")}>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Escalation() {
  return (
    <div className="flex h-full items-center gap-2 text-[11px] font-semibold">
      <div style={delay(0)} className={cn(motion.rise, "flex flex-1 flex-col items-center gap-1.5 rounded-xl bg-white px-2 py-4 text-center text-navy")}>
        <Headset size={24} weight="duotone" className="text-teal" />
        Admin tasks
      </div>
      <span style={delay(500)} className={cn(motion.rise, "flex flex-col items-center text-teal-hover")}>
        <ArrowRight size={22} weight="bold" />
        Escalate
      </span>
      <div style={delay(800)} className={cn(motion.rise, "flex flex-1 flex-col items-center gap-1.5 rounded-xl bg-navy px-2 py-4 text-center text-white")}>
        <Stethoscope size={24} weight="duotone" className="text-[#7CE0DB]" />
        Clinical decisions
      </div>
    </div>
  );
}

const PRINCIPLES = [
  {
    title: "Healthcare Specialization",
    text: "Focused strictly on US medical offices, home health intake teams, and home care scheduling operations—not general administrative staffing.",
    art: Specialization,
    span: "lg:col-span-7",
  },
  {
    title: "Practice-Controlled Workflows",
    text: "Your VA follows your written scripts, checklists, scheduling rules, and approved access permissions.",
    art: Workflows,
    span: "lg:col-span-5",
  },
  {
    title: "Dedicated Teammate Model",
    text: "Assigned to your practice or agency so they learn your daily cadence, referring partners, and communication standards.",
    art: Teammate,
    span: "lg:col-span-5",
  },
  {
    title: "Explicit Escalation Rules",
    text: "Clinical triage, admission decisions, medical advice, and care policies always remain with your practice or agency.",
    art: Escalation,
    span: "lg:col-span-7",
  },
];

export function Principles() {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
      {PRINCIPLES.map(({ title, text, art: Art, span }) => (
        <article
          key={title}
          className={cn(
            span,
            "group flex flex-col rounded-3xl border border-border bg-white p-6 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-[0_22px_44px_-24px_rgba(16,41,67,0.3)] motion-reduce:hover:translate-y-0 sm:p-7"
          )}
        >
          <div aria-hidden="true">
            <PlayOnView className="h-[164px] rounded-2xl bg-gradient-to-br from-mint to-mint-soft p-4">
              <Art />
            </PlayOnView>
          </div>
          <h3 className="mt-5 font-display text-xl font-bold text-navy">{title}</h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate">{text}</p>
        </article>
      ))}
    </div>
  );
}
