"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "@phosphor-icons/react";
import { SpecialtyIllustration } from "@/components/home/SpecialtyIllustration";
import type { SpecialtyItem } from "@/lib/wp/types";

export function SpecialtyShowcase({
  specialties,
}: {
  specialties: SpecialtyItem[];
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    specialties[0]?.slug ?? "home-health"
  );

  const active =
    specialties.find((s) => s.slug === selectedSlug) ?? specialties[0];

  if (!active) return null;

  return (
    <section className="border-b border-border bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-teal uppercase">
              Who We Support
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl lg:text-[2.35rem]">
              Built for medical practices, home health, and home care agencies
            </h2>
          </div>

          {/* Interactive Specialty Toggle */}
          <div
            role="tablist"
            aria-label="Healthcare agency specialties"
            className="inline-flex rounded-xl border border-border bg-mint-soft p-1.5"
          >
            {specialties.map((spec) => {
              const isSelected = spec.slug === active.slug;
              return (
                <button
                  key={spec.slug}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSlug(spec.slug)}
                  className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-150 ${
                    isSelected
                      ? "bg-navy text-white shadow-xs"
                      : "text-navy hover:bg-white/70"
                  }`}
                >
                  {spec.eyebrow}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Interactive Blueprint */}
        <div className="mt-10 grid overflow-hidden rounded-2xl border border-border lg:grid-cols-12">
          {/* Left: Strategic Overview */}
          <div className="flex flex-col justify-between bg-white p-6 sm:p-10 lg:col-span-7">
            <div>
              <div className="flex items-center gap-4">
                <SpecialtyIllustration type={active.illustrationKey} />
                <div>
                  <span className="text-xs font-semibold tracking-wider text-teal uppercase">
                    {active.eyebrow} Virtual Assistants
                  </span>
                  <h3 className="font-display text-2xl font-bold text-navy">
                    {active.name}
                  </h3>
                </div>
              </div>

              <p className="mt-5 font-display text-lg font-semibold text-navy">
                {active.heroPromise}
              </p>
              <p className="mt-2 text-base leading-relaxed text-slate">
                {active.shortDescription}
              </p>

              <div className="mt-6 border-t border-border pt-6">
                <div className="text-xs font-semibold tracking-wider text-navy uppercase">
                  Core Agency Tasks
                </div>
                <ul className="mt-3.5 grid gap-3 sm:grid-cols-2">
                  {active.leadTasks.map((task) => (
                    <li
                      key={task}
                      className="flex items-start gap-2.5 text-sm text-slate"
                    >
                      <Check
                        size={16}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <div className="flex flex-wrap gap-2">
                {active.relatedServices.map((rel) => (
                  <Link
                    key={rel.href}
                    href={rel.href}
                    className="rounded-md border border-border bg-mint-soft/70 px-2.5 py-1 text-xs font-medium text-navy transition-colors hover:border-teal hover:text-teal"
                  >
                    {rel.label}
                  </Link>
                ))}
              </div>
              <Link
                href={active.href}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
              >
                Explore {active.eyebrow}
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Dark Navy Architectural Scenario Panel */}
          <div className="flex flex-col justify-between bg-navy p-6 text-white sm:p-10 lg:col-span-5">
            <div>
              <span className="text-xs font-semibold tracking-wider text-[#7CE0DB] uppercase">
                Operational Scenario
              </span>
              <h4 className="mt-2 font-display text-xl font-bold text-white">
                {active.illustrativeScenario.title}
              </h4>

              <ol className="mt-6 space-y-4">
                {active.illustrativeScenario.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 font-display text-xs font-bold text-[#7CE0DB]">
                      {i + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-white/85">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 rounded-xl border border-white/15 bg-white/5 p-4">
              <div className="flex items-start gap-2.5">
                <ShieldCheck
                  size={18}
                  weight="duotone"
                  className="mt-0.5 shrink-0 text-[#7CE0DB]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-white/85">
                  {active.illustrativeScenario.ownershipNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Always-crawlable SEO links for both specialties */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate">
          <span>
            Dedicated pages for{" "}
            {specialties.map((spec, idx) => (
              <React.Fragment key={spec.slug}>
                <Link
                  href={spec.href}
                  className="font-semibold text-navy underline decoration-border underline-offset-4 hover:text-teal"
                >
                  {spec.name}
                </Link>
                {idx < specialties.length - 1 ? " and " : "."}
              </React.Fragment>
            ))}
          </span>
          <Link
            href="/who-we-support/"
            className="inline-flex items-center gap-1 font-semibold text-teal hover:text-teal-hover"
          >
            Compare all agencies
            <ArrowRight size={13} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
