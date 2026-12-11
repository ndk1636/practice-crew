import React from "react";
import Link from "next/link";
import { PracticeCrewLogo } from "@/components/brand/PracticeCrewLogo";
import {
  FOOTER_CONTENT,
  HOME_FLAGS,
  NAV_SERVICES,
  NAV_SPECIALTIES,
  SITE_LINKS,
} from "@/lib/home-content";

export function Footer() {
  return (
    <footer className="border-t border-navy/10 bg-navy pb-20 text-white lg:pb-0">
      <div className="mx-auto max-w-[1200px] min-[1700px]:max-w-[1400px] min-[1700px]:px-10 px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & PHI Notice */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="PracticeCrew Home"
              className="inline-block"
            >
              <PracticeCrewLogo variant="reversed" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {FOOTER_CONTENT.description}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-white/65">
              {FOOTER_CONTENT.phiNotice}
            </p>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold tracking-wider text-white/60 uppercase">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_SERVICES.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="inline-flex min-h-[32px] items-center text-white/85 transition-colors hover:text-[#7CE0DB]"
                  >
                    {service.label}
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
                  href={SITE_LINKS.whoWeSupportOverview}
                  className="inline-flex min-h-[32px] items-center text-white/85 transition-colors hover:text-[#7CE0DB]"
                >
                  Healthcare Agencies Overview
                </Link>
              </li>
              {NAV_SPECIALTIES.map((spec) => (
                <li key={spec.href}>
                  <Link
                    href={spec.href}
                    className="inline-flex min-h-[32px] items-center text-white/85 transition-colors hover:text-[#7CE0DB]"
                  >
                    {spec.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={SITE_LINKS.howItWorks}
                  className="inline-flex min-h-[32px] items-center text-white/85 transition-colors hover:text-[#7CE0DB]"
                >
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-semibold tracking-wider text-white/60 uppercase">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href={SITE_LINKS.about}
                  className="inline-flex min-h-[32px] items-center text-white/85 transition-colors hover:text-[#7CE0DB]"
                >
                  About
                </Link>
              </li>
              {HOME_FLAGS.SHOW_INSIGHTS && (
                <li>
                  <Link
                    href={SITE_LINKS.blog}
                    className="inline-flex min-h-[32px] items-center text-white/85 transition-colors hover:text-[#7CE0DB]"
                  >
                    Insights
                  </Link>
                </li>
              )}
              <li>
                <Link
                  href={SITE_LINKS.contact}
                  className="inline-flex min-h-[32px] items-center text-white/85 transition-colors hover:text-[#7CE0DB]"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href={SITE_LINKS.privacy}
                  className="inline-flex min-h-[32px] items-center text-white/85 transition-colors hover:text-[#7CE0DB]"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/70 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} PracticeCrew. All rights reserved.</p>
          <p>
            <a
              href={`mailto:${FOOTER_CONTENT.email}`}
              className="inline-block py-2 transition-colors hover:text-white"
            >
              {FOOTER_CONTENT.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
