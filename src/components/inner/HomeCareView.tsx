import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CTABanner } from "@/components/home/CTABanner";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { BookingButton } from "@/components/home/BookingButton";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { ShiftBoard } from "@/components/home-care/ShiftBoard";
import { CoverageCards } from "@/components/home-care/CoverageCards";
import { CallOffJourney } from "@/components/home-care/CallOffJourney";
import { HomeCareFaq } from "@/components/home-care/HomeCareFaq";
import { FaqJsonLd } from "@/lib/seo/json-ld";
import type { SpecialtyItem } from "@/lib/wp/types";

export function HomeCareView({ specialty }: { specialty: SpecialtyItem }) {
  return (
    <>
      <FaqJsonLd faqs={specialty.faqs} />
      <Header />

      <main id="main-content" className="flex-1">
        {/* 1. Deep Navy Split Hero — Caregiver Scheduling Focus */}
        <section className="bg-navy py-12 text-white sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              dark
              items={[
                { name: "Home", path: "/" },
                { name: "Who We Support", path: "/who-we-support/" },
                { name: "Home Care", path: specialty.href },
              ]}
            />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="border-l-2 border-[#7CE0DB] pl-3 text-xs font-bold tracking-[0.14em] text-[#7CE0DB] uppercase">
                  Home Care Virtual Assistants
                </p>
                <h1 className="mt-4 font-display text-[2.2rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[3rem]">
                  {specialty.heroPromise}
                </h1>
                <p className="mt-4 text-sm font-semibold text-[#7CE0DB]">
                  For {specialty.audience.toLowerCase()}
                </p>
                <p className="mt-3 max-w-xl text-[1.05rem] leading-[1.65] text-white/85">
                  {specialty.shortDescription}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingButton
                    location="home_care_hero"
                    variant="inverted"
                    className="px-6 py-3.5 text-sm sm:text-base"
                  />
                  <Link
                    href="/who-we-support/"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
                  >
                    Compare Agencies
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ShiftBoard />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Prominent Caregiver Scheduling & Family Communication Split */}
        <section
          aria-labelledby="hc-scheduling-heading"
          className="bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                Caregiver Scheduling &amp; Family Support
              </p>
              <h2
                id="hc-scheduling-heading"
                className="mt-2 font-display text-[1.85rem] leading-[1.15] font-extrabold text-navy sm:text-[2.15rem]"
              >
                Reliable shift coverage and responsive family communication
              </h2>
            </div>

            <CoverageCards />
          </div>
        </section>

        {/* 3. Horizontal 4-Step Call-Off Coordination Scenario */}
        <section
          aria-labelledby="hc-scenario-heading"
          className="bg-navy py-14 text-white sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <span className="inline-block rounded-md border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#7CE0DB] uppercase">
              Illustrative example
            </span>
            <h2
              id="hc-scenario-heading"
              className="mt-3 font-display text-[1.8rem] leading-[1.16] font-extrabold text-white"
            >
              {specialty.illustrativeScenario.title}
            </h2>

            <div className="mt-8">
              <CallOffJourney steps={specialty.illustrativeScenario.steps} />
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#7CE0DB]/40 bg-white/10 px-5 py-4 text-sm font-medium text-white">
              <ShieldCheck
                size={18}
                weight="duotone"
                className="mt-0.5 shrink-0 text-[#7CE0DB]"
                aria-hidden="true"
              />
              <span>{specialty.illustrativeScenario.ownershipNote}</span>
            </div>
          </div>
        </section>

        {/* 4. FAQs */}
        <section
          aria-labelledby="hc-faq-heading"
          className="bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  FAQs
                </p>
                <h2
                  id="hc-faq-heading"
                  className="mt-2 font-display text-[1.75rem] leading-[1.16] font-extrabold text-navy"
                >
                  Home care agency questions
                </h2>
              </div>
              <div className="lg:col-span-8">
                <HomeCareFaq items={specialty.faqs} />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Related Services */}
        <section className="border-t border-border bg-mint-soft/50 py-12">
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <h2 className="font-display text-lg font-bold text-navy">
              Related services for home care agencies
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {specialty.relatedServices.map((rel) => (
                <Link
                  key={rel.href}
                  href={rel.href}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
                >
                  <span>{rel.label}</span>
                  <ArrowRight
                    size={15}
                    weight="bold"
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              ))}
              <Link
                href="/who-we-support/home-health/"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                <span>Home Health Virtual Assistants</span>
                <ArrowRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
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
