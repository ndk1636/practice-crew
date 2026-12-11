"use client";

import React, { useState } from "react";
import { CalendarCheck, Check, PhoneCall } from "@phosphor-icons/react";
import { useInView } from "@/components/services/useMotion";
import { cn } from "@/lib/cn";
import styles from "@/components/home-health/hh.module.css";

function Card({ icon: Icon, title, items, tint, children }: { icon: typeof Check; title: string; items: string[]; tint: boolean; children: React.ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>(true);
  const [n, setN] = useState(0);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setN((v) => v + 1)}
      className={cn("p-7 sm:p-9", tint ? "border-b border-border bg-mint md:border-r md:border-b-0" : "bg-white")}
    >
      <span className={cn("inline-flex h-10 w-10 items-center justify-center rounded-xl text-teal", tint ? "bg-white shadow-2xs" : "bg-mint")}>
        <Icon size={22} weight="duotone" aria-hidden="true" />
      </span>
      <h3 className="mt-4 font-display text-xl font-bold text-navy">{title}</h3>
      <div key={n} aria-hidden="true" className={cn("mt-5 rounded-2xl border border-border bg-white p-3", inView && styles.play)}>
        {children}
      </div>
      <ul className="mt-5 space-y-2.5 text-sm text-navy">
        {items.map((t) => (
          <li key={t} className="flex items-start gap-2.5">
            <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const slot = "flex h-9 items-center rounded-lg px-2.5 text-[11px] font-semibold";

export function CoverageCards() {
  return (
    <div className="mt-9 grid overflow-hidden rounded-2xl border border-border md:grid-cols-2">
      <Card
        tint
        icon={CalendarCheck}
        title="Caregiver Scheduling & Call-Off Coordination"
        items={[
          "Maintain daily caregiver schedules and confirm upcoming shifts",
          "Coordinate call-offs and open shifts using your approved coverage roster",
        ]}
      >
        <div className="space-y-1.5">
          <div className={cn(slot, "bg-mint-soft text-navy")}>8:00 Client visit A · Confirmed</div>
          <div className="grid">
            <div className={cn(slot, "before col-start-1 row-start-1 border border-dashed border-amber-500 bg-amber-50 text-amber-800")} style={{ "--d": "700ms" } as React.CSSProperties}>10:30 Open shift · checking roster</div>
            <div className={cn(slot, "after col-start-1 row-start-1 bg-teal text-white")} style={{ "--d": "700ms" } as React.CSSProperties}>10:30 Covered · under your rules</div>
          </div>
          <div className={cn(slot, "bg-mint-soft text-navy")}>1:00 Client visit C · Confirmed</div>
        </div>
      </Card>
      <Card
        tint={false}
        icon={PhoneCall}
        title="Client Inquiries & Family Follow-Ups"
        items={[
          "Answer new family inquiries promptly and capture intake details",
          "Confirm approved schedule changes with families and escalate exceptions",
        ]}
      >
        <div className="space-y-1.5 text-[11px] font-semibold">
          <div className={cn(styles.enter, "max-w-[80%] rounded-xl rounded-bl-sm bg-mint px-2.5 py-2 text-navy")}>Family asks about Thursday&apos;s visit</div>
          <div className={cn(styles.enter, "ml-auto max-w-[80%] rounded-xl rounded-br-sm bg-navy px-2.5 py-2 text-white")} style={{ "--d": "500ms" } as React.CSSProperties}>Approved change confirmed</div>
          <div className={cn(styles.enter, "max-w-[80%] rounded-xl border border-dashed border-amber-500 bg-amber-50 px-2.5 py-2 text-amber-800")} style={{ "--d": "1000ms" } as React.CSSProperties}>Exception escalated to your scheduler</div>
        </div>
      </Card>
    </div>
  );
}
