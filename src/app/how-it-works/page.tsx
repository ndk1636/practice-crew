import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CTABanner } from "@/components/home/CTABanner";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { BookingButton } from "@/components/home/BookingButton";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { HeroScene } from "@/components/how-it-works/HeroScene";
import { HiringJourney } from "@/components/how-it-works/HiringJourney";
import { ResponsibilitySplit } from "@/components/how-it-works/ResponsibilitySplit";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "How to Hire a Healthcare Virtual Assistant – PracticeCrew",
  description:
    "See how PracticeCrew's three-step hiring process works: Discovery Call, Matched Candidate Review, and Introduction & Launch under your practice's workflows.",
  canonicalPath: "/how-it-works/",
});

export default function HowItWorksPage() {
  return (
    <>
      <Header />

      <main id="main-content" className="flex-1">
        {/* 1. Mint Split Hero */}
        <section className="border-b border-border bg-mint py-12 text-navy sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "How It Works", path: "/how-it-works/" },
              ]}
            />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="border-l-2 border-teal pl-3 text-xs font-bold tracking-[0.14em] text-teal uppercase">
                  Hiring Process
                </p>
                <h1 className="mt-4 font-display text-[2.2rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[3rem]">
                  How to hire a healthcare virtual assistant
                </h1>
                <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.65] text-slate">
                  A structured three-stage process built around your workflows,
                  your candidate selection, and clear clinical boundaries from
                  day one.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingButton
                    location="how_it_works_hero"
                    className="px-6 py-3.5 text-sm sm:text-base"
                  />
                  <Link
                    href="/services/"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
                  >
                    Explore Services
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroScene />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Three-Stage Detailed Hiring Journey */}
        <section
          id="hiring-journey"
          aria-labelledby="stages-heading"
          className="scroll-mt-20 bg-white py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                Three Clear Stages
              </p>
              <h2
                id="stages-heading"
                className="mt-2 font-display text-[1.85rem] leading-[1.15] font-extrabold text-navy sm:text-[2.2rem]"
              >
                From initial discovery call to daily administrative support
              </h2>
            </div>

            <HiringJourney />
          </div>
        </section>

        {/* 3. Expectations & Clinical Control (Navy Band) */}
        <section className="bg-navy py-14 text-white sm:py-16">
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#7CE0DB] uppercase">
                  <ShieldCheck size={17} weight="duotone" aria-hidden="true" />
                  <span>Clear Expectations</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  Built around your practice&apos;s rules and escalation paths
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Your practice or agency retains full authority over clinical
                  decisions, admissions, scheduling policies, and system access
                  permissions.
                </p>
              </div>
              <Link
                href="/about/"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
              >
                <span>About PracticeCrew</span>
                <ArrowRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
            <ResponsibilitySplit />
          </div>
        </section>

        <div className="pt-12">
          <CTABanner />
        </div>
      </main>

      <Footer />
      <StickyMobileCTA />
    </>
  );
}
