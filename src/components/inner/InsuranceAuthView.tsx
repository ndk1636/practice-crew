import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ClipboardText,
  ShieldCheck,
  WarningCircle,
} from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CTABanner } from "@/components/home/CTABanner";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { BookingButton } from "@/components/home/BookingButton";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { InnerFaqList } from "@/components/inner/InnerFaqList";
import { FaqJsonLd } from "@/lib/seo/json-ld";
import type { ServiceItem } from "@/lib/wp/types";

export function InsuranceAuthView({ service }: { service: ServiceItem }) {
  return (
    <>
      <FaqJsonLd faqs={service.faqs} />
      <Header />

      <main id="main-content" className="flex-1">
        {/* 1. Distinctive Hero with Insurance Verification Photography */}
        <section className="border-b border-border bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services/" },
                { name: service.navLabel, path: service.href },
              ]}
            />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="border-l-2 border-teal pl-3 text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  Eligibility &amp; Prior Authorizations
                </p>

                <h1 className="mt-4 font-display text-[2.15rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[2.95rem]">
                  {service.h1}
                </h1>

                <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.65] text-slate">
                  {service.valueProposition}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingButton
                    location="service_insurance_hero"
                    className="px-6 py-3.5 text-sm sm:text-base"
                  />
                  <Link
                    href="/services/"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
                  >
                    Explore All Services
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl bg-mint aspect-[4/3] shadow-[0_20px_50px_-24px_rgba(16,41,67,0.2)]">
                  <Image
                    src="/photos/insurance-verification-specialist.jpg"
                    alt="Healthcare insurance verification specialist wearing a headset at a bright desk with monitor angled away"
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

        {/* 2. Two-Column Coverage Scope: Eligibility & Benefits vs Prior Auth & Payer Follow-Ups */}
        <section
          aria-labelledby="coverage-scope-heading"
          className="bg-white py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                Administrative Scope
              </p>
              <h2
                id="coverage-scope-heading"
                className="mt-2 font-display text-[1.85rem] leading-[1.15] font-extrabold tracking-[-0.025em] text-navy sm:text-[2.2rem]"
              >
                Eligibility checks, benefits verification, and prior auth follow-through
              </h2>
            </div>

            <div className="mt-10 grid overflow-hidden rounded-2xl border border-border md:grid-cols-2">
              {/* Left: Eligibility & Benefits */}
              <div className="border-b border-border bg-mint p-7 sm:p-9 md:border-r md:border-b-0">
                <h3 className="font-display text-xl font-bold text-navy">
                  Insurance Eligibility &amp; Benefits Verification
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Give your front desk and care team clear benefit details
                  before scheduled visits.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-navy">
                  <li className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Insurance eligibility checks:</strong> Verify
                      active plan status and effective dates ahead of care.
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
                      <strong>Benefits verification:</strong> Record copays,
                      deductibles, coinsurance, and visit limits in your
                      designated system.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Right: Prior Auth & Payer Follow-Ups */}
              <div className="bg-white p-7 sm:p-9">
                <h3 className="font-display text-xl font-bold text-navy">
                  Administrative Prior Auth &amp; Payer Follow-Ups
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Keep administrative authorization requests organized and
                  followed up without tying up clinical staff.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-navy">
                  <li className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Administrative prior authorization requests:</strong>{" "}
                      Compile and submit practice-approved documentation.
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
                      <strong>Authorization status tracking &amp; payer follow-ups:</strong>{" "}
                      Log reference numbers, monitor pending requests, and
                      follow up on expiring approvals.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Realistic 4-Step Illustrative Workflow */}
        <section
          aria-labelledby="auth-workflow-heading"
          className="border-y border-border bg-mint-soft/70 py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <span className="inline-block rounded-md border border-teal/20 bg-white px-2.5 py-1 text-[11px] font-bold tracking-wider text-teal uppercase">
              Illustrative example
            </span>
            <h2
              id="auth-workflow-heading"
              className="mt-3 font-display text-[1.8rem] leading-[1.16] font-extrabold text-navy sm:text-[2.15rem]"
            >
              {service.workflowTitle}
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-4">
              {service.workflow.map((step) => (
                <div
                  key={step.step}
                  className="rounded-xl border border-border bg-white p-5 shadow-2xs"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal font-display text-xs font-bold text-white">
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-navy">
                    {step.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Documentation, Exception Escalation & Clinical Boundaries */}
        <section
          aria-labelledby="auth-boundaries-heading"
          className="bg-navy py-14 text-white sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-7 lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#7CE0DB] uppercase">
                  <ClipboardText size={17} weight="duotone" aria-hidden="true" />
                  <span>Documentation &amp; Escalation</span>
                </div>
                <h2
                  id="auth-boundaries-heading"
                  className="mt-2 font-display text-xl font-bold text-white sm:text-2xl"
                >
                  How your VA documents findings and escalates exceptions
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Every eligibility check and authorization follow-up is logged
                  in the practice&apos;s designated system with date stamps,
                  benefit notes, and payer reference numbers. Inactive coverage,
                  denials, or clinical peer-to-peer requests are flagged
                  immediately for your team.
                </p>
              </div>

              <div className="rounded-2xl border border-teal/35 bg-white/[0.06] p-7 lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#7CE0DB] uppercase">
                  <ShieldCheck size={17} weight="duotone" aria-hidden="true" />
                  <span>Clinical &amp; Payer Boundary</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                  Clinical justification stays with your practice
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  {service.escalationBoundary}
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#7CE0DB]">
                  <WarningCircle size={15} weight="bold" aria-hidden="true" />
                  <span>No payer approval or reimbursement guarantees.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. FAQs */}
        <section
          aria-labelledby="auth-faq-heading"
          className="bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  FAQs
                </p>
                <h2
                  id="auth-faq-heading"
                  className="mt-2 font-display text-[1.75rem] leading-[1.16] font-extrabold text-navy"
                >
                  Common questions about insurance &amp; prior auth support
                </h2>
              </div>
              <div className="lg:col-span-8">
                <InnerFaqList items={service.faqs} />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Related Links */}
        <section
          aria-labelledby="auth-related-heading"
          className="border-t border-border bg-mint-soft/55 py-12"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <h2
              id="auth-related-heading"
              className="font-display text-lg font-bold text-navy"
            >
              Connected administrative support services
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/services/patient-intake-referrals/"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                <span>Patient Intake &amp; Referral Support</span>
                <ArrowRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/services/medical-back-office-support/"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                <span>Medical Back-Office Support</span>
                <ArrowRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/services/"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                <span>All Healthcare VA Services</span>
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
