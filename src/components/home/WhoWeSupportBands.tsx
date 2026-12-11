import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, HouseLine, UsersThree } from "@phosphor-icons/react/dist/ssr";
import { AUDIENCE_TABS } from "@/lib/home-content";

export function WhoWeSupportBands() {
  const homeHealth = AUDIENCE_TABS[0];
  const homeCare = AUDIENCE_TABS[1];

  return (
    <section
      aria-labelledby="who-we-support-heading"
      className="bg-white py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
              Who We Support
            </p>
            <h2
              id="who-we-support-heading"
              className="mt-2 font-display text-[1.9rem] leading-[1.15] font-extrabold tracking-[-0.025em] text-navy sm:text-[2.25rem]"
            >
              Support designed for home health and home care
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[0.95rem] leading-relaxed text-slate lg:ml-auto lg:max-w-md">
              Two distinct agency workflows—dedicated administrative help shaped
              around referrals and admissions, or caregiver scheduling and
              family follow-up.
            </p>
          </div>
        </div>

        {/* Differentiated Side-by-Side Split Cards: Mint (Home Health) vs Navy (Home Care) */}
        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          {/* Home Health Agencies — Soft Mint Surface, Photo Left */}
          <article className="grid overflow-hidden rounded-2xl border border-teal/20 bg-mint sm:grid-cols-12">
            <div className="relative aspect-[4/3] sm:col-span-5 sm:aspect-auto sm:min-h-[300px]">
              <Image
                src="/photos/home-health-intake.jpg"
                alt="Home health intake coordinator organizing referral packets at a sunlit desk with laptop screen angled away"
                width={1200}
                height={900}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:col-span-7">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-teal shadow-2xs">
                    <HouseLine size={19} weight="duotone" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-bold tracking-[0.1em] text-teal-hover uppercase">
                    Intake &amp; Orders
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-xl font-bold text-navy">
                  {homeHealth.heading}
                </h3>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-slate">
                  {homeHealth.promise}
                </p>

                <ul className="mt-4 space-y-2 text-[0.85rem] text-navy">
                  {homeHealth.tasks.slice(0, 4).map((task) => (
                    <li key={task} className="flex items-start gap-2">
                      <Check
                        size={15}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-teal/15 pt-4">
                <Link
                  href={homeHealth.href}
                  className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-teal transition-colors hover:text-teal-hover"
                >
                  <span>Learn more about Home Health</span>
                  <ArrowRight
                    size={15}
                    weight="bold"
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </article>

          {/* Home Care Agencies — Deep Navy Surface, Reversed Photo Right */}
          <article className="grid overflow-hidden rounded-2xl border border-navy bg-navy text-white sm:grid-cols-12">
            <div className="order-2 flex flex-col justify-between p-6 sm:order-1 sm:col-span-7">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#7CE0DB]">
                    <UsersThree size={19} weight="duotone" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-bold tracking-[0.1em] text-[#7CE0DB] uppercase">
                    Caregiver Scheduling
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-xl font-bold text-white">
                  {homeCare.heading}
                </h3>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-white/80">
                  {homeCare.promise}
                </p>

                <ul className="mt-4 space-y-2 text-[0.85rem] text-white/90">
                  {homeCare.tasks.slice(0, 4).map((task) => (
                    <li key={task} className="flex items-start gap-2">
                      <Check
                        size={15}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-[#7CE0DB]"
                        aria-hidden="true"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-white/15 pt-4">
                <Link
                  href={homeCare.href}
                  className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#7CE0DB] transition-colors hover:text-white"
                >
                  <span>Learn more about Home Care</span>
                  <ArrowRight
                    size={15}
                    weight="bold"
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>

            <div className="relative order-1 aspect-[4/3] sm:order-2 sm:col-span-5 sm:aspect-auto sm:min-h-[300px]">
              <Image
                src="/photos/home-care-scheduling.jpg"
                alt="Home care scheduling coordinator wearing a headset and taking notes at a warm oak desk"
                width={1200}
                height={900}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
