import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowsLeftRight,
  Check,
  ClipboardText,
  FileMagnifyingGlass,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CTABanner } from "@/components/home/CTABanner";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { BookingButton } from "@/components/home/BookingButton";
import { IntakeHero, IntakeScene } from "@/components/service-pages/IntakeVisuals";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { ServiceFaq } from "@/components/service-pages/ServiceFaq";
import { WorkflowStepper } from "@/components/service-pages/WorkflowStepper";
import { FaqJsonLd, ServiceJsonLd } from "@/lib/seo/json-ld";
import type { ServiceItem } from "@/lib/wp/types";

const INTAKE_PILLARS = [
  {
    icon: ClipboardText,
    title: "Referral Logging & Tracking",
    description:
      "Every incoming referral is captured promptly and logged in your intake tracker so nothing sits unnoticed in a queue.",
    bullets: [
      "Log new referrals from designated intake queues",
      "Track referral source, receipt timestamp, and packet status",
    ],
  },
  {
    icon: FileMagnifyingGlass,
    title: "Missing-Document Requests & Follow-Ups",
    description:
      "Audit every packet against your checklist and follow up with referring offices before missing records stall care.",
    bullets: [
      "Check facesheets, clinical notes, and physician orders",
      "Send structured record requests and log follow-up outreach",
    ],
  },
  {
    icon: ArrowsLeftRight,
    title: "Status Updates & Office Coordination",
    description:
      "Keep referring coordinators informed with timely administrative status updates while flagging blockers for your team.",
    bullets: [
      "Confirm receipt with referring offices using approved templates",
      "Escalate stalled packets or missing orders to your intake lead",
    ],
  },
] as const;

export function IntakeReferralsView({ service }: { service: ServiceItem }) {
  return (
    <>
      <FaqJsonLd faqs={service.faqs} />
      <ServiceJsonLd service={service} />
      <Header />

      <main id="main-content" className="flex-1">
        {/* 1. Distinctive Hero with Referral/Intake Coordinator Photography */}
        <section className="border-b border-border bg-gradient-to-br from-white via-[#F6FBFA] to-mint/75 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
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
                  Referral &amp; Onboarding Support
                </p>

                <h1 className="mt-4 font-display text-[2.25rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[3rem]">
                  {service.h1}
                </h1>

                <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.65] text-slate">
                  {service.valueProposition}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingButton
                    location="service_intake_hero"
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
                <IntakeHero />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Three Core Operational Pillars */}
        <section
          aria-labelledby="intake-pillars-heading"
          className="bg-white py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                What Your Intake VA Handles
              </p>
              <h2
                id="intake-pillars-heading"
                className="mt-2 font-display text-[1.85rem] leading-[1.15] font-extrabold tracking-[-0.025em] text-navy sm:text-[2.2rem]"
              >
                Consistent follow-through from referral receipt to complete packet
              </h2>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {INTAKE_PILLARS.map(({ icon: Icon, title, description, bullets }) => (
                <article
                  key={title}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-white p-6 sm:p-7"
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-teal">
                      <Icon size={22} weight="duotone" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-navy">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate">
                      {description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm text-navy">
                    {bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <Check
                          size={15}
                          weight="bold"
                          className="mt-0.5 shrink-0 text-teal"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Realistic Illustrative Workflow (Split Editorial Timeline) */}
        <section
          aria-labelledby="intake-workflow-heading"
          className="border-y border-border bg-mint py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div>
              <div className="max-w-2xl">
                <span className="inline-block rounded-md bg-white px-2.5 py-1 text-[11px] font-bold tracking-wider text-teal uppercase">
                  Illustrative example
                </span>
                <h2
                  id="intake-workflow-heading"
                  className="mt-3 font-display text-[1.85rem] leading-[1.15] font-extrabold tracking-[-0.025em] text-navy sm:text-[2.15rem]"
                >
                  How a referral moves from receipt to intake-ready
                </h2>
                <p className="mt-3.5 text-[0.95rem] leading-relaxed text-slate">
                  Every step follows your practice or agency&apos;s written
                  intake checklist and escalation rules—keeping clinical
                  leadership focused on admission review rather than chasing
                  missing paperwork.
                </p>
              </div>

              <div className="mt-10">
                <WorkflowStepper steps={service.workflow} scene={IntakeScene} />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Clinical & Admission Ownership (Dark Navy Band) */}
        <section
          aria-labelledby="intake-ownership-heading"
          className="bg-navy py-14 text-white sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#7CE0DB] uppercase">
                  <ShieldCheck size={17} weight="duotone" aria-hidden="true" />
                  <span>Clinical &amp; Admission Control</span>
                </div>
                <h2
                  id="intake-ownership-heading"
                  className="mt-2 font-display text-[1.8rem] leading-[1.16] font-bold text-white sm:text-[2.1rem]"
                >
                  Your practice retains all clinical and admission decisions
                </h2>
                <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-white/80">
                  {service.escalationBoundary}
                </p>
              </div>

              </div>
          </div>
        </section>

        {/* 5. FAQs */}
        <section
          aria-labelledby="intake-faq-heading"
          className="bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  FAQs
                </p>
                <h2
                  id="intake-faq-heading"
                  className="mt-2 font-display text-[1.75rem] leading-[1.16] font-extrabold text-navy"
                >
                  Common questions about intake &amp; referral support
                </h2>
              </div>
              <div className="lg:col-span-8">
                <ServiceFaq items={service.faqs} idPrefix="in" />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Related Links: Home Health & Insurance & Authorization Support */}
        <section
          aria-labelledby="intake-related-heading"
          className="border-t border-border bg-mint-soft/55 py-12"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <h2
              id="intake-related-heading"
              className="font-display text-lg font-bold text-navy"
            >
              Connected services and agency support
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

        <div className="pt-12">
          <CTABanner />
        </div>
      </main>

      <Footer />
      <StickyMobileCTA />
    </>
  );
}
