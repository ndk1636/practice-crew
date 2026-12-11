"use client";

import React, { useEffect, useState } from "react";
import { BookingButton } from "@/components/home/BookingButton";

export function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-section");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Quick booking bar"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgba(16,41,67,0.08)] backdrop-blur-md lg:hidden"
    >
      <BookingButton
        location="sticky_mobile_bar"
        className="w-full py-3 text-sm"
      />
    </div>
  );
}
