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
import { ServiceIcon } from "@/components/icons/ServiceIcons";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { InnerFaqList } from "@/components/inner/InnerFaqList";
import { FaqJsonLd } from "@/lib/seo/json-ld";
import type { ServiceItem } from "@/lib/wp/types";

export function ServiceDetailTemplate({ service }: { service: ServiceItem }) {
  return (
    <>
      <FaqJsonLd faqs={service.faqs} />
      <Header />

      <main id="main-content" className="flex-1">
        {/* 1. Hero Section */}
        <section className="border-b border-border bg-gradient-to-b from-white to-mint-soft/45 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services/" },
                { name: service.navLabel, path: service.href },
              ]}
            />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-mint">
                    <ServiceIcon iconKey={service.iconKey} className="h-6 w-6" />
                  </span>
                  <span className="text-xs font-bold tracking-[0.14em] text-teal uppercase">
                    Dedicated Service
                  </span>
                </div>

                <h1 className="mt-4 font-display text-[2.2rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-navy sm:text-[2.9rem]">
                  {service.h1}
                </h1>

                <p className="mt-5 max-w-2xl text-[1.0625rem] leading-[1.65] text-slate">
                  {service.valueProposition}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingButton
                    location={`service_${service.slug}_hero`}
                    className="px-6 py-3.5 text-sm sm:text-base"
                  />
                  <Link
                    href="/services/"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
                  >
                    <span>All Services</span>
                  </Link>
                </div>
              </div>

              {/* Right: Editorial Photography for Virtual Medical Receptionist or Role Scope Summary */}
              <div className="lg:col-span-5">
                {service.slug === "virtual-medical-receptionist" ? (
                  <div className="overflow-hidden rounded-2xl bg-mint aspect-[4/3] shadow-sm">
                    <Image
                      src="/photos/front-desk-receptionist.jpg"
                      alt="Virtual medical receptionist wearing a headset at a bright practice desk with monitor angled away"
                      width={1200}
                      height={900}
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl border border-border bg-white p-6 shadow-xs sm:p-7">
                    <p className="text-[11px] font-bold tracking-[0.12em] text-teal uppercase">
                      At a Glance
                    </p>
                    <h2 className="mt-1.5 font-display text-lg font-bold text-navy">
                      What this role covers
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {service.shortDescription}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm text-navy">
                      {service.tasks.slice(0, 3).map((t) => (
                        <li key={t} className="flex items-start gap-2.5">
                          <Check
                            size={16}
                            weight="bold"
                            className="mt-0.5 shrink-0 text-teal"
                            aria-hidden="true"
                          />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Administrative Tasks */}
        <section
          aria-labelledby="tasks-heading"
          className="bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                Day-to-Day Execution
              </p>
              <h2
                id="tasks-heading"
                className="mt-2 font-display text-[1.8rem] leading-[1.16] font-extrabold tracking-[-0.02em] text-navy sm:text-[2.1rem]"
              >
                Core tasks handled by your VA
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {service.tasks.map((task, idx) => (
                <div
                  key={task}
                  className="flex items-start gap-4 rounded-xl border border-border bg-mint-soft/45 p-5 sm:p-6"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white font-display text-xs font-bold text-teal shadow-2xs ring-1 ring-border">
                    0{idx + 1}
                  </span>
                  <p className="text-[0.95rem] leading-relaxed font-medium text-navy">
                    {task}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Illustrative Workflow Example */}
        <section
          aria-labelledby="workflow-heading"
          className="border-y border-border bg-mint py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-block rounded-md bg-white px-2.5 py-1 text-[11px] font-bold tracking-wider text-teal uppercase">
                  Illustrative example
                </span>
                <h2
                  id="workflow-heading"
                  className="mt-3 font-display text-[1.8rem] leading-[1.16] font-extrabold tracking-[-0.02em] text-navy sm:text-[2.1rem]"
                >
                  {service.workflowTitle}
                </h2>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-4">
              {service.workflow.map((step) => (
                <div
                  key={step.step}
                  className="flex flex-col justify-between rounded-xl border border-teal/15 bg-white p-5 shadow-2xs"
                >
                  <div>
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
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Escalation Boundary */}
        <section
          aria-labelledby="boundary-heading"
          className="bg-white py-14 sm:py-16"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="rounded-2xl bg-navy p-7 text-white sm:p-10">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#7CE0DB] uppercase">
                    <ShieldCheck size={17} weight="duotone" aria-hidden="true" />
                    <span>Escalation Boundary</span>
                  </div>
                  <h2
                    id="boundary-heading"
                    className="mt-2 font-display text-xl font-bold text-white sm:text-2xl"
                  >
                    Clear clinical and operational ownership
                  </h2>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-white/85">
                    {service.escalationBoundary}
                  </p>
                </div>

                <BookingButton
                  location={`service_${service.slug}_boundary`}
                  variant="inverted"
                  className="shrink-0 px-6 py-3"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Service FAQs */}
        <section
          aria-labelledby="service-faq-heading"
          className="border-t border-border bg-white py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  FAQs
                </p>
                <h2
                  id="service-faq-heading"
                  className="mt-2 font-display text-[1.75rem] leading-[1.16] font-extrabold text-navy"
                >
                  Common questions about {service.navLabel}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <InnerFaqList items={service.faqs} />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Related Pages */}
        <section
          aria-labelledby="related-heading"
          className="border-t border-border bg-mint-soft/50 py-12"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <h2
              id="related-heading"
              className="font-display text-lg font-bold text-navy"
            >
              Related services and agency support
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {service.relatedLinks.map((rel) => (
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
                href="/who-we-support/"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                <span>Who We Support</span>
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
