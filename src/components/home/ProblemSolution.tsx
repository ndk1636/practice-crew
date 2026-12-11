import React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { WorkloadVisual } from "./WorkloadVisual";
import { PROBLEM_CONTENT, SITE_LINKS } from "@/lib/home-content";

export function ProblemSolution() {
  const [intro, tension, answer] = PROBLEM_CONTENT.paragraphs;

  return (
    <section
      aria-labelledby="problem-heading"
      className="border-b border-border bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1240px] min-[1700px]:max-w-[1400px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] text-teal">
            {PROBLEM_CONTENT.eyebrow}
          </p>
          <h2
            id="problem-heading"
            className="mt-3 font-display text-[2rem] leading-[1.12] font-extrabold tracking-[-0.025em] text-balance text-navy sm:text-[2.6rem]"
          >
            {PROBLEM_CONTENT.heading}
          </h2>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-[1.7]">{intro}</p>
          <p className="mt-5 max-w-xl border-l-2 border-teal pl-4 text-[1.125rem] leading-[1.55] font-semibold text-navy">
            {tension}
          </p>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.7]">{answer}</p>
          <Link
            href={SITE_LINKS.contact}
            className="group mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-teal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
          >
            <span>{PROBLEM_CONTENT.ctaLabel}</span>
            <ArrowRight
              size={16}
              weight="bold"
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
        <WorkloadVisual />
      </div>
    </section>
  );
}
