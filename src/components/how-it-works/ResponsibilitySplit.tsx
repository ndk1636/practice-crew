import React from "react";
import { ArrowRight, Headset, LockKey } from "@phosphor-icons/react/dist/ssr";
import { BOUNDARIES_CONTENT } from "@/lib/home-content";

const SIDES = [
  { content: BOUNDARIES_CONTENT.delegated, icon: Headset, tone: "border-white/15 bg-white/5" },
  { content: BOUNDARIES_CONTENT.clinical, icon: LockKey, tone: "border-[#7CE0DB]/60 bg-teal/20" },
];

export function ResponsibilitySplit() {
  return (
    <div className="mt-10 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
      {SIDES.map(({ content, icon: Icon, tone }, i) => (
        <React.Fragment key={content.title}>
          {i === 1 && (
            <div aria-hidden="true" className="flex items-center justify-center gap-2 text-xs font-semibold text-[#7CE0DB] md:w-24 md:flex-col md:text-center">
              <ArrowRight size={22} weight="bold" className="rotate-90 md:rotate-0" />
              Escalation path
            </div>
          )}
          <div className={`rounded-2xl border p-6 sm:p-7 ${tone}`}>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#7CE0DB]">
                <Icon size={22} weight="duotone" aria-hidden="true" />
              </span>
              <p className="font-display text-lg leading-snug font-bold text-white">
                {content.title}
              </p>
            </div>
            <ul className="mt-4 divide-y divide-white/10 text-sm leading-relaxed text-white/85">
              {content.items.map((item) => (
                <li key={item} className="py-2.5">{item}</li>
              ))}
            </ul>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
