import React from "react";
import Link from "next/link";
import { PracticeCrewLogo } from "@/components/brand/PracticeCrewLogo";
import {
  SERVICES_SEED,
  SITE_CONFIG,
  SPECIALTIES_SEED,
} from "@/lib/wp/seed-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-navy/10 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="PracticeCrew Home" className="inline-block">
              <PracticeCrewLogo variant="reversed" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Dedicated healthcare virtual assistants for US medical practices,
              home health agencies, and home care agencies.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-white/60">
              Please do not include patient health information (PHI) in website
              inquiry forms or emails.
            </p>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold tracking-wider text-white/60 uppercase">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_SEED.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-white/85 transition-colors hover:text-[#7CE0DB]"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Who We Support */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold tracking-wider text-white/60 uppercase">
              Who We Support
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/who-we-support/"
                  className="text-white/85 transition-colors hover:text-[#7CE0DB]"
                >
                  Healthcare Agencies Overview
                </Link>
              </li>
              {SPECIALTIES_SEED.map((spec) => (
                <li key={spec.slug}>
                  <Link
                    href={spec.href}
                    className="text-white/85 transition-colors hover:text-[#7CE0DB]"
                  >
                    {spec.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/how-it-works/"
                  className="text-white/85 transition-colors hover:text-[#7CE0DB]"
                >
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-semibold tracking-wider text-white/60 uppercase">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about/"
                  className="text-white/85 transition-colors hover:text-[#7CE0DB]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/"
                  className="text-white/85 transition-colors hover:text-[#7CE0DB]"
                >
                  Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="text-white/85 transition-colors hover:text-[#7CE0DB]"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy/"
                  className="text-white/85 transition-colors hover:text-[#7CE0DB]"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights
            reserved.
          </p>
          <p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="transition-colors hover:text-white"
            >
              {SITE_CONFIG.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
