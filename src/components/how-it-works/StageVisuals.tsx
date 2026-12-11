import React from "react";
import {
  CalendarBlank,
  Check,
  Headset,
  Key,
  ListChecks,
  RocketLaunch,
  User,
  UsersThree,
} from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import styles from "./hiw.module.css";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const card = "rounded-xl bg-white shadow-[0_12px_28px_-18px_rgba(16,41,67,0.45)]";

function Tick({ at }: { at: number }) {
  return (
    <span style={delay(at)} className={cn(styles.pop, "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal text-white")}>
      <Check size={11} weight="bold" />
    </span>
  );
}

function DiscoveryCall() {
  return (
    <>
      <div style={delay(0)} className={cn(card, styles.rise, "p-4")}>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal text-white">
            <CalendarBlank size={20} weight="duotone" />
          </span>
          <div className="flex-1">
            <div className="text-sm font-bold text-navy">Discovery call</div>
            <div className="text-xs text-slate">With your team</div>
          </div>
          <span className="rounded-md bg-mint px-2 py-1 text-xs font-bold text-teal-hover">15 min</span>
        </div>
        <div className="mt-3 grid grid-cols-5 gap-1.5 text-center text-[11px] font-semibold">
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
            <span key={day} className={cn("rounded-md py-1.5", day === "Wed" ? "bg-navy text-white" : "bg-mint-soft text-slate")}>
              {day}
            </span>
          ))}
        </div>
      </div>
      <div style={delay(250)} className={cn(card, styles.rise, "space-y-2.5 p-4")}>
        <div className="text-xs font-bold text-navy">On the agenda</div>
        {["Tasks you want to delegate", "Daily workflow rules", "Escalation boundaries"].map((item, i) => (
          <div key={item} className="flex items-center gap-2.5 text-xs font-medium text-navy">
            <Tick at={700 + i * 450} />
            {item}
          </div>
        ))}
      </div>
    </>
  );
}

function CandidateReview() {
  const candidates = [
    { name: "Candidate A", skills: ["Front desk", "Scheduling"], picked: false },
    { name: "Candidate B", skills: ["Intake", "Referrals"], picked: true },
    { name: "Candidate C", skills: ["Insurance", "Back office"], picked: false },
  ];
  return (
    <>
      {candidates.map((c, i) => (
        <div key={c.name} style={delay(i * 180)} className={cn(card, styles.rise, "flex items-center gap-3 border-2 p-3", c.picked ? "border-teal" : "border-transparent")}>
          <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", c.picked ? "bg-teal text-white" : "bg-mint text-teal")}>
            <User size={20} weight="duotone" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-bold text-navy">{c.name}</div>
            <div className="mt-1 flex flex-wrap gap-1">
              {c.skills.map((s) => (
                <span key={s} className="rounded bg-mint-soft px-1.5 py-0.5 text-[11px] font-semibold text-slate">{s}</span>
              ))}
            </div>
          </div>
          {c.picked && <Tick at={1100} />}
        </div>
      ))}
      <div style={delay(1300)} className={cn(styles.rise, "flex items-center justify-center gap-2 rounded-xl bg-navy py-2.5 text-xs font-bold text-white")}>
        <UsersThree size={16} weight="duotone" />
        Selected by your team
      </div>
    </>
  );
}

function Launch() {
  const rows = [
    { icon: Headset, label: "Introduced to your team leads" },
    { icon: Key, label: "Role-based access set up" },
    { icon: ListChecks, label: "Task tracking and escalation paths agreed" },
  ];
  return (
    <>
      {rows.map(({ icon: Icon, label }, i) => (
        <div key={label} style={delay(i * 200)} className={cn(card, styles.rise, "flex items-center gap-3 p-3.5")}>
          <Icon size={20} weight="duotone" className="shrink-0 text-teal" />
          <span className="flex-1 text-xs font-semibold text-navy">{label}</span>
          <Tick at={800 + i * 500} />
        </div>
      ))}
      <div style={delay(2300)} className={cn(styles.pop, "flex items-center justify-center gap-2 rounded-xl bg-teal py-3 text-sm font-bold text-white")}>
        <RocketLaunch size={18} weight="fill" />
        Ready to launch
      </div>
    </>
  );
}

export const STAGE_VISUALS = [DiscoveryCall, CandidateReview, Launch];
export const STAGE_ICONS = [CalendarBlank, UsersThree, RocketLaunch];
