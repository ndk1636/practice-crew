import React from "react";
import Link from "next/link";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CTABanner } from "@/components/home/CTABanner";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { BookingButton } from "@/components/home/BookingButton";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { AboutHeroVisual } from "@/components/about/AboutHeroVisual";
import { AudienceCards } from "@/components/about/AudienceCards";
import { BoundarySection } from "@/components/about/BoundarySection";
import { HiringStrip } from "@/components/about/HiringStrip";
import { Principles } from "@/components/about/Principles";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "About PracticeCrew | Healthcare Virtual Assistants",
  description:
    "PracticeCrew provides dedicated healthcare virtual assistants for US medical practices, home health agencies, and home care agencies under practice-controlled workflows.",
  canonicalPath: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <Header />

      <main id="main-content" className="flex-1">
        {/* 1. Editorial Hero */}
        <section className="border-b border-border bg-gradient-to-br from-white via-white to-mint py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "About", path: "/about/" },
              ]}
            />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="border-l-2 border-teal pl-3 text-xs font-bold tracking-[0.14em] text-teal uppercase">
                  About PracticeCrew
                </p>
                <h1 className="mt-4 font-display text-[2.25rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[3.05rem] lg:text-[2.6rem] xl:text-[3.05rem]">
                  Dedicated administrative support built exclusively for healthcare teams
                </h1>
                <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.65] text-slate">
                  PracticeCrew is a standalone brand focused on providing
                  dedicated healthcare virtual assistants to US medical
                  practices, home health agencies, and home care agencies.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingButton
                    location="about_hero"
                    className="px-6 py-3.5 text-sm sm:text-base"
                  />
                  <Link
                    href="/how-it-works/"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
                  >
                    See How It Works
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <AboutHeroVisual />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Core Principles */}
        <section
          aria-labelledby="about-principles-heading"
          className="bg-mint-soft/55 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-5 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  How We Operate
                </p>
                <h2
                  id="about-principles-heading"
                  className="mt-2 font-display text-[1.85rem] leading-[1.15] font-extrabold text-navy sm:text-[2.25rem]"
                >
                  Focused on administrative reliability and clear clinical boundaries
                </h2>
              </div>
              <p className="text-[0.95rem] leading-relaxed text-slate lg:col-span-6 lg:pt-7">
                Medical practices and home-based care agencies lose hours every
                week to unanswered phones, incomplete referrals, payer
                follow-ups, and scheduling changes. PracticeCrew pairs your team
                with a dedicated administrative teammate so your clinical and
                leadership staff can focus on patient care.
              </p>
            </div>
            <Principles />
          </div>
        </section>

        <BoundarySection />

        {/* 3. Who We Serve */}
        <section className="border-t border-border bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <h2 className="font-display text-2xl font-bold text-navy">
              Who PracticeCrew serves
            </h2>
            <AudienceCards />

            <div className="mt-8 flex items-center gap-2 text-xs text-slate">
              <Check size={15} weight="bold" className="text-teal" aria-hidden="true" />
              <span>
                Want to discuss your specific workflow? Book a 15-minute
                discovery call or{" "}
                <Link
                  href="/contact/"
                  className="font-semibold text-teal underline underline-offset-2"
                >
                  send a business inquiry
                </Link>
                .
              </span>
            </div>
          </div>
        </section>

        <HiringStrip />

        <div className="pt-12">
          <CTABanner />
        </div>
      </main>

      <Footer />
      <StickyMobileCTA />
    </>
  );
}
