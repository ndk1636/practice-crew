"use client";

import React, { useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import { HOME_FAQS } from "@/lib/home-content";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
              FAQs
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-[1.9rem] leading-[1.15] font-extrabold tracking-[-0.025em] text-navy sm:text-[2.15rem]"
            >
              Common questions from practice owners
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">
              Quick answers to help you understand how our dedicated healthcare
              virtual assistant support works.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-3">
              {HOME_FAQS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `home-faq-panel-${idx}`;
                const buttonId = `home-faq-btn-${idx}`;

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
          </div>
        </div>
      </div>
    </section>
  );
}
