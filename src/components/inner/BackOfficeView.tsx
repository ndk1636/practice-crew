import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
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
import type { ServiceItem } from "@/lib/wp/types";

const CORE_BACK_OFFICE_SERVICES = [
  {
    number: "01",
    title: "EHR updates using practice-approved information",
    detail:
      "Update demographics, referring provider details, and routine administrative fields under your team's written guidelines.",
  },
  {
    number: "02",
    title: "Medical fax queue management",
    detail:
      "Monitor incoming fax queues, label documents consistently, and route items to the right staff queue.",
  },
  {
    number: "03",
    title: "Medical records requests and follow-ups",
    detail:
      "Log incoming and outbound records requests, track pending items, and follow up under your release rules.",
  },
  {
    number: "04",
    title: "Administrative data entry",
    detail:
      "Keep routine administrative spreadsheets, intake logs, and referral directories accurate without pulling in-house staff away from patients.",
  },
  {
    number: "05",
    title: "Daily administrative task tracking and follow-up",
    detail:
      "Maintain your approved daily task tracker and deliver a clear end-of-shift summary of completed and open items.",
  },
] as const;

export function BackOfficeView({ service }: { service: ServiceItem }) {
  return (
    <>
      <FaqJsonLd faqs={service.faqs} />
      <Header />

      <main id="main-content" className="flex-1">
        {/* 1. Distinctive Deep Navy Split Hero */}
        <section className="bg-navy py-12 text-white sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              dark
              items={[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services/" },
                { name: service.navLabel, path: service.href },
              ]}
            />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="border-l-2 border-[#7CE0DB] pl-3 text-[11px] font-bold tracking-[0.14em] text-[#7CE0DB] uppercase">
                  Administrative Operations
                </p>

                <h1 className="mt-4 font-display text-[2.25rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-white sm:text-[3rem]">
                  {service.h1}
                </h1>

                <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.65] text-white/85">
                  {service.valueProposition}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingButton
                    location="service_back_office_hero"
                    variant="inverted"
                    className="px-6 py-3.5 text-sm sm:text-base"
                  />
                  <Link
                    href="/services/"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
                  >
                    Explore All Services
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl bg-white aspect-[4/3] shadow-lg">
                  <Image
                    src="/photos/medical-back-office-support.jpg"
                    alt="Medical back-office administrative specialist organizing unmarked folders at a sunlit desk with monitor angled away"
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

        {/* 2. Five Core Back-Office Services (Editorial Numbered Index) */}
        <section
          aria-labelledby="backoffice-tasks-heading"
          className="bg-white py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  Core Back-Office Scope
                </p>
                <h2
                  id="backoffice-tasks-heading"
                  className="mt-2 font-display text-[1.85rem] leading-[1.15] font-extrabold tracking-[-0.025em] text-navy"
                >
                  Routine office queues handled consistently every shift
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  Every task follows your practice&apos;s approved workflows and
                  role-based access permissions.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-border border-y border-border">
                  {CORE_BACK_OFFICE_SERVICES.map((item) => (
                    <div
                      key={item.number}
                      className="grid gap-3 py-5 sm:grid-cols-12 sm:items-start sm:gap-6"
                    >
                      <div className="flex items-baseline gap-3 sm:col-span-5">
                        <span className="font-display text-sm font-bold text-teal">
                          {item.number}
                        </span>
                        <h3 className="font-display text-base font-bold text-navy">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-slate sm:col-span-7">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Four-Step Illustrative Workflow (Mint Band) */}
        <section
          aria-labelledby="backoffice-workflow-heading"
          className="border-y border-border bg-mint py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <span className="inline-block rounded-md bg-white px-2.5 py-1 text-[11px] font-bold tracking-wider text-teal uppercase">
              Illustrative example
            </span>
            <h2
              id="backoffice-workflow-heading"
              className="mt-3 font-display text-[1.8rem] leading-[1.16] font-extrabold text-navy sm:text-[2.15rem]"
            >
              {service.workflowTitle}
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-4">
              {service.workflow.map((step) => (
                <div
                  key={step.step}
                  className="rounded-xl border border-teal/15 bg-white p-5 shadow-2xs"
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

        {/* 4. Important Operational Boundaries */}
        <section
          aria-labelledby="backoffice-boundaries-heading"
          className="bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="grid overflow-hidden rounded-2xl border border-border md:grid-cols-2">
              <div className="border-b border-border bg-mint-soft/75 p-7 sm:p-9 md:border-r md:border-b-0">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-teal uppercase">
                  <Check size={16} weight="bold" aria-hidden="true" />
                  <span>Approved Workflow Execution</span>
                </div>
                <h2
                  id="backoffice-boundaries-heading"
                  className="mt-2 font-display text-xl font-bold text-navy"
                >
                  Strictly within your approved permissions
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  Your VA works strictly inside your practice-approved
                  workflows, naming conventions, and access permissions—delivering
                  predictable daily administrative follow-up.
                </p>
              </div>

              <div className="bg-white p-7 sm:p-9">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-navy uppercase">
                  <ShieldCheck size={17} weight="duotone" className="text-teal" aria-hidden="true" />
                  <span>Clinical &amp; Record Boundaries</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-navy">
                  No clinical record interpretation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  {service.escalationBoundary}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. FAQs */}
        <section
          aria-labelledby="backoffice-faq-heading"
          className="border-t border-border bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  FAQs
                </p>
                <h2
                  id="backoffice-faq-heading"
                  className="mt-2 font-display text-[1.75rem] leading-[1.16] font-extrabold text-navy"
                >
                  Common questions about medical back-office support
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
          aria-labelledby="backoffice-related-heading"
          className="border-t border-border bg-mint-soft/55 py-12"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <h2
              id="backoffice-related-heading"
              className="font-display text-lg font-bold text-navy"
            >
              Explore agency support and related services
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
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
              <Link
                href="/who-we-support/home-care/"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                <span>Home Care Virtual Assistants</span>
                <ArrowRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/services/insurance-verification-prior-authorizations/"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                <span>Insurance &amp; Authorization Support</span>
                <ArrowRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/services/virtual-medical-receptionist/"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                <span>Virtual Front Desk</span>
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
