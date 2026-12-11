import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarBlank,
  Check,
  FileText,
  PhoneCall,
  ShieldCheck,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";
import { BookingButton } from "@/components/home/BookingButton";
import { HERO_CONTENT } from "@/lib/home-content";

const CAPABILITIES = [
  { icon: PhoneCall, label: "Answer Patient Calls" },
  { icon: CalendarBlank, label: "Schedule Appointments" },
  { icon: UsersThree, label: "Process Referrals" },
  { icon: ShieldCheck, label: "Verify Insurance" },
  { icon: FileText, label: "Back-Office Support" },
] as const;

export function Hero() {
  return (
    <section
      id="hero-section"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border/80 bg-gradient-to-br from-white via-[#F6FBFA] to-mint"
    >
      <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Two-Tone Editorial Headline & CTAs */}
          <div className="relative z-10 lg:col-span-5">
            <p className="border-l-2 border-teal pl-3 text-[11px] font-bold tracking-[0.14em] text-navy/80 uppercase">
              {HERO_CONTENT.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="mt-3.5 font-display text-[2.5rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-navy sm:text-[3.25rem] lg:text-[3.5rem]"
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

          {/* Right Column: Seamless Portrait + Overlapping Capabilities Card */}
          <div className="relative lg:col-span-7">
            <div className="relative flex flex-col gap-5 sm:block">
              {/* Portrait Image Frame */}
              <div className="relative overflow-hidden rounded-2xl bg-mint shadow-[0_24px_56px_-24px_rgba(16,41,67,0.22)] aspect-[4/3] sm:ml-14 lg:ml-24">
                <Image
                  src="/photos/hero-healthcare-va.jpg"
                  alt="Dedicated healthcare virtual assistant wearing a headset at a bright modern desk with laptop screen angled away"
                  width={1200}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="h-full w-full object-cover object-center"
                />
                {/* Soft left fade on desktop for seamless integration */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-mint/45 to-transparent sm:block"
                />
              </div>

              {/* Clean Floating Vertical Capabilities Card */}
              <div className="rounded-xl border border-border bg-white/95 p-3 shadow-[0_18px_40px_-16px_rgba(16,41,67,0.18)] backdrop-blur-sm sm:absolute sm:top-1/2 sm:left-0 sm:w-60 sm:-translate-y-1/2 lg:w-64">
                <ul className="divide-y divide-border/75">
                  {CAPABILITIES.map(({ icon: Icon, label }) => (
                    <li
                      key={label}
                      className="flex items-center gap-3 px-2 py-2.5 text-[0.8125rem] font-semibold text-navy"
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-mint text-teal">
                        <Icon size={15} weight="duotone" aria-hidden="true" />
                      </span>
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
