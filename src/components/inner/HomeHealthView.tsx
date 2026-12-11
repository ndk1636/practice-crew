import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ClipboardText,
  FileMagnifyingGlass,
  FolderOpen,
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

const HOME_HEALTH_PILLARS = [
  {
    icon: ClipboardText,
    title: "Referral Logging & Checklist Audits",
    detail:
      "Log every incoming referral promptly and verify facesheets and clinical packets against your agency's intake checklist.",
  },
  {
    icon: FileMagnifyingGlass,
    title: "Missing Records & Physician Orders",
    detail:
      "Request missing clinical documentation from referring offices and track unsigned or pending physician orders.",
  },
  {
    icon: FolderOpen,
    title: "EMR Updates & Stalled-Case Flagging",
    detail:
      "Keep your intake tracker and EMR administrative fields current while flagging stalled cases for clinical review.",
  },
] as const;

export function HomeHealthView({ specialty }: { specialty: SpecialtyItem }) {
  return (
    <>
      <FaqJsonLd faqs={specialty.faqs} />
      <Header />

      <main id="main-content" className="flex-1">
        {/* 1. Mint Split Hero — Referral & Intake Focus */}
        <section className="border-b border-border bg-mint py-12 text-navy sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Who We Support", path: "/who-we-support/" },
                { name: "Home Health", path: specialty.href },
              ]}
            />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="border-l-2 border-teal pl-3 text-xs font-bold tracking-[0.14em] text-teal uppercase">
                  Home Health Virtual Assistants
                </p>
                <h1 className="mt-4 font-display text-[2.2rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[3rem]">
                  {specialty.heroPromise}
                </h1>
                <p className="mt-4 text-sm font-semibold text-teal">
                  For {specialty.audience.toLowerCase()}
                </p>
                <p className="mt-3 max-w-xl text-[1.05rem] leading-[1.65] text-slate">
                  {specialty.shortDescription}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingButton
                    location="home_health_hero"
                    className="px-6 py-3.5 text-sm sm:text-base"
                  />
                  <Link
                    href="/who-we-support/"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
                  >
                    Compare Agencies
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl bg-white aspect-[4/3] shadow-sm">
                  <Image
                    src="/photos/home-health-intake.jpg"
                    alt="Home health intake coordinator organizing referral packets at a sunlit desk with laptop screen angled away"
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

        {/* 2. Three Intake & Order Coordination Pillars */}
        <section
          aria-labelledby="hh-pillars-heading"
          className="bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                Intake &amp; Order Support
              </p>
              <h2
                id="hh-pillars-heading"
                className="mt-2 font-display text-[1.85rem] leading-[1.15] font-extrabold text-navy sm:text-[2.15rem]"
              >
                Keep referral packets moving toward clinical admission review
              </h2>
            </div>

            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {HOME_HEALTH_PILLARS.map(({ icon: Icon, title, detail }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-border bg-mint-soft/45 p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-teal shadow-2xs">
                    <Icon size={22} weight="duotone" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Lead Tasks + Vertical Illustrative Scenario Split */}
        <section
          aria-labelledby="hh-scenario-heading"
          className="border-y border-border bg-mint-soft/55 py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  Core Home Health Tasks
                </p>
                <h2
                  id="hh-scenario-heading"
                  className="mt-2 font-display text-[1.75rem] leading-[1.16] font-extrabold text-navy"
                >
                  Daily administrative follow-through
                </h2>
                <ul className="mt-6 space-y-3 text-sm font-medium text-navy">
                  {specialty.leadTasks.map((task) => (
                    <li key={task} className="flex items-start gap-2.5">
                      <Check
                        size={16}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-white p-6 sm:p-8 lg:col-span-7">
                <span className="inline-block rounded-md bg-mint px-2.5 py-1 text-[11px] font-bold tracking-wider text-teal uppercase">
                  Illustrative example
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-navy">
                  {specialty.illustrativeScenario.title}
                </h3>

                <ol className="relative mt-6 space-y-4 before:absolute before:top-4 before:bottom-4 before:left-[15px] before:w-px before:bg-border">
                  {specialty.illustrativeScenario.steps.map((step, i) => (
                    <li key={step} className="relative flex items-start gap-3.5">
                      <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal font-display text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <p className="pt-1 text-sm leading-relaxed text-navy">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-teal/20 bg-mint px-4 py-3 text-xs font-semibold text-navy">
                  <ShieldCheck
                    size={17}
                    weight="duotone"
                    className="mt-0.5 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span>{specialty.illustrativeScenario.ownershipNote}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FAQs */}
        <section
          aria-labelledby="hh-faq-heading"
          className="bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  FAQs
                </p>
                <h2
                  id="hh-faq-heading"
                  className="mt-2 font-display text-[1.75rem] leading-[1.16] font-extrabold text-navy"
                >
                  Home health agency questions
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
              Related services for home health agencies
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
