"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  ShieldCheck,
} from "@phosphor-icons/react";
import { CONSOLE_TABS } from "@/lib/home-content";
import { cn } from "@/lib/cn";

export function OperationsConsole() {
  const [activeId, setActiveId] = useState<string>(CONSOLE_TABS[0].id);
  const [focusedStep, setFocusedStep] = useState<number>(0);
  const activeTab =
    CONSOLE_TABS.find((t) => t.id === activeId) ?? CONSOLE_TABS[0];

  const handleSelectTab = (id: string) => {
    setActiveId(id);
    setFocusedStep(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = CONSOLE_TABS[(idx + 1) % CONSOLE_TABS.length];
      handleSelectTab(next.id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev =
        CONSOLE_TABS[(idx - 1 + CONSOLE_TABS.length) % CONSOLE_TABS.length];
      handleSelectTab(prev.id);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-white shadow-[0_24px_60px_-24px_rgba(16,41,67,0.22)] ring-1 ring-navy/5">
      {/* Console Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-xl border-b border-navy/10 bg-navy px-4 py-3 text-white sm:px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#7CE0DB]" />
          </div>
          <span className="ml-1 font-display text-xs font-bold tracking-wider uppercase">
            Operations Console
          </span>
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/85">
            Illustrative workflow
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#7CE0DB]">
          <Clock size={13} weight="bold" aria-hidden="true" />
          US Hours
        </span>
      </div>

      {/* Horizontally Scrollable Tabs on Mobile */}
      <div
        role="tablist"
        aria-label="Healthcare virtual assistant workflows"
        className="flex gap-1.5 overflow-x-auto border-b border-border bg-mint-soft/80 p-2 sm:grid sm:grid-cols-4 sm:overflow-visible"
      >
        {CONSOLE_TABS.map((tab, idx) => {
          const isSelected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              id={`console-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`console-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => handleSelectTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={cn(
                "relative min-h-[44px] shrink-0 cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-150",
                isSelected
                  ? "bg-white text-navy shadow-xs ring-1 ring-border"
                  : "text-slate hover:bg-white/70 hover:text-navy"
              )}
            >
              <span>{tab.label}</span>
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-1 left-3 h-0.5 rounded-full bg-teal"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Panel */}
      <div
        key={activeTab.id}
        role="tabpanel"
        id={`console-panel-${activeTab.id}`}
        aria-labelledby={`console-tab-${activeTab.id}`}
        className="p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/80 pb-4">
          <div>
            <div className="text-[11px] font-semibold tracking-wider text-teal uppercase">
              {activeTab.queueTag}
            </div>
            <h2 className="mt-0.5 font-display text-lg font-bold text-navy">
              {activeTab.roleTitle}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-teal/25 bg-mint px-3 py-1 text-xs font-semibold text-teal">
            <CheckCircle size={14} weight="fill" aria-hidden="true" />
            {activeTab.statusPill}
          </span>
        </div>

        {/* 4-Step Interactive Connected Workflow */}
        <ol className="relative mt-5 space-y-2.5 before:absolute before:top-5 before:bottom-5 before:left-[15px] before:w-px before:bg-border">
          {activeTab.steps.map((step, idx) => {
            const isHighlighted = idx === focusedStep;
            return (
              <li
                key={step.number}
                onMouseEnter={() => setFocusedStep(idx)}
                className="relative flex items-start gap-3.5"
              >
                <span
                  className={cn(
                    "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-display text-xs font-bold transition-colors duration-150",
                    isHighlighted
                      ? "border-teal bg-teal text-white shadow-xs"
                      : "border-border bg-white text-navy"
                  )}
                >
                  {step.number}
                </span>
                <div
                  className={cn(
                    "flex-1 rounded-lg border px-3.5 py-2.5 transition-colors duration-150",
                    isHighlighted
                      ? "border-teal/35 bg-mint/60"
                      : "border-border/75 bg-mint-soft/30"
                  )}
                >
                  <div className="text-sm font-semibold text-navy">
                    {step.title}
                  </div>
                  <div className="mt-0.5 text-xs leading-relaxed text-slate">
                    {step.detail}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Escalation Boundary Note */}
        <div className="mt-5 flex flex-col gap-3 rounded-xl border border-teal/20 bg-mint p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <ShieldCheck
              size={18}
              weight="duotone"
              className="mt-0.5 shrink-0 text-teal"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-navy">
              {activeTab.escalationNote}
            </p>
          </div>
          <Link
            href={activeTab.href}
            className="group inline-flex min-h-[36px] shrink-0 items-center gap-1 text-xs font-semibold text-teal transition-colors hover:text-teal-hover"
          >
            <span>Role details</span>
            <ArrowRight
              size={13}
              weight="bold"
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
