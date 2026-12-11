import React from "react";
import Image from "next/image";
import {
  ClipboardText,
  Headset,
  Stethoscope,
} from "@phosphor-icons/react/dist/ssr";
import styles from "./about.module.css";

const TEAM = [
  { role: "Your clinical staff", focus: "Patient care", icon: Stethoscope },
  { role: "Your office lead", focus: "Rules and priorities", icon: ClipboardText },
];

export function AboutHeroVisual() {
  return (
    <div className="relative pb-6 sm:pb-10">
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl rounded-br-[5rem] rounded-bl-3xl bg-mint sm:ml-12">
        <Image
          src="/photos/intake-referral-coordinator.jpg"
          alt="Healthcare administrative assistant organizing patient referral folders beside a laptop in a clinic office"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 48vw"
          className={`${styles.settle} object-cover object-[72%_center]`}
        />
      </div>

      <div className="relative z-10 -mt-10 w-[min(100%,20rem)] lg:w-60 xl:w-72 rounded-2xl border border-border bg-white p-4 shadow-[0_24px_48px_-24px_rgba(16,41,67,0.45)] sm:absolute sm:bottom-0 sm:left-0 sm:mt-0">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-display text-sm font-bold text-navy">Your team</span>
          <span className="text-[11px] font-medium text-slate">Illustrative example</span>
        </div>
        <ul className="mt-3 space-y-2">
          {TEAM.map(({ role, focus, icon: Icon }) => (
            <li key={role} className="flex items-center gap-3 rounded-xl bg-mint-soft px-3 py-2">
              <Icon size={20} weight="duotone" aria-hidden="true" className="shrink-0 text-navy" />
              <span className="leading-tight">
                <span className="block text-xs font-bold text-navy">{role}</span>
                <span className="block text-[11px] text-slate">{focus}</span>
              </span>
            </li>
          ))}
          <li className={`${styles.join} flex items-center gap-3 rounded-xl bg-teal px-3 py-2.5 text-white`}>
            <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
              <span aria-hidden="true" className={`${styles.ring} absolute inset-0 rounded-full bg-white/60`} />
              <Headset size={20} weight="duotone" aria-hidden="true" className="relative" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-bold">Your dedicated VA</span>
              <span className="block text-[11px] text-white/90">Administrative queue</span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
