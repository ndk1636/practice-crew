import React from "react";
import { Headset, Stethoscope } from "@phosphor-icons/react/dist/ssr";
import motion from "@/components/services/services.module.css";
import { BOUNDARIES_CONTENT } from "@/lib/home-content";
import { cn } from "@/lib/cn";
import { PlayOnView } from "./PlayOnView";
import styles from "./about.module.css";

function Side({
  content,
  icon: Icon,
  tone,
  from,
}: {
  content: { title: string; items: readonly string[] };
  icon: typeof Headset;
  tone: string;
  from: number;
}) {
  return (
    <div className={cn("rounded-3xl border p-6 sm:p-8", tone)}>
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#7CE0DB]">
        <Icon size={26} weight="duotone" aria-hidden="true" />
      </span>
      <h3 className="mt-4 font-display text-xl font-bold text-white">{content.title}</h3>
      <ul className="mt-4 space-y-2">
        {content.items.map((item, i) => (
          <li key={item} style={{ "--d": `${from + i * 130}ms` } as React.CSSProperties} className={motion.rise}>
            <span className="block rounded-xl bg-white/5 px-3.5 py-2.5 text-sm leading-relaxed text-white/90 transition-colors hover:bg-white/10">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BoundarySection() {
  const { heading, delegated, clinical } = BOUNDARIES_CONTENT;

  return (
    <section aria-labelledby="about-boundary-heading" className="bg-navy py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <h2
          id="about-boundary-heading"
          className="mx-auto max-w-2xl text-center font-display text-[1.75rem] leading-[1.18] font-extrabold text-balance text-white sm:text-[2.25rem]"
        >
          {heading}
        </h2>

        <PlayOnView className="mt-10 grid items-stretch gap-3 md:grid-cols-[1fr_7rem_1fr]">
          <Side content={delegated} icon={Headset} tone="border-white/15 bg-white/5" from={0} />

          {/* Boundary: a clinical question crossing to the practice */}
          <div aria-hidden="true" className="relative flex min-h-20 flex-col items-center justify-center text-center">
            <span className="absolute inset-y-0 left-1/2 hidden border-l-2 border-dashed border-[#7CE0DB]/50 md:block" />
            <span className="relative w-full">
              <span className="block h-0.5 bg-[#7CE0DB]/30" />
              <span className={`${styles.cross} absolute top-1/2 left-full h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7CE0DB] shadow-[0_0_0_5px_rgba(124,224,219,0.2)]`} />
            </span>
            <span className="relative mt-3 rounded-lg bg-navy px-2 py-1 text-xs leading-tight font-semibold text-[#7CE0DB]">
              Clinical questions escalate
            </span>
          </div>

          <Side content={clinical} icon={Stethoscope} tone="border-[#7CE0DB]/60 bg-teal/20" from={650} />
        </PlayOnView>
      </div>
    </section>
  );
}
