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
import type { SpecialtyItem } from "@/lib/wp/types";

export function SpecialtyDetailTemplate({
  specialty,
}: {
  specialty: SpecialtyItem;
}) {
  const isHomeCare = specialty.slug === "home-care";
  const imageSrc = isHomeCare
    ? "/photos/home-care-scheduling.jpg"
    : "/photos/home-health-intake.jpg";
  const imageAlt = isHomeCare
    ? "Home care scheduling coordinator wearing a headset and taking notes at a warm oak desk"
    : "Home health intake coordinator organizing referral packets at a sunlit desk with laptop screen angled away";

  return (
    <>
      <FaqJsonLd faqs={specialty.faqs} />
      <Header />

      <main id="main-content" className="flex-1">
        {/* 1. Differentiated Hero (Mint for Home Health, Deep Navy for Home Care) */}
        <section
          className={
            isHomeCare
              ? "bg-navy py-12 text-white sm:py-16 lg:py-20"
              : "border-b border-border bg-mint py-12 text-navy sm:py-16 lg:py-20"
          }
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              dark={isHomeCare}
              items={[
                { name: "Home", path: "/" },
                { name: "Who We Support", path: "/who-we-support/" },
                { name: specialty.eyebrow, path: specialty.href },
              ]}
            />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p
                  className={
                    isHomeCare
                      ? "text-xs font-bold tracking-[0.14em] text-[#7CE0DB] uppercase"
                      : "text-xs font-bold tracking-[0.14em] text-teal uppercase"
                  }
                >
                  {specialty.eyebrow} Virtual Assistants
                </p>

                <h1
                  className={
                    isHomeCare
                      ? "mt-3 font-display text-[2.2rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-white sm:text-[2.95rem]"
                      : "mt-3 font-display text-[2.2rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-navy sm:text-[2.95rem]"
                  }
                >
                  {specialty.heroPromise}
                </h1>

                <p
                  className={
                    isHomeCare
                      ? "mt-4 text-sm font-semibold text-[#7CE0DB]"
                      : "mt-4 text-sm font-semibold text-teal"
                  }
                >
                  Built for {specialty.audience.toLowerCase()}
                </p>

                <p
                  className={
                    isHomeCare
                      ? "mt-4 max-w-xl text-[1.03rem] leading-[1.65] text-white/85"
                      : "mt-4 max-w-xl text-[1.03rem] leading-[1.65] text-slate"
                  }
                >
                  {specialty.shortDescription}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingButton
                    location={`specialty_${specialty.slug}_hero`}
                    variant={isHomeCare ? "inverted" : "primary"}
                    className="px-6 py-3.5 text-sm sm:text-base"
                  />
                  <Link
                    href="/who-we-support/"
                    className={
                      isHomeCare
                        ? "inline-flex min-h-[44px] items-center rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
                        : "inline-flex min-h-[44px] items-center rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
                    }
                  >
                    Compare Agencies
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl bg-white aspect-[4/3] shadow-md">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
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

        {/* 2. Lead Tasks + Caregiver Scheduling Highlight for Home Care */}
        <section
          aria-labelledby="agency-tasks-heading"
          className="bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  Core Agency Support
                </p>
                <h2
                  id="agency-tasks-heading"
                  className="mt-2 font-display text-[1.85rem] leading-[1.15] font-extrabold tracking-[-0.02em] text-navy"
                >
                  {isHomeCare
                    ? "Caregiver scheduling & daily coordination"
                    : "Referral intake, records & order follow-up"}
                </h2>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">
                  {isHomeCare
                    ? "Keep caregiver schedules confirmed, respond to last-minute call-offs under your rules, and keep families updated promptly."
                    : "Keep incoming referrals moving from initial receipt through missing-record follow-up and clinical review."}
                </p>
              </div>

              <div className="lg:col-span-7">
                <ul className="divide-y divide-border border-y border-border">
                  {specialty.leadTasks.map((task) => (
                    <li
                      key={task}
                      className="flex items-start gap-3 py-4 text-[0.95rem] font-medium text-navy"
                    >
                      <Check
                        size={17}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Illustrative Scenario */}
        <section
          aria-labelledby="scenario-heading"
          className="border-y border-border bg-mint-soft/60 py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <span className="inline-block rounded-md border border-teal/20 bg-white px-2.5 py-1 text-[11px] font-bold tracking-wider text-teal uppercase">
              Illustrative example
            </span>
            <h2
              id="scenario-heading"
              className="mt-3 font-display text-[1.8rem] leading-[1.16] font-extrabold text-navy"
            >
              {specialty.illustrativeScenario.title}
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-4">
              {specialty.illustrativeScenario.steps.map((step, i) => (
                <div
                  key={step}
                  className="rounded-xl border border-border bg-white p-5"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-teal font-display text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="mt-3.5 text-sm leading-relaxed text-navy">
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

        {/* 4. Specialty FAQs */}
        <section
          aria-labelledby="specialty-faq-heading"
          className="bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  FAQs
                </p>
                <h2
                  id="specialty-faq-heading"
                  className="mt-2 font-display text-[1.75rem] leading-[1.16] font-extrabold text-navy"
                >
                  Questions from {specialty.eyebrow.toLowerCase()} leaders
                </h2>
              </div>
              <div className="lg:col-span-8">
                <InnerFaqList items={specialty.faqs} />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Related Services */}
        <section
          aria-labelledby="specialty-related-heading"
          className="border-t border-border bg-mint-soft/50 py-12"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <h2
              id="specialty-related-heading"
              className="font-display text-lg font-bold text-navy"
            >
              Related services for {specialty.name}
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
