import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
import { ServiceIcon } from "@/components/icons/ServiceIcons";
import type { ServiceItem } from "@/lib/wp/types";

function ServiceMicroPreview({ slug }: { slug: string }) {
  if (slug === "virtual-medical-receptionist") {
    return (
      <div className="mt-5 rounded-lg border border-border bg-mint-soft/60 p-3.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-navy">
          <span>Call Routing Flow</span>
          <span className="text-teal">Clinic Rules Applied</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded-md border border-border bg-white px-2 py-1.5 font-medium text-navy">
            Inbound Call
          </div>
          <div className="rounded-md border border-teal/30 bg-mint px-2 py-1.5 font-semibold text-teal">
            Schedule Visit
          </div>
          <div className="rounded-md border border-border bg-white px-2 py-1.5 font-medium text-navy">
            Route Triage
          </div>
        </div>
      </div>
    );
  }

  if (slug === "patient-intake-referrals") {
    return (
      <div className="mt-5 rounded-lg border border-border bg-mint-soft/60 p-3.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-navy">
          <span>Referral Packet Audit</span>
          <span className="text-teal">Checklist Active</span>
        </div>
        <div className="mt-2.5 space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between rounded bg-white px-2.5 py-1 text-navy">
            <span>Patient Facesheet</span>
            <span className="font-semibold text-teal">Verified</span>
          </div>
          <div className="flex items-center justify-between rounded bg-white px-2.5 py-1 text-navy">
            <span>Signed Physician Order</span>
            <span className="font-semibold text-amber-700">Requested</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "insurance-verification-prior-authorizations") {
    return (
      <div className="mt-5 rounded-lg border border-border bg-mint-soft/60 p-3.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-navy">
          <span>Eligibility &amp; Auth Status</span>
          <span className="text-teal">Pre-Visit Check</span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
          <div className="rounded bg-white px-2.5 py-1.5">
            <div className="text-slate">Coverage</div>
            <div className="font-semibold text-navy">Active • Verified</div>
          </div>
          <div className="rounded bg-white px-2.5 py-1.5">
            <div className="text-slate">Prior Auth</div>
            <div className="font-semibold text-teal">Ref # Logged</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-lg border border-border bg-mint-soft/60 p-3.5">
      <div className="flex items-center justify-between text-[11px] font-semibold text-navy">
        <span>Back-Office Queue</span>
        <span className="text-teal">EOD Summary</span>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px]">
        <span className="rounded border border-border bg-white px-2.5 py-1 font-medium text-navy">
          Fax Triage
        </span>
        <span className="rounded border border-border bg-white px-2.5 py-1 font-medium text-navy">
          Records Requests
        </span>
        <span className="rounded border border-teal/30 bg-mint px-2.5 py-1 font-semibold text-teal">
          EHR Chart Sync
        </span>
      </div>
    </div>
  );
}

export function ServicesBentoSection({ services }: { services: ServiceItem[] }) {
  return (
    <section
      id="services"
      className="border-b border-border bg-mint-soft/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-teal uppercase">
              Core Support Areas
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl lg:text-[2.35rem]">
              Focused administrative support where practices lose the most time
            </h2>
          </div>
          <Link
            href="/services/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal transition-colors hover:text-teal-hover"
          >
            Explore all services
            <ArrowRight size={15} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric 12-col Bento Grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {services.map((service, index) => {
            const isWide = index === 0 || index === 3;
            return (
              <article
                key={service.slug}
                className={`flex flex-col justify-between rounded-2xl border border-border bg-white p-6 transition-colors duration-150 hover:border-teal/40 sm:p-8 ${
                  isWide ? "lg:col-span-7" : "lg:col-span-5"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-mint">
                      <ServiceIcon iconKey={service.iconKey} />
                    </div>
                    <span className="rounded-full border border-border bg-mint-soft px-3 py-1 font-display text-xs font-semibold text-navy">
                      0{index + 1} • Dedicated VA
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-navy">
                    {service.navLabel}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">
                    {service.shortDescription}
                  </p>

                  <ServiceMicroPreview slug={service.slug} />

                  <ul className="mt-5 space-y-2 pt-2">
                    {service.tasks.slice(0, 2).map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-2.5 text-sm text-slate"
                      >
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

                <div className="mt-6 border-t border-border/70 pt-4">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal transition-colors hover:text-teal-hover"
                  >
                    Explore {service.navLabel}
                    <ArrowRight size={15} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
