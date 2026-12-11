import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  PhoneCall,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CTABanner } from "@/components/home/CTABanner";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { BookingButton } from "@/components/home/BookingButton";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { InnerFaqList } from "@/components/inner/InnerFaqList";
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
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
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
                <div className="overflow-hidden rounded-2xl bg-white aspect-[4/3] shadow-lg">
                  <Image
                    src="/photos/home-care-scheduling.jpg"
                    alt="Home care scheduling coordinator wearing a headset and taking notes at a warm oak desk"
                    width={1200}
                    height={900}
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Prominent Caregiver Scheduling & Family Communication Split */}
        <section
          aria-labelledby="hc-scheduling-heading"
          className="bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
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

            <div className="mt-9 grid overflow-hidden rounded-2xl border border-border md:grid-cols-2">
              <div className="border-b border-border bg-mint p-7 sm:p-9 md:border-r md:border-b-0">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-teal shadow-2xs">
                  <CalendarCheck size={22} weight="duotone" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-navy">
                  Caregiver Scheduling &amp; Call-Off Coordination
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-navy">
                  <li className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      Maintain daily caregiver schedules and confirm upcoming
                      shifts
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      Coordinate call-offs and open shifts using your approved
                      coverage roster
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-7 sm:p-9">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-teal">
                  <PhoneCall size={22} weight="duotone" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-navy">
                  Client Inquiries &amp; Family Follow-Ups
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-navy">
                  <li className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      Answer new family inquiries promptly and capture intake
                      details
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      Confirm approved schedule changes with families and
                      escalate exceptions
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Horizontal 4-Step Call-Off Coordination Scenario */}
        <section
          aria-labelledby="hc-scenario-heading"
          className="border-y border-border bg-mint-soft/70 py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <span className="inline-block rounded-md border border-teal/20 bg-white px-2.5 py-1 text-[11px] font-bold tracking-wider text-teal uppercase">
              Illustrative example
            </span>
            <h2
              id="hc-scenario-heading"
              className="mt-3 font-display text-[1.8rem] leading-[1.16] font-extrabold text-navy"
            >
              {specialty.illustrativeScenario.title}
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-4">
              {specialty.illustrativeScenario.steps.map((step, i) => (
                <div
                  key={step}
                  className="rounded-xl border border-border bg-white p-5 shadow-2xs"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy font-display text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-navy">
                    {step}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-teal/25 bg-mint px-5 py-4 text-sm font-medium text-navy">
              <ShieldCheck
                size={18}
                weight="duotone"
                className="mt-0.5 shrink-0 text-teal"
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
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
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
                <InnerFaqList items={specialty.faqs} />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Related Services */}
        <section className="border-t border-border bg-mint-soft/50 py-12">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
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

        <CTABanner />
      </main>

      <Footer />
      <StickyMobileCTA />
    </>
  );
}
