import React from "react";
import Image from "next/image";
import { CalendarBlank } from "@phosphor-icons/react/dist/ssr";
import { HIRING_STAGES } from "./stages";
import styles from "./hiw.module.css";

export function HeroScene() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_28px_56px_-30px_rgba(16,41,67,0.4)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src="/photos/why-practicecrew-team.jpg"
          alt="Healthcare virtual assistant wearing a headset working at a bright modern office desk"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className={`${styles.settle} object-cover object-[78%_center]`}
        />
        <div
          aria-hidden="true"
          className={`${styles.notice} absolute top-3 left-3 flex items-center gap-2.5 rounded-xl bg-white/95 py-2 pr-4 pl-2 shadow-lg sm:top-5 sm:left-5`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal text-white">
            <CalendarBlank size={18} weight="duotone" />
          </span>
          <span className="leading-tight">
            <span className="block text-xs font-bold text-navy">Discovery call</span>
            <span className="block text-[11px] font-medium text-teal-hover">15 minutes</span>
          </span>
        </div>
      </div>

      <ol aria-label="Hiring stages" className="grid grid-cols-3 gap-2 px-3 py-3 sm:px-5 sm:py-4">
        {HIRING_STAGES.map((stage, i) => (
          <li key={stage.number}>
            <span aria-hidden="true" className="block h-1 overflow-hidden rounded-full bg-mint">
              <span
                style={{ "--d": `${500 + i * 800}ms` } as React.CSSProperties}
                className={`${styles.track} block h-full bg-teal`}
              />
            </span>
            <a
              href="#hiring-journey"
              className="mt-1 flex min-h-[44px] items-start pt-1 text-[11px] leading-tight font-bold text-navy hover:text-teal sm:text-xs"
            >
              {stage.title}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
