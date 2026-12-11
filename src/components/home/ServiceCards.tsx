import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  PhoneCall,
  ShieldCheck,
  Stack,
} from "@phosphor-icons/react/dist/ssr";
import { HOME_SERVICE_CARDS } from "@/lib/home-content";

const SERVICE_ICON_MAP = {
  "front-desk": PhoneCall,
  intake: FileText,
  insurance: ShieldCheck,
  "back-office": Stack,
} as const;

export function ServiceCards() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-bold tracking-[0.14em] text-teal uppercase">
              Our Services
            </p>
            <h2
              id="services-heading"
              className="mt-2 font-display text-[1.9rem] leading-[1.15] font-extrabold tracking-[-0.025em] text-navy sm:text-[2.3rem]"
            >
              Virtual support for your practice operations
            </h2>
          </div>
          <div className="lg:col-span-6 lg:text-right">
            <p className="text-[0.95rem] leading-relaxed text-slate lg:ml-auto lg:max-w-sm lg:text-left">
              Reliable, day-to-day administrative support so your in-house team
              can stay focused on patient care.
            </p>
            <Link
              href="/services/"
              className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-hover lg:ml-auto lg:flex lg:max-w-sm"
            >
              Compare all four services
              <ArrowRight size={14} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Refined 4-Column Horizontal Service Cards (Mint lead card + Crisp white siblings) */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_SERVICE_CARDS.map((service, idx) => {
            const Icon = SERVICE_ICON_MAP[service.iconKey] ?? PhoneCall;
            const isLead = idx === 0;

            return (
              <Link
                key={service.slug}
                href={service.href}
                className={
                  isLead
                    ? "group flex flex-col justify-between rounded-2xl border border-teal/20 bg-mint p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/45 hover:shadow-[0_14px_30px_-14px_rgba(16,41,67,0.14)]"
                    : "group flex flex-col justify-between rounded-2xl border border-border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-[0_14px_30px_-14px_rgba(16,41,67,0.12)]"
                }
              >
                <div>
                  <span
                    className={
                      isLead
                        ? "inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-teal shadow-2xs"
                        : "inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-teal"
                    }
                  >
                    <Icon size={22} weight="duotone" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 font-display text-[1.15rem] leading-snug font-bold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[0.875rem] leading-relaxed text-slate">
                    {service.valueProp}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between pt-2">
                  <span className="sr-only">{service.exploreLabel}</span>
                  <span
                    className={
                      isLead
                        ? "ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy transition-colors duration-150 group-hover:bg-teal group-hover:text-white"
                        : "ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-mint-soft text-navy transition-colors duration-150 group-hover:border-teal group-hover:bg-teal group-hover:text-white"
                    }
                  >
                    <ArrowRight size={15} weight="bold" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
