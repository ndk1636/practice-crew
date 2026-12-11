"use client";

import React from "react";
import Link from "next/link";
import {
  ClipboardText,
  FileText,
  PhoneCall,
  ShieldCheck,
} from "@phosphor-icons/react";
import type { ServiceItem } from "@/lib/wp/types";
import { cn } from "@/lib/cn";
import { useInView } from "./useMotion";

const STAGES = [
  { label: "Patient Contact", iconKey: "front-desk", icon: PhoneCall },
  { label: "Intake", iconKey: "intake", icon: ClipboardText },
  { label: "Verification", iconKey: "insurance", icon: ShieldCheck },
  { label: "Back-Office Support", iconKey: "back-office", icon: FileText },
] as const;

const STEP_MS = 450;

export function ServiceFlowStrip({ services }: { services: ServiceItem[] }) {
  const [ref, inView] = useInView<HTMLOListElement>(true);

  return (
    <section
      aria-labelledby="service-flow-heading"
      className="border-y border-border bg-navy py-14 text-white sm:py-16"
    >
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <h2
          id="service-flow-heading"
          className="font-display text-[1.75rem] leading-[1.15] font-extrabold text-white sm:text-[2.1rem]"
        >
          How the four services work together
        </h2>

        <ol ref={ref} className="mt-10 grid lg:grid-cols-4">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const service = services.find((s) => s.iconKey === stage.iconKey);
            const isLast = idx === STAGES.length - 1;

            return (
              <li key={stage.label} className="relative flex gap-4 pb-8 last:pb-0 lg:block lg:pr-6 lg:pb-0">
                {/* Connector: vertical when stacked, horizontal on desktop */}
                {!isLast && (
                  <span aria-hidden="true" className="absolute top-12 bottom-0 left-6 w-0.5 -translate-x-1/2 bg-white/15 lg:top-6 lg:right-0 lg:bottom-auto lg:left-12 lg:h-0.5 lg:w-auto lg:translate-x-0 lg:-translate-y-1/2">
                    <span
                      style={{ transitionDelay: `${idx * STEP_MS + 200}ms` }}
                      className={cn(
                        "block h-full w-full origin-top bg-[#7CE0DB] transition-transform duration-300 ease-linear lg:origin-left",
                        inView ? "scale-100" : "scale-y-0 lg:scale-x-0 lg:scale-y-100"
                      )}
                    />
                  </span>
                )}

                <span
                  style={{ transitionDelay: `${idx * STEP_MS}ms` }}
                  className={cn(
                    "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300",
                    inView
                      ? "border-[#7CE0DB] bg-teal text-white"
                      : "border-white/20 bg-navy text-white/60"
                  )}
                >
                  <Icon size={22} weight="duotone" aria-hidden="true" />
                </span>

                <div className="lg:mt-5">
                  <h3 className="font-display text-lg font-bold text-white">
                    {stage.label}
                  </h3>
                  {service && (
                    <>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                        {service.shortDescription}
                      </p>
                      <Link
                        href={service.href}
                        className="mt-1 inline-flex min-h-[44px] items-center text-sm font-semibold text-[#7CE0DB] underline-offset-4 hover:underline focus-visible:outline-white!"
                      >
                        {service.navLabel}
                      </Link>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
