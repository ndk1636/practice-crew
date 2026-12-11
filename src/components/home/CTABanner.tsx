import React from "react";
import { CalendarCheck } from "@phosphor-icons/react/dist/ssr";
import { BookingButton } from "@/components/home/BookingButton";
import { FINAL_CTA_CONTENT } from "@/lib/home-content";

export function CTABanner() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-white pt-2 pb-14">
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-2xl bg-teal px-6 py-9 text-white sm:px-10 sm:py-10">
          {/* Subtle decorative highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 h-48 w-64 rounded-full bg-white/10 blur-2xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-6 xl:flex-row xl:items-center">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                <CalendarCheck size={26} weight="duotone" aria-hidden="true" />
              </span>
              <h2
                id="final-cta-heading"
                className="max-w-md font-display text-xl font-extrabold tracking-[-0.02em] text-white sm:text-[1.6rem]"
              >
                {FINAL_CTA_CONTENT.heading}
              </h2>
            </div>

            <div className="hidden h-12 w-px bg-white/25 xl:block" aria-hidden="true" />

            <p className="max-w-sm text-sm leading-relaxed text-white/90">
              {FINAL_CTA_CONTENT.subcopy}
            </p>

            <BookingButton
              location="final_cta"
              variant="inverted"
              label={FINAL_CTA_CONTENT.primaryLabel}
              className="min-h-[48px] shrink-0 px-6 py-3 font-bold shadow-xs"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
