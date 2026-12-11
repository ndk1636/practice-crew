"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "@phosphor-icons/react";
import {
  HomeCareAgencyIllustration,
  HomeHealthAgencyIllustration,
} from "@/components/illustrations/AgencyIllustrations";
import { AUDIENCE_TABS, SITE_LINKS } from "@/lib/home-content";
import { cn } from "@/lib/cn";

export function AudienceSwitcher() {
  const [activeId, setActiveId] = useState<"home-health" | "home-care">(
    "home-health"
  );

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextIdx =
        e.key === "ArrowRight"
          ? (idx + 1) % AUDIENCE_TABS.length
          : (idx - 1 + AUDIENCE_TABS.length) % AUDIENCE_TABS.length;
      setActiveId(AUDIENCE_TABS[nextIdx].id);
    }
  };

  return (
    <section
      aria-labelledby="who-we-support-heading"
      className="border-b border-border bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-teal uppercase">
              Who We Support
            </p>
            <h2
              id="who-we-support-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl lg:text-[2.25rem]"
            >
              Specialized workflows for home health and home care agencies
            </h2>
          </div>

          {/* Accessible Tablist */}
          <div
            role="tablist"
            aria-label="Agency specialties"
            className="inline-flex rounded-xl border border-border bg-mint-soft p-1.5"
          >
            {AUDIENCE_TABS.map((tab, idx) => {
              const isSelected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  id={`audience-tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`audience-panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={cn(
                    "min-h-[44px] cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-150",
                    isSelected
                      ? "bg-navy text-white shadow-xs"
                      : "text-navy hover:bg-white/75"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Both panels rendered in server HTML for search engine crawlers */}
        <div className="mt-10">
          {AUDIENCE_TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <div
                key={tab.id}
                role="tabpanel"
                id={`audience-panel-${tab.id}`}
                aria-labelledby={`audience-tab-${tab.id}`}
                hidden={!isActive}
                className={cn(
                  "overflow-hidden rounded-xl border border-border shadow-2xs lg:grid lg:grid-cols-12",
                  !isActive && "hidden"
                )}
              >
                {/* Left Column: Agency Illustration, Promise & Tasks */}
                <div className="flex flex-col justify-between bg-white p-6 sm:p-9 lg:col-span-7">
                  <div>
                    <div className="mb-6 overflow-hidden rounded-xl border border-border/80 bg-mint-soft/40">
                      {tab.id === "home-health" ? (
                        <HomeHealthAgencyIllustration className="h-auto w-full" />
                      ) : (
                        <HomeCareAgencyIllustration className="h-auto w-full" />
                      )}
                    </div>

                    <span className="text-xs font-semibold tracking-wider text-teal uppercase">
                      {tab.label} Virtual Assistants
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-navy">
                      {tab.heading}
                    </h3>
                    <p className="mt-2 font-display text-lg font-semibold text-navy">
                      {tab.promise}
                    </p>
                    <p className="mt-1 text-sm text-slate">
                      For {tab.audience.toLowerCase()}.
                    </p>

                    <ul className="mt-6 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
                      {tab.tasks.map((task) => (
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

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                    <Link
                      href={SITE_LINKS.whoWeSupportOverview}
                      className="inline-flex min-h-[44px] items-center text-sm font-semibold text-navy underline decoration-border underline-offset-4 hover:text-teal"
                    >
                      Compare agencies
                    </Link>
                    <Link
                      href={tab.href}
                      className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-hover"
                    >
                      <span>Explore {tab.label} Support</span>
                      <ArrowRight
                        size={15}
                        weight="bold"
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>

                {/* Right Column: Dark Navy Scenario Panel with Vertical Timeline */}
                <div className="flex flex-col justify-between bg-navy p-6 text-white sm:p-9 lg:col-span-5">
                  <div>
                    <span className="text-xs font-semibold tracking-wider text-[#7CE0DB] uppercase">
                      Illustrative example
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {tab.scenarioTitle}
                    </h3>

                    <ol className="relative mt-6 space-y-5 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-white/20">
                      {tab.scenarioSteps.map((step, i) => (
                        <li key={step} className="relative flex items-start gap-3.5">
                          <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal font-display text-xs font-bold text-white ring-4 ring-navy">
                            {i + 1}
                          </span>
                          <span className="text-sm leading-relaxed text-white/90">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-8 rounded-xl border border-teal/35 bg-white/5 p-4">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck
                        size={18}
                        weight="duotone"
                        className="mt-0.5 shrink-0 text-[#7CE0DB]"
                        aria-hidden="true"
                      />
                      <p className="text-xs leading-relaxed text-white/90">
                        {tab.ownershipNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Always-crawlable SEO links for both agency pages */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate">
          <span>
            Explore dedicated pages for{" "}
            <Link
              href="/who-we-support/home-health/"
              className="font-semibold text-navy underline decoration-border underline-offset-4 hover:text-teal"
            >
              Home Health Virtual Assistants
            </Link>{" "}
            and{" "}
            <Link
              href="/who-we-support/home-care/"
              className="font-semibold text-navy underline decoration-border underline-offset-4 hover:text-teal"
            >
              Home Care Virtual Assistants
            </Link>
            .
          </span>
          <Link
            href={SITE_LINKS.whoWeSupportOverview}
            className="inline-flex items-center gap-1 font-semibold text-teal hover:text-teal-hover"
          >
            <span>Compare agencies</span>
            <ArrowRight size={13} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
