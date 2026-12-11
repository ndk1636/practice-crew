import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CTABanner } from "@/components/home/CTABanner";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { BookingButton } from "@/components/home/BookingButton";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "About PracticeCrew – PracticeCrew",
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
        <section className="border-b border-border bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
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
                <h1 className="mt-4 font-display text-[2.25rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[3.05rem]">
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
                <div className="overflow-hidden rounded-2xl bg-mint aspect-[4/3] shadow-sm">
                  <Image
                    src="/photos/hero-healthcare-va.jpg"
                    alt="Dedicated healthcare virtual assistant wearing a headset at a bright modern desk with laptop screen angled away"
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

        {/* 2. Core Principles */}
        <section
          aria-labelledby="about-principles-heading"
          className="bg-mint-soft/55 py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  How We Operate
                </p>
                <h2
                  id="about-principles-heading"
                  className="mt-2 font-display text-[1.85rem] leading-[1.15] font-extrabold text-navy sm:text-[2.15rem]"
                >
                  Focused on administrative reliability and clear clinical boundaries
                </h2>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-slate">
                  Medical practices and home-based care agencies lose hours
                  every week to unanswered phones, incomplete referrals, payer
                  follow-ups, and scheduling changes. PracticeCrew pairs your
                  team with a dedicated administrative teammate so your clinical
                  and leadership staff can focus on patient care.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-2xl border border-border bg-white p-6">
                  <h3 className="font-display text-lg font-bold text-navy">
                    Healthcare Specialization
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    Focused strictly on US medical offices, home health intake
                    teams, and home care scheduling operations—not general
                    administrative staffing.
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-white p-6">
                  <h3 className="font-display text-lg font-bold text-navy">
                    Practice-Controlled Workflows
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    Your VA follows your written scripts, checklists, scheduling
                    rules, and approved access permissions.
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-white p-6">
                  <h3 className="font-display text-lg font-bold text-navy">
                    Dedicated Teammate Model
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    Assigned to your practice or agency so they learn your daily
                    cadence, referring partners, and communication standards.
                  </p>
                </div>

                <div className="rounded-2xl border border-teal/25 bg-mint p-6">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal uppercase">
                    <ShieldCheck size={16} weight="duotone" aria-hidden="true" />
                    <span>Clinical Ownership</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">
                    Explicit Escalation Rules
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/85">
                    Clinical triage, admission decisions, medical advice, and
                    care policies always remain with your practice or agency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Who We Serve */}
        <section className="border-t border-border bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <h2 className="font-display text-2xl font-bold text-navy">
              Who PracticeCrew serves
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-border p-6">
                <h3 className="font-display text-lg font-bold text-navy">
                  US Medical Practices
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Front-desk call handling, scheduling, insurance eligibility
                  checks, and back-office support for practice owners and office
                  managers.
                </p>
                <Link
                  href="/services/"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal hover:text-teal-hover"
                >
                  <span>Explore Services</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-xl border border-border p-6">
                <h3 className="font-display text-lg font-bold text-navy">
                  Home Health Agencies
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Referral logging, missing-record requests, physician order
                  follow-ups, and intake coordination for administrators and
                  intake leaders.
                </p>
                <Link
                  href="/who-we-support/home-health/"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal hover:text-teal-hover"
                >
                  <span>Home Health Support</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-xl border border-border p-6">
                <h3 className="font-display text-lg font-bold text-navy">
                  Home Care Agencies
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Caregiver scheduling, call-off coordination, open-shift
                  outreach, and family follow-ups for agency owners and
                  schedulers.
                </p>
                <Link
                  href="/who-we-support/home-care/"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal hover:text-teal-hover"
                >
                  <span>Home Care Support</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2 text-xs text-slate">
              <Check size={15} weight="bold" className="text-teal" aria-hidden="true" />
              <span>
                Want to discuss your specific workflow? Book a 15-minute
                discovery call or send a business inquiry.
              </span>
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
