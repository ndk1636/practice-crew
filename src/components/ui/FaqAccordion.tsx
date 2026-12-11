"use client";

import React, { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import type { FaqItem } from "@/lib/wp/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border rounded-xl border border-border bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-150 hover:bg-mint-soft/60"
              >
                <span className="font-display text-base font-semibold text-navy sm:text-[1.0625rem]">
                  {item.question}
                </span>
                <CaretDown
                  size={18}
                  weight="bold"
                  aria-hidden="true"
                  className={`shrink-0 text-teal transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-6 pt-0 pb-5 text-[0.95rem] leading-relaxed text-slate"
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
