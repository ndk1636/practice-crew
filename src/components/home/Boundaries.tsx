import React from "react";
import Image from "next/image";
import { Check, ShieldCheck } from "@phosphor-icons/react/dist/ssr";

const WHY_POINTS = [
  "Focused on US medical practices, home health & home care",
  "Follows your documented workflows and operating rules",
  "Clear escalation paths for urgent or clinical questions",
  "Consistent day-to-day administrative follow-through",
] as const;

export function Boundaries() {
  return (
    <section
      aria-labelledby="boundaries-heading"
      className="overflow-hidden border-b border-border/70 bg-mint-soft/45 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Headline + Clinical Control Callout */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
              Why PracticeCrew
            </p>
            <h2
              id="boundaries-heading"
              className="mt-2 font-display text-[1.9rem] leading-[1.14] font-extrabold tracking-[-0.025em] text-navy sm:text-[2.15rem]"
            >
              More than support. A dependable member of your team.
            </h2>
            <p className="mt-3.5 text-[0.9375rem] leading-relaxed text-slate">
              Get consistent administrative help that keeps your practice
              organized and responsive.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-teal/25 bg-white px-3.5 py-2 text-xs font-bold text-navy shadow-2xs">
              <ShieldCheck size={17} weight="duotone" className="text-teal" aria-hidden="true" />
              <span>You keep full clinical control</span>
            </div>
          </div>

          {/* Center Hairline-Divided Value Points */}
          <div className="lg:col-span-4">
            <ul className="divide-y divide-border border-y border-border text-[0.925rem] font-medium text-navy">
              {WHY_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 py-3.5">
                  <Check
                    size={16}
                    weight="bold"
                    className="mt-0.5 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Team Photo */}
          <div className="lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl bg-mint aspect-[16/10] shadow-xs lg:aspect-[4/3]">
              <Image
                src="/photos/why-practicecrew-team.jpg"
                alt="Healthcare virtual assistant wearing a headset working at a bright modern office desk"
                width={1200}
                height={900}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
