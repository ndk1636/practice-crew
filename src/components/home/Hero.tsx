import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
import { BookingButton } from "@/components/home/BookingButton";
import { HeroWorkspaceVisual } from "@/components/home/HeroWorkspaceVisual";
import { HERO_CONTENT } from "@/lib/home-content";

export function Hero() {
  return (
    <section
      id="hero-section"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border/80 bg-gradient-to-br from-white via-[#F6FBFA] to-mint"
    >
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Two-Tone Editorial Headline & CTAs */}
          <div className="relative z-10 lg:col-span-5">
            <p className="border-l-2 border-teal pl-3 text-[11px] font-bold tracking-[0.14em] text-navy/80 uppercase">
              {HERO_CONTENT.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="mt-3.5 font-display text-[2.5rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-navy sm:text-[3.25rem] lg:text-[2.5rem] xl:text-[3.25rem]"
            >
              An extra teammate{" "}
              <span className="block">
                for <span className="text-teal">your practice</span>
              </span>
            </h1>

            <p className="mt-5 max-w-md text-[1.02rem] leading-[1.62] text-slate sm:text-[1.0625rem]">
              {HERO_CONTENT.subcopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <BookingButton
                location="hero"
                label={HERO_CONTENT.primaryCta}
                className="px-6 py-3.5 text-sm shadow-sm"
              />
              <Link
                href={HERO_CONTENT.secondaryCta.href}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                <span>{HERO_CONTENT.secondaryCta.label}</span>
                <ArrowRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            {/* Inline Checkmark Trust Strip */}
            <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-semibold text-navy">
              {HERO_CONTENT.microstats.map((item) => (
                <li key={item.label} className="inline-flex items-center gap-1.5">
                  <Check
                    size={14}
                    weight="bold"
                    className="text-teal"
                    aria-hidden="true"
                  />
                  <span>{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Interactive Healthcare Workspace Scene */}
          <div className="relative lg:col-span-7">
            <HeroWorkspaceVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
