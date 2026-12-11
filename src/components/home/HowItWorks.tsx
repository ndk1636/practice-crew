import React from "react";
import Link from "next/link";
import {
  CalendarBlank,
  RocketLaunch,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";
import { HOW_IT_WORKS_STEPS } from "@/lib/home-content";

const STEP_ICONS = [CalendarBlank, UsersThree, RocketLaunch] as const;

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="border-y border-border/70 bg-mint py-14 sm:py-16 lg:py-18"
    >
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Heading */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold tracking-[0.14em] text-teal-hover uppercase">
              How It Works
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-2 font-display text-[1.75rem] leading-[1.15] font-extrabold tracking-[-0.025em] text-navy sm:text-[1.95rem]"
            >
              A simple, clear hiring process
            </h2>
            <Link
              href="/how-it-works/"
              className="mt-2 inline-flex min-h-[44px] items-center text-sm font-semibold text-teal-hover underline-offset-4 hover:underline"
            >
              See the full hiring process
            </Link>
          </div>

          {/* Right 3 Connected Icon Steps */}
          <div className="relative lg:col-span-9">
            <div
              aria-hidden="true"
              className="absolute top-6 right-[16%] left-[16%] hidden h-px bg-teal/30 md:block"
            />
            <div className="grid gap-8 md:grid-cols-3 md:gap-6">
              {HOW_IT_WORKS_STEPS.map((step, idx) => {
                const Icon = STEP_ICONS[idx] ?? CalendarBlank;
                return (
                  <div
                    key={step.number}
                    className="relative flex flex-col items-start md:items-center md:text-center"
                  >
                    <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-teal/25 bg-white text-teal shadow-xs">
                      <Icon size={22} weight="duotone" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-[1rem] font-bold text-navy">
                      {idx + 1}. {step.title.replace("15-Minute ", "")}
                    </h3>
                    <p className="mt-1.5 text-[0.84rem] leading-relaxed text-slate">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
