"use client";

import React, { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import type { FaqItem } from "@/lib/wp/types";

export function ServiceFaq({ items, idPrefix = "svc" }: { items: FaqItem[]; idPrefix?: string }) {
  const idp = idPrefix;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.question}
            className={cn(
              "rounded-2xl border transition-colors duration-300 hover:border-teal/50",
              isOpen ? "border-teal/40 bg-mint-soft" : "border-border bg-white"
            )}
          >
            <h3>
              <button
                id={`${idp}-faq-btn-${i}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${idp}-faq-panel-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left sm:px-6"
              >
                <span className="font-display text-base font-bold text-navy">{item.question}</span>
                <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300", isOpen ? "bg-teal text-white" : "bg-mint text-teal group-hover:bg-teal/20")}>
                  <Plus size={16} weight="bold" aria-hidden="true" className={cn("transition-transform duration-300", isOpen && "rotate-45")} />
                </span>
              </button>
            </h3>
            {/* Always in the DOM so the height can animate; inert when closed */}
            <div
              id={`${idp}-faq-panel-${i}`}
              role="region"
              aria-labelledby={`${idp}-faq-btn-${i}`}
              inert={!isOpen}
              className={cn("grid transition-[grid-template-rows,opacity] duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl px-5 pb-5 text-[0.95rem] leading-relaxed text-slate sm:px-6">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
