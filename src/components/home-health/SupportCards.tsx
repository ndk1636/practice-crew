"use client";

import React, { useState } from "react";
import { Check, ClockCountdown, FileText, PaperPlaneTilt, Warning } from "@phosphor-icons/react";
import { useInView } from "@/components/services/useMotion";
import { cn } from "@/lib/cn";
import styles from "./hh.module.css";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
const badge = "col-start-1 row-start-1 inline-flex items-center justify-center gap-1 rounded-md px-2 py-1 text-[11px] font-bold";

/** Shows `from`, then hands over to `to` without moving anything. */
function Swap({ from, to, at }: { from: React.ReactNode; to: React.ReactNode; at: number }) {
  return (
    <span className="grid">
      <span style={delay(at)} className={cn(styles.before, badge, "bg-amber-100 text-amber-900")}>{from}</span>
      <span style={delay(at)} className={cn(styles.after, badge, "bg-mint text-teal-hover")}>{to}</span>
    </span>
  );
}

function LoggingArt() {
  return (
    <>
      <div className={cn(styles.slide, "flex items-center gap-2.5 rounded-lg bg-white p-2.5 shadow-sm")}>
        <FileText size={22} weight="duotone" className="text-teal" />
        <span className="flex-1 text-xs font-bold text-navy">Incoming referral</span>
        <Swap at={1700} from="Received" to="Logged" />
      </div>
      {["Facesheet checked", "Clinical packet checked"].map((item, i) => (
        <div key={item} style={delay(600 + i * 400)} className={cn(styles.enter, "flex items-center gap-2 px-1 text-[11px] font-semibold text-navy")}>
          <span className="flex h-4 w-4 items-center justify-center rounded bg-teal text-white">
            <Check size={10} weight="bold" />
          </span>
          {item}
        </div>
      ))}
    </>
  );
}

function RecordsArt() {
  return (
    <>
      <div className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-2 text-[11px] font-semibold text-navy">
        <Check size={14} weight="bold" className="text-teal" />
        <span className="flex-1">Facesheet</span>
        <span className="text-slate">On file</span>
      </div>
      <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-amber-500 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-navy">
        <Warning size={14} weight="bold" className="text-amber-700" />
        <span className="flex-1">Physician order</span>
        <Swap at={1200} from="Missing" to="Requested" />
      </div>
      <div style={delay(1500)} className={cn(styles.enter, "flex items-center gap-2 px-1 text-[11px] font-semibold text-teal-hover")}>
        <PaperPlaneTilt size={14} weight="fill" />
        Request sent to referring office
      </div>
    </>
  );
}

function EmrArt() {
  return (
    <>
      <div className="rounded-lg bg-white p-2.5 shadow-sm">
        <div className="flex items-center justify-between text-xs font-bold text-navy">
          Intake record
          <Swap at={1700} from="Stalled" to="Updated" />
        </div>
        <div className="mt-2 space-y-1.5">
          {[100, 72].map((w, i) => (
            <span key={w} style={{ width: `${w}%`, ...delay(500 + i * 300) }} className={cn(styles.enter, "block h-1.5 rounded-full bg-teal/30")} />
          ))}
        </div>
      </div>
      <div style={delay(900)} className={cn(styles.enter, "flex items-center gap-2 px-1 text-[11px] font-semibold text-navy")}>
        <ClockCountdown size={15} weight="bold" className="text-amber-700" />
        Stalled case flagged to your team
      </div>
    </>
  );
}

const ART = [LoggingArt, RecordsArt, EmrArt];

export function SupportCard({ index, title, detail }: { index: number; title: string; detail: string }) {
  const [ref, inView] = useInView<HTMLElement>(true);
  const [replay, setReplay] = useState(0);
  const Art = ART[index];

  return (
    <article
      ref={ref}
      onPointerEnter={(e) => e.pointerType === "mouse" && setReplay((n) => n + 1)}
      className="flex flex-col rounded-2xl border border-border bg-white p-5 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-[0_22px_44px_-24px_rgba(16,41,67,0.3)] motion-reduce:hover:translate-y-0 sm:p-6"
    >
      <div
        key={replay}
        aria-hidden="true"
        className={cn("flex h-[136px] flex-col justify-center gap-2 overflow-hidden rounded-xl bg-mint-soft px-3", inView && styles.play)}
      >
        <Art />
      </div>
      <h3 className="mt-5 font-display text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate">{detail}</p>
    </article>
  );
}
