import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  HouseLine,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { CTABanner } from "@/components/home/CTABanner";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { BookingButton } from "@/components/home/BookingButton";
import { HubVisual } from "@/components/who-we-support/HubVisual";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getServices, getSpecialties } from "@/lib/wp/client";

export const metadata = buildPageMetadata({
  title: "Virtual Assistants for Healthcare Agencies – PracticeCrew",
  description:
    "Compare PracticeCrew virtual assistant support for Home Health Agencies and Home Care Agencies—from referral intake and physician orders to caregiver scheduling.",
  canonicalPath: "/who-we-support/",
});

export default async function WhoWeSupportOverviewPage() {
  const [specialties, services] = await Promise.all([
    getSpecialties(),
    getServices(),
  ]);

  const homeHealth = specialties[0];
  const homeCare = specialties[1];

  return (
    <>
      <Header />

      <main id="main-content" className="flex-1">
        {/* Hub Hero */}
        <section className="border-b border-border bg-gradient-to-b from-white to-mint-soft/55 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Who We Support", path: "/who-we-support/" },
              ]}
            />

            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold tracking-[0.14em] text-teal uppercase">
                  Who We Support
                </p>
                <h1 className="mt-3 font-display text-[2.25rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[3.1rem]">
                  Virtual assistants tailored to Home Health and Home Care
                </h1>
                <p className="mt-5 max-w-2xl text-[1.0625rem] leading-[1.65] text-slate">
                  Home health and home care teams face very different daily
                  bottlenecks. Explore both agency workflows below to see how a
                  dedicated PracticeCrew VA supports your staff.
                </p>
                <div className="mt-7">
                  <BookingButton
                    location="who_we_support_hub_hero"
                    className="px-6 py-3.5"
                  />
                </div>
              </div>
              <div className="lg:col-span-5">
                <HubVisual />
              </div>
            </div>
          </div>
        </section>

        {/* Side-by-Side Agency Comparison */}
        <section
          aria-labelledby="agency-compare-heading"
          className="bg-white py-14 sm:py-18 lg:py-20"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <h2 id="agency-compare-heading" className="sr-only">
              Compare Home Health and Home Care agency support
            </h2>

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Home Health Card (Mint) */}
              <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-teal/20 bg-mint transition-shadow duration-300 hover:shadow-lg">
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src="/photos/home-health-intake.jpg"
                      alt="Home health intake coordinator organizing referral packets at a sunlit desk"
                      width={1200}
                      height={900}
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="p-7 sm:p-8">
                    <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-teal uppercase">
                      <HouseLine size={18} weight="duotone" aria-hidden="true" />
                      <span>Home Health Agencies</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-navy">
                      {homeHealth.heroPromise}
                    </h3>
                    <p className="mt-2 text-sm text-slate">
                      For {homeHealth.audience.toLowerCase()}.
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-teal/15 pt-5 text-sm text-navy">
                      {homeHealth.leadTasks.map((task) => (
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
                </div>

                <div className="border-t border-teal/15 px-7 py-5 sm:px-8">
                  <Link
                    href={homeHealth.href}
                    className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-teal hover:text-teal-hover"
                  >
                    <span>Explore Home Health Virtual Assistants</span>
                    <ArrowRight
                      size={15}
                      weight="bold"
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>

              {/* Home Care Card (Navy) */}
              <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-navy bg-navy text-white transition-shadow duration-300 hover:shadow-lg">
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src="/photos/home-care-scheduling.jpg"
                      alt="Home care scheduling coordinator wearing a headset at a sunlit oak desk"
                      width={1200}
                      height={900}
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="p-7 sm:p-8">
                    <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-[#7CE0DB] uppercase">
                      <UsersThree size={18} weight="duotone" aria-hidden="true" />
                      <span>Home Care Agencies</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">
                      {homeCare.heroPromise}
                    </h3>
                    <p className="mt-2 text-sm text-white/80">
                      For {homeCare.audience.toLowerCase()}.
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/15 pt-5 text-sm text-white/90">
                      {homeCare.leadTasks.map((task) => (
                        <li key={task} className="flex items-start gap-2.5">
                          <Check
                            size={16}
                            weight="bold"
                            className="mt-0.5 shrink-0 text-[#7CE0DB]"
                            aria-hidden="true"
                          />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-white/15 px-7 py-5 sm:px-8">
                  <Link
                    href={homeCare.href}
                    className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#7CE0DB] hover:text-white"
                  >
                    <span>Explore Home Care Virtual Assistants</span>
                    <ArrowRight
                      size={15}
                      weight="bold"
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Buyer Decision Comparison Table */}
        <section
          aria-labelledby="agency-decision-heading"
          className="border-t border-border bg-white py-12"
        >
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <h2
              id="agency-decision-heading"
              className="font-display text-2xl font-bold text-navy"
            >
              Which agency workflow matches your team?
            </h2>
            <div className="mt-6 overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-border bg-mint-soft text-xs font-bold tracking-wider text-navy uppercase">
                  <tr>
                    <th scope="col" className="px-5 py-3.5">Agency Type</th>
                    <th scope="col" className="px-5 py-3.5">Primary Focus</th>
                    <th scope="col" className="px-5 py-3.5">Agency Retains</th>
                    <th scope="col" className="px-5 py-3.5">Explore</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-white">
                  <tr className="hover:bg-mint-soft/40">
                    <td className="px-5 py-4 font-display font-bold text-navy">
                      Home Health Agencies
                    </td>
                    <td className="px-5 py-4 text-slate">
                      Referral logging, missing records, physician orders, EMR updates
                    </td>
                    <td className="px-5 py-4 text-slate">
                      Admission decisions &amp; clinical oversight
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href="/who-we-support/home-health/"
                        className="inline-block py-1.5 font-semibold text-teal hover:text-teal-hover"
                      >
                        Home Health
                      </Link>
                    </td>
                  </tr>
                  <tr className="hover:bg-mint-soft/40">
                    <td className="px-5 py-4 font-display font-bold text-navy">
                      Home Care Agencies
                    </td>
                    <td className="px-5 py-4 text-slate">
                      Caregiver scheduling, call-offs, open shifts, family inquiries
                    </td>
                    <td className="px-5 py-4 text-slate">
                      Schedule rules &amp; caregiver matching policies
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href="/who-we-support/home-care/"
                        className="inline-block py-1.5 font-semibold text-teal hover:text-teal-hover"
                      >
                        Home Care
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Cross-Link to Core Services */}
        <section className="border-t border-border bg-mint-soft/50 py-12">
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <h2 className="font-display text-lg font-bold text-navy">
              Explore services across medical practices and agencies
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={s.href}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
                >
                  <span>{s.navLabel}</span>
                </Link>
              ))}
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
