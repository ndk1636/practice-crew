"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { BOOKING_CTA } from "@/lib/home-content";
import { cn } from "@/lib/cn";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackBookingClick(location: string) {
  if (typeof window === "undefined") return;
  try {
    // Only send non-PII placement metadata
    if (typeof window.gtag === "function") {
      window.gtag("event", "booking_cta_click", { cta_location: location });
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: "booking_cta_click",
        cta_location: location,
      });
    }
  } catch {
    // Analytics must never block navigation
  }
}

interface BookingButtonProps {
  location: string;
  label?: string;
  variant?: "primary" | "inverted";
  className?: string;
  showArrow?: boolean;
  onClick?: () => void;
  /** Overrides the default booking destination. */
  href?: string;
}

export function BookingButton({
  location,
  label = BOOKING_CTA.label,
  variant = "primary",
  className,
  showArrow = true,
  onClick,
  href = BOOKING_CTA.href || BOOKING_CTA.fallbackHref,
}: BookingButtonProps) {
  const isExternalOrMail =
    href.startsWith("mailto:") || href.startsWith("http");

  const variantClasses =
    variant === "inverted"
      ? "bg-white text-navy hover:bg-mint focus-visible:outline-white"
      : "bg-teal text-white hover:bg-teal-hover focus-visible:outline-teal";

  const sharedClass = cn(
    "group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2",
    variantClasses,
    className
  );

  const content = (
    <>
      <span>{label}</span>
      {showArrow && (
        <ArrowRight
          size={16}
          weight="bold"
          aria-hidden="true"
          className="transition-transform duration-150 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (isExternalOrMail) {
    return (
      <a
        href={href}
        onClick={() => {
          trackBookingClick(location);
          onClick?.();
        }}
        className={sharedClass}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={() => {
        trackBookingClick(location);
        onClick?.();
      }}
      className={sharedClass}
    >
      {content}
    </Link>
  );
}
