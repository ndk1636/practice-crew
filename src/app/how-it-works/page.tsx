import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarBlank,
  Check,
  RocketLaunch,
  ShieldCheck,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CTABanner } from "@/components/home/CTABanner";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { BookingButton } from "@/components/home/BookingButton";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "How to Hire a Healthcare Virtual Assistant – PracticeCrew",
  description:
    "See how PracticeCrew's three-step hiring process works: Discovery Call, Matched Candidate Review, and Introduction & Launch under your practice's workflows.",
  canonicalPath: "/how-it-works/",
});

const HIRING_STAGES = [
  {
    number: "01",
    icon: CalendarBlank,
    title: "Discovery Call",
    summary:
      "We start with a focused 15-minute discovery call to understand your daily administrative bottlenecks—whether patient calls, referral logging, eligibility checks, caregiver scheduling, or back-office queues.",
    whatHappens: [
      "Review the primary administrative tasks you want to delegate",
      "Clarify your practice or agency type and daily workflow rules",
      "Identify escalation boundaries between admin work and clinical decisions",
    ],
    practiceRole:
      "Share your highest-friction queues, coverage hours, and written protocols.",
  },
  {
    number: "02",
    icon: UsersThree,
    title: "Matched Candidate Review",
    summary:
      "PracticeCrew aligns candidate experience to your healthcare specialty and administrative scope so your team can review and select your dedicated virtual assistant.",
    whatHappens: [
      "Review candidate background aligned to your front-desk, intake, or agency needs",
      "Meet candidates and evaluate communication style and workflow fit",
      "Confirm your selected teammate before onboarding begins",
    ],
    practiceRole:
      "Interview matched candidates and confirm the right fit for your team.",
  },
  {
    number: "03",
    icon: RocketLaunch,
    title: "Introduction & Launch",
    summary:
      "Once selected, your VA is introduced to your team and aligned to your written SOPs, approved system access permissions, and daily communication cadence.",
    whatHappens: [
      "Introduce your VA to key office, intake, or scheduling leads",
      "Establish role-based access permissions and daily task-tracking habits",
      "Launch day-to-day administrative execution with clear escalation paths",
    ],
    practiceRole:
      "Provide approved SOPs, scripts, and designated system access permissions.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <Header />

      <main id="main-content" className="flex-1">
        {/* 1. Mint Split Hero */}
        <section className="border-b border-border bg-mint py-12 text-navy sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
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
                <div className="overflow-hidden rounded-2xl bg-white aspect-[4/3] shadow-sm">
                  <Image
                    src="/photos/why-practicecrew-team.jpg"
                    alt="Healthcare virtual assistant wearing a headset working at a bright modern office desk"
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

        {/* 2. Three-Stage Detailed Hiring Journey */}
        <section
          aria-labelledby="stages-heading"
          className="bg-white py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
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

            <div className="mt-10 space-y-6">
              {HIRING_STAGES.map(({ number, icon: Icon, title, summary, whatHappens, practiceRole }) => (
                <article
                  key={number}
                  className="grid gap-6 rounded-2xl border border-border bg-white p-6 sm:p-8 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-teal">
                        <Icon size={22} weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-extrabold text-teal">
                        Stage {number}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-navy">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate">
                      {summary}
                    </p>
                  </div>

                  <div className="border-t border-border pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                    <h4 className="text-xs font-bold tracking-wider text-navy uppercase">
                      What Happens in This Stage
                    </h4>
                    <ul className="mt-3.5 space-y-2.5 text-sm text-navy">
                      {whatHappens.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            size={16}
                            weight="bold"
                            className="mt-0.5 shrink-0 text-teal"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 rounded-xl bg-mint-soft px-4 py-3 text-xs leading-relaxed text-navy">
                      <span className="font-bold">Your team&apos;s role: </span>
                      {practiceRole}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Expectations & Clinical Control (Navy Band) */}
        <section className="bg-navy py-14 text-white sm:py-16">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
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
          </div>
        </section>

        <CTABanner />
      </main>

      <Footer />
      <StickyMobileCTA />
    </>
  );
}
