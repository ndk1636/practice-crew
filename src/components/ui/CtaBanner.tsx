import React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { SITE_CONFIG } from "@/lib/wp/seed-data";

interface CtaBannerProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  heading = "Ready to give your practice an extra teammate?",
  description = "Book a 15-minute discovery call to walk through your daily front-desk, intake, authorization, or scheduling bottlenecks.",
  primaryLabel = SITE_CONFIG.primaryCtaLabel,
  primaryHref = SITE_CONFIG.bookingUrl,
  secondaryLabel = "Send an Inquiry",
  secondaryHref = "/contact/",
}: CtaBannerProps) {
  return (
    <section
      aria-label="Schedule a discovery call"
      className="relative overflow-hidden bg-navy py-16 sm:py-20"
    >
      {/* Subtle architectural grid lines — zero AI gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#7CE0DB] uppercase">
              15-Minute Discovery Call
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={primaryHref}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-teal px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-hover"
            >
              {primaryLabel}
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex cursor-pointer items-center rounded-lg border border-white/25 px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/50 hover:bg-white/5"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
