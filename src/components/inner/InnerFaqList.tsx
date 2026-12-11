"use client";

import React, { useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import type { FaqItem } from "@/lib/wp/types";

export function InnerFaqList({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `inner-faq-panel-${idx}`;
        const buttonId = `inner-faq-btn-${idx}`;

        return (
          <div
            key={item.question}
            className="rounded-xl border border-border bg-mint-soft/45 transition-colors hover:border-teal/35"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              >
                <span className="font-display text-[0.975rem] font-bold text-navy sm:text-[1rem]">
                  {item.question}
                </span>
                <span className="shrink-0 text-teal">
                  {isOpen ? (
                    <Minus size={18} weight="bold" aria-hidden="true" />
                  ) : (
                    <Plus size={18} weight="bold" aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-5 pt-0 pb-5 text-[0.925rem] leading-relaxed text-slate sm:px-6"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
