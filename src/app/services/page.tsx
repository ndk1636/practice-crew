import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CTABanner } from "@/components/home/CTABanner";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { BookingButton } from "@/components/home/BookingButton";
import { ServiceIcon } from "@/components/icons/ServiceIcons";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ServiceCatalogJsonLd } from "@/lib/seo/json-ld";
import { getServices } from "@/lib/wp/client";

export const metadata = buildPageMetadata({
  title: "Healthcare Virtual Assistant Services – PracticeCrew",
  description:
    "Explore dedicated healthcare virtual assistant services for patient calls, intake and referrals, insurance verification, prior authorizations, and medical back-office support.",
  canonicalPath: "/services/",
});

export default async function ServicesOverviewPage() {
  const services = await getServices();

  return (
    <>
      <ServiceCatalogJsonLd services={services} />
      <Header />

      <main id="main-content" className="flex-1">
        {/* Hub Hero */}
        <section className="border-b border-border bg-gradient-to-b from-white to-mint-soft/55 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services/" },
              ]}
            />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="border-l-2 border-teal pl-3 text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
                  PracticeCrew Services
                </p>
                <h1 className="mt-4 font-display text-[2.25rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[3.05rem]">
                  Healthcare virtual assistant services built around daily clinic queues
                </h1>
                <p className="mt-5 max-w-2xl text-[1.0625rem] leading-[1.65] text-slate">
                  Delegate front-desk calls, referral intake, eligibility and
                  prior authorization follow-up, or routine back-office tasks—while
                  your team retains full clinical control.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingButton
                    location="services_hub_hero"
                    className="px-6 py-3.5 text-sm sm:text-base"
                  />
                  <Link
                    href="/who-we-support/"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
                  >
                    Who We Support
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl bg-white aspect-[4/3] shadow-sm">
                  <Image
                    src="/photos/hero-healthcare-va.jpg"
                    alt="Dedicated healthcare virtual assistant wearing a headset at a bright modern desk with laptop screen angled away"
                    width={1200}
                    height={900}
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Core Services Detailed Grid */}
        <section
          aria-labelledby="services-list-heading"
          className="bg-white py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <h2 id="services-list-heading" className="sr-only">
              Four core healthcare virtual assistant services
            </h2>

            <div className="grid gap-8 md:grid-cols-2">
              {services.map((service, idx) => (
                <article
                  key={service.slug}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-white p-7 transition-colors hover:border-teal/40 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-mint">
                        <ServiceIcon iconKey={service.iconKey} />
                      </span>
                      <span className="font-display text-xs font-bold tracking-wider text-teal uppercase">
                        0{idx + 1} &bull; Core Role
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold text-navy">
                      {service.navLabel}
                    </h3>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-slate">
                      {service.valueProposition}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-sm text-navy">
                      {service.tasks.map((task) => (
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

                  <div className="mt-7 border-t border-border pt-5">
                    <Link
                      href={service.href}
                      className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-teal transition-colors hover:text-teal-hover"
                    >
                      <span>Explore {service.navLabel}</span>
                      <ArrowRight
                        size={15}
                        weight="bold"
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Comparison Matrix */}
        <section
          aria-labelledby="compare-services-heading"
          className="border-t border-border bg-white py-14"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <h2
              id="compare-services-heading"
              className="font-display text-2xl font-bold text-navy"
            >
              Compare our four core service areas
            </h2>
            <div className="mt-6 overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="border-b border-border bg-mint-soft text-xs font-bold tracking-wider text-navy uppercase">
                  <tr>
                    <th scope="col" className="px-5 py-3.5">Service</th>
                    <th scope="col" className="px-5 py-3.5">Primary Queue</th>
                    <th scope="col" className="px-5 py-3.5">Practice Retains</th>
                    <th scope="col" className="px-5 py-3.5">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-white">
                  {services.map((s) => (
                    <tr key={s.slug} className="hover:bg-mint-soft/40">
                      <td className="px-5 py-4 font-display font-bold text-navy">
                        {s.navLabel}
                      </td>
                      <td className="px-5 py-4 text-slate">
                        {s.shortDescription}
                      </td>
                      <td className="px-5 py-4 text-slate">
                        Clinical &amp; policy decisions
                      </td>
                      <td className="px-5 py-4">
                        <Link
                          href={s.href}
                          className="font-semibold text-teal hover:text-teal-hover"
                        >
                          View role
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Cross-Link to Home Health, Home Care & Who We Support */}
        <section className="border-t border-border bg-mint-soft/55 py-12">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
            <h2 className="font-display text-xl font-bold text-navy">
              Looking for Home Health or Home Care support?
            </h2>
            <p className="mt-1 text-sm text-slate">
              See how we align intake, physician order follow-up, and caregiver
              scheduling for home-based care agencies.
            </p>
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
                href="/who-we-support/"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal"
              >
                <span>Compare Agencies</span>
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
