import React from "react";
import Link from "next/link";
import { ArrowRight, Coins } from "@phosphor-icons/react/dist/ssr";
import { HOME_FLAGS, SITE_LINKS } from "@/lib/home-content";

export function PricingTeaser() {
  const href = HOME_FLAGS.SHOW_PRICING
    ? SITE_LINKS.pricing
    : "mailto:hello@practicecrew.net?subject=PracticeCrew%20Pricing%20Inquiry";
  const isMailto = href.startsWith("mailto:");
  const buttonClass =
    "group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-mint";

  return (
    <section aria-labelledby="pricing-teaser-heading" className="bg-white py-4">
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-8 text-white sm:px-10 sm:py-9">
          {/* Subtle decorative teal arc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-16 h-48 w-64 rounded-full bg-teal/35 blur-2xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#7CE0DB]">
                <Coins size={24} weight="duotone" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="pricing-teaser-heading"
                  className="font-display text-xl font-bold text-white sm:text-[1.4rem]"
                >
                  {HOME_FLAGS.PRICE_CONFIRMED
                    ? "Starting at $10/hour"
                    : "Flexible plans for your practice"}
                </h2>
              </div>
            </div>

            <div className="hidden h-10 w-px bg-white/15 md:block" aria-hidden="true" />

            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              {HOME_FLAGS.PRICE_CONFIRMED
                ? "Choose a dedicated support option aligned to your team, workload, and operational needs."
                : "Share your role scope and workflow needs on a brief call for straightforward staffing options."}
            </p>

            {isMailto ? (
              <a href={href} className={buttonClass}>
                <span>
                  {HOME_FLAGS.SHOW_PRICING
                    ? "View Pricing"
                    : "Talk to us about pricing"}
                </span>
                <ArrowRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </a>
            ) : (
              <Link href={href} className={buttonClass}>
                <span>
                  {HOME_FLAGS.SHOW_PRICING
                    ? "View Pricing"
                    : "Talk to us about pricing"}
                </span>
                <ArrowRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
