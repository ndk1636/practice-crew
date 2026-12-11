"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CaretDown, List, X, ArrowRight } from "@phosphor-icons/react";
import { PracticeCrewLogo } from "@/components/brand/PracticeCrewLogo";
import {
  SERVICES_SEED,
  SITE_CONFIG,
  SPECIALTIES_SEED,
} from "@/lib/wp/seed-data";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<
    "services" | "support" | null
  >(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center rounded-md py-1"
          aria-label="PracticeCrew Home"
        >
          <PracticeCrewLogo />
        </Link>

        {/* Desktop Navigation — Launch Guide order (Pricing omitted until confirmed) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
          onMouseLeave={() => setOpenDropdown(null)}
        >
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("services")}
          >
            <Link
              href="/services/"
              aria-expanded={openDropdown === "services"}
              className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[0.9375rem] font-medium text-navy transition-colors duration-150 hover:bg-mint-soft hover:text-teal"
            >
              Services
              <CaretDown
                size={14}
                weight="bold"
                aria-hidden="true"
                className={`transition-transform duration-150 ${
                  openDropdown === "services" ? "rotate-180" : ""
                }`}
              />
            </Link>
            {openDropdown === "services" && (
              <div className="absolute top-full left-0 w-80 pt-2">
                <div className="rounded-xl border border-border bg-white p-2 shadow-lg">
                  {SERVICES_SEED.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.href}
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3.5 py-2.5 transition-colors duration-150 hover:bg-mint-soft"
                    >
                      <div className="text-sm font-semibold text-navy">
                        {service.navLabel}
                      </div>
                      <div className="mt-0.5 text-xs leading-snug text-slate">
                        {service.shortDescription}
                      </div>
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-border pt-1">
                    <Link
                      href="/services/"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center justify-between rounded-lg px-3.5 py-2 text-xs font-semibold text-teal hover:bg-mint-soft"
                    >
                      View all services
                      <ArrowRight size={14} weight="bold" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Who We Support Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("support")}
          >
            <Link
              href="/who-we-support/"
              aria-expanded={openDropdown === "support"}
              className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[0.9375rem] font-medium text-navy transition-colors duration-150 hover:bg-mint-soft hover:text-teal"
            >
              Who We Support
              <CaretDown
                size={14}
                weight="bold"
                aria-hidden="true"
                className={`transition-transform duration-150 ${
                  openDropdown === "support" ? "rotate-180" : ""
                }`}
              />
            </Link>
            {openDropdown === "support" && (
              <div className="absolute top-full left-0 w-76 pt-2">
                <div className="rounded-xl border border-border bg-white p-2 shadow-lg">
                  {SPECIALTIES_SEED.map((spec) => (
                    <Link
                      key={spec.slug}
                      href={spec.href}
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-lg px-3.5 py-2.5 transition-colors duration-150 hover:bg-mint-soft"
                    >
                      <div className="text-sm font-semibold text-navy">
                        {spec.name}
                      </div>
                      <div className="mt-0.5 text-xs leading-snug text-slate">
                        {spec.heroPromise}
                      </div>
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-border pt-1">
                    <Link
                      href="/who-we-support/"
                      onClick={() => setOpenDropdown(null)}
                      className="flex items-center justify-between rounded-lg px-3.5 py-2 text-xs font-semibold text-teal hover:bg-mint-soft"
                    >
                      Compare agency support
                      <ArrowRight size={14} weight="bold" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/how-it-works/"
            className="rounded-md px-3.5 py-2 text-[0.9375rem] font-medium text-navy transition-colors duration-150 hover:bg-mint-soft hover:text-teal"
          >
            How It Works
          </Link>
          <Link
            href="/about/"
            className="rounded-md px-3.5 py-2 text-[0.9375rem] font-medium text-navy transition-colors duration-150 hover:bg-mint-soft hover:text-teal"
          >
            About
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={SITE_CONFIG.bookingUrl}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-hover"
          >
            {SITE_CONFIG.primaryCtaLabel}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-border text-navy transition-colors hover:bg-mint-soft lg:hidden"
        >
          {mobileOpen ? (
            <X size={22} weight="bold" aria-hidden="true" />
          ) : (
            <List size={22} weight="bold" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border bg-white px-4 pt-4 pb-6 lg:hidden"
        >
          <nav aria-label="Mobile" className="space-y-4">
            <div>
              <div className="px-2 text-xs font-semibold tracking-wider text-slate uppercase">
                Services
              </div>
              <div className="mt-1.5 space-y-1">
                {SERVICES_SEED.map((s) => (
                  <Link
                    key={s.slug}
                    href={s.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-2 py-2.5 text-[0.95rem] font-medium text-navy hover:bg-mint-soft"
                  >
                    {s.navLabel}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-3">
              <div className="px-2 text-xs font-semibold tracking-wider text-slate uppercase">
                Who We Support
              </div>
              <div className="mt-1.5 space-y-1">
                {SPECIALTIES_SEED.map((spec) => (
                  <Link
                    key={spec.slug}
                    href={spec.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-2 py-2.5 text-[0.95rem] font-medium text-navy hover:bg-mint-soft"
                  >
                    {spec.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-1 border-t border-border pt-3">
              <Link
                href="/how-it-works/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-2.5 text-[0.95rem] font-medium text-navy hover:bg-mint-soft"
              >
                How It Works
              </Link>
              <Link
                href="/about/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-2.5 text-[0.95rem] font-medium text-navy hover:bg-mint-soft"
              >
                About
              </Link>
              <Link
                href="/contact/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-2.5 text-[0.95rem] font-medium text-navy hover:bg-mint-soft"
              >
                Contact
              </Link>
            </div>

            <div className="pt-2">
              <Link
                href={SITE_CONFIG.bookingUrl}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-lg bg-teal px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-teal-hover"
              >
                {SITE_CONFIG.primaryCtaLabel}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
