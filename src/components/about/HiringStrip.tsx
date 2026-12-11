import React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import motion from "@/components/services/services.module.css";
import { HOW_IT_WORKS_STEPS } from "@/lib/home-content";
import { cn } from "@/lib/cn";
import { PlayOnView } from "./PlayOnView";

export function HiringStrip() {
  return (
    <section aria-labelledby="about-hiring-heading" className="border-t border-border bg-mint-soft py-14 sm:py-16">
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <h2 id="about-hiring-heading" className="font-display text-2xl font-bold text-navy sm:text-[1.9rem]">
            A simple, clear hiring process
          </h2>
          <Link href="/how-it-works/" className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-teal-hover underline-offset-4 hover:underline">
            See the full hiring process
            <ArrowRight size={14} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        <PlayOnView>
          <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
            {HOW_IT_WORKS_STEPS.map((step, i) => (
              <li key={step.number}>
                <span aria-hidden="true" className="block h-1.5 overflow-hidden rounded-full bg-border">
                  <span style={{ "--d": `${i * 700}ms` } as React.CSSProperties} className={cn(motion.grow, "block h-full bg-teal")} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate">{step.description}</p>
              </li>
            ))}
          </ol>
        </PlayOnView>
      </div>
    </section>
  );
}
