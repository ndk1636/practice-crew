"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CaretDown, List, X } from "@phosphor-icons/react";
import { PracticeCrewLogo } from "@/components/brand/PracticeCrewLogo";
import { BookingButton } from "@/components/home/BookingButton";
import {
  BOOKING_CTA,
  HOME_FLAGS,
  NAV_SERVICES,
  NAV_SPECIALTIES,
  SITE_LINKS,
} from "@/lib/home-content";
import { cn } from "@/lib/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<
    "services" | "support" | null
  >(null);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Focus trap and body scroll lock for mobile full-height slide-in drawer
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !drawerRef.current) return;
      const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleTab);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleTab);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-colors duration-200",
          scrolled
            ? "border-border bg-white/90 shadow-[0_1px_12px_rgba(16,41,67,0.06)] backdrop-blur-md"
            : "border-border/80 bg-white/95 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-lg py-1"
            aria-label="PracticeCrew Home"
          >
            <PracticeCrewLogo />
          </Link>

          {/* Desktop Navigation: Services, Who We Support, How It Works, (Pricing), About */}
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
              <button
                type="button"
                aria-expanded={openDropdown === "services"}
                aria-haspopup="true"
                aria-controls="desktop-services-menu"
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === "services" ? null : "services"
                  )
                }
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium text-navy transition-colors duration-150 hover:bg-mint-soft hover:text-teal"
              >
                <span>Services</span>
                <CaretDown
                  size={14}
                  weight="bold"
                  aria-hidden="true"
                  className={cn(
                    "transition-transform duration-150",
                    openDropdown === "services" && "rotate-180"
                  )}
                />
              </button>

              {openDropdown === "services" && (
                <div
                  id="desktop-services-menu"
                  className="absolute top-full left-0 w-80 pt-2"
                >
                  <div className="rounded-xl border border-border bg-white p-2 shadow-lg">
                    {NAV_SERVICES.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-lg px-3.5 py-2.5 transition-colors duration-150 hover:bg-mint-soft"
                      >
                        <div className="text-sm font-semibold text-navy">
                          {service.label}
                        </div>
                        <div className="mt-0.5 text-xs leading-snug text-slate">
                          {service.description}
                        </div>
                      </Link>
                    ))}
                    <div className="mt-1 border-t border-border pt-1">
                      <Link
                        href={SITE_LINKS.servicesOverview}
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center justify-between rounded-lg px-3.5 py-2 text-xs font-semibold text-teal hover:bg-mint-soft"
                      >
                        <span>Explore all services</span>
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
              <button
                type="button"
                aria-expanded={openDropdown === "support"}
                aria-haspopup="true"
                aria-controls="desktop-support-menu"
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === "support" ? null : "support"
                  )
                }
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium text-navy transition-colors duration-150 hover:bg-mint-soft hover:text-teal"
              >
                <span>Who We Support</span>
                <CaretDown
                  size={14}
                  weight="bold"
                  aria-hidden="true"
                  className={cn(
                    "transition-transform duration-150",
                    openDropdown === "support" && "rotate-180"
                  )}
                />
              </button>

              {openDropdown === "support" && (
                <div
                  id="desktop-support-menu"
                  className="absolute top-full left-0 w-76 pt-2"
                >
                  <div className="rounded-xl border border-border bg-white p-2 shadow-lg">
                    {NAV_SPECIALTIES.map((spec) => (
                      <Link
                        key={spec.href}
                        href={spec.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block rounded-lg px-3.5 py-2.5 transition-colors duration-150 hover:bg-mint-soft"
                      >
                        <div className="text-sm font-semibold text-navy">
                          {spec.label}
                        </div>
                        <div className="mt-0.5 text-xs leading-snug text-slate">
                          {spec.description}
                        </div>
                      </Link>
                    ))}
                    <div className="mt-1 border-t border-border pt-1">
                      <Link
                        href={SITE_LINKS.whoWeSupportOverview}
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center justify-between rounded-lg px-3.5 py-2 text-xs font-semibold text-teal hover:bg-mint-soft"
                      >
                        <span>Compare agencies</span>
                        <ArrowRight size={14} weight="bold" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href={SITE_LINKS.howItWorks}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium text-navy transition-colors duration-150 hover:bg-mint-soft hover:text-teal"
            >
              How It Works
            </Link>

            {HOME_FLAGS.SHOW_PRICING && (
              <Link
                href={SITE_LINKS.pricing}
                className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium text-navy transition-colors duration-150 hover:bg-mint-soft hover:text-teal"
              >
                Pricing
              </Link>
            )}

            <Link
              href={SITE_LINKS.about}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium text-navy transition-colors duration-150 hover:bg-mint-soft hover:text-teal"
            >
              About
            </Link>
          </nav>

          <div className="hidden items-center lg:flex">
            <BookingButton
              location="header"
              label={BOOKING_CTA.shortLabel}
              className="px-5 py-2.5"
            />
          </div>

          {/* Mobile Menu Trigger */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-border text-navy transition-colors hover:bg-mint-soft lg:hidden"
          >
            <List size={22} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Full-Height Mobile Slide-In Menu with Focus Trap */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-navy/40 backdrop-blur-[2px]"
            onClick={() => {
              setMobileOpen(false);
              menuButtonRef.current?.focus();
            }}
            aria-hidden="true"
          />

          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-xl"
          >
            <div className="flex h-[76px] items-center justify-between border-b border-border px-4 sm:px-6">
              <PracticeCrewLogo showTagline={false} />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-border text-navy hover:bg-mint-soft"
              >
                <X size={22} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="flex-1 overflow-y-auto px-4 py-5 sm:px-6"
            >
              <div className="space-y-5">
                <div>
                  <div className="px-2 text-xs font-semibold tracking-wider text-slate uppercase">
                    Services
                  </div>
                  <div className="mt-1.5 space-y-1">
                    {NAV_SERVICES.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-[0.95rem] font-medium text-navy hover:bg-mint-soft"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="px-2 text-xs font-semibold tracking-wider text-slate uppercase">
                    Who We Support
                  </div>
                  <div className="mt-1.5 space-y-1">
                    {NAV_SPECIALTIES.map((spec) => (
                      <Link
                        key={spec.href}
                        href={spec.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-[0.95rem] font-medium text-navy hover:bg-mint-soft"
                      >
                        {spec.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 border-t border-border pt-4">
                  <Link
                    href={SITE_LINKS.howItWorks}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-[0.95rem] font-medium text-navy hover:bg-mint-soft"
                  >
                    How It Works
                  </Link>
                  {HOME_FLAGS.SHOW_PRICING && (
                    <Link
                      href={SITE_LINKS.pricing}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-[0.95rem] font-medium text-navy hover:bg-mint-soft"
                    >
                      Pricing
                    </Link>
                  )}
                  <Link
                    href={SITE_LINKS.about}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-[0.95rem] font-medium text-navy hover:bg-mint-soft"
                  >
                    About
                  </Link>
                  <Link
                    href={SITE_LINKS.contact}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-[0.95rem] font-medium text-navy hover:bg-mint-soft"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </nav>

            {/* Persistent Book a Call CTA */}
            <div className="border-t border-border bg-mint-soft/70 p-4 sm:px-6">
              <BookingButton
                location="mobile_menu"
                label={BOOKING_CTA.shortLabel}
                onClick={() => setMobileOpen(false)}
                className="w-full py-3 text-base"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
