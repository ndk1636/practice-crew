"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  CalendarBlank,
  Check,
  CheckCircle,
  FileText,
  PhoneCall,
  ShieldCheck,
  UsersThree,
} from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

type ServiceId =
  | "calls"
  | "appointments"
  | "referrals"
  | "insurance"
  | "back-office";

interface InteractiveService {
  id: ServiceId;
  label: string;
  caption: string;
  icon: typeof PhoneCall;
}

const SERVICES: InteractiveService[] = [
  {
    id: "calls",
    label: "Answer Patient Calls",
    caption: "Prompt pickup under your clinic script",
    icon: PhoneCall,
  },
  {
    id: "appointments",
    label: "Schedule Appointments",
    caption: "Visits booked & confirmed by rule",
    icon: CalendarBlank,
  },
  {
    id: "referrals",
    label: "Process Referrals",
    caption: "Logged, audited & tracked end-to-end",
    icon: UsersThree,
  },
  {
    id: "insurance",
    label: "Verify Insurance",
    caption: "Pre-visit eligibility & auth tracking",
    icon: ShieldCheck,
  },
  {
    id: "back-office",
    label: "Back-Office Support",
    caption: "Fax triage & daily task wrap-up",
    icon: FileText,
  },
];

const SCENE_OVERLAYS: Record<
  ServiceId,
  { title: string; detail: string; icon: typeof PhoneCall }
> = {
  calls: {
    title: "Incoming call",
    detail: "Answered & routed",
    icon: PhoneCall,
  },
  appointments: {
    title: "Calendar updated",
    detail: "Appointment confirmed",
    icon: CalendarBlank,
  },
  referrals: {
    title: "Referral packet",
    detail: "Logged & audited",
    icon: UsersThree,
  },
  insurance: {
    title: "Eligibility check",
    detail: "Coverage verified",
    icon: ShieldCheck,
  },
  "back-office": {
    title: "Task queue",
    detail: "Documents filed",
    icon: FileText,
  },
};

function ContextualPreview({ id }: { id: ServiceId }) {
  switch (id) {
    case "calls":
      return (
        <div
          key="calls"
          className="flex h-[68px] items-center justify-between gap-3 rounded-lg border border-teal/20 bg-mint/75 px-3.5"
        >
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 items-center justify-center">
              <span
                aria-hidden="true"
                className="animate-pc-pulse-ring absolute inset-0 rounded-full bg-teal/35"
              />
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-teal text-white">
                <PhoneCall size={14} weight="fill" aria-hidden="true" />
              </span>
            </span>
            <div>
              <div className="text-[11px] font-bold text-navy">
                Inbound Patient Line
              </div>
              <div className="text-[10px] font-medium text-teal">
                Call answered &bull; Routing active
              </div>
            </div>
          </div>

          {/* Subtle CSS Audio Waveform */}
          <div
            aria-hidden="true"
            className="flex h-6 items-center gap-1 pr-1"
          >
            {[0, 140, 280, 180, 80].map((delay, i) => (
              <span
                key={i}
                style={{ animationDelay: `${delay}ms` }}
                className="animate-pc-wave h-5 w-1 rounded-full bg-teal"
              />
            ))}
          </div>
        </div>
      );

    case "appointments":
      return (
        <div
          key="appointments"
          className="flex h-[68px] flex-col justify-center rounded-lg border border-teal/20 bg-mint/75 px-3.5"
        >
          <div className="flex items-center justify-between text-[10px] font-bold text-navy">
            <span>Daily Schedule</span>
            <span className="text-teal">Slot Confirmed</span>
          </div>
          <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-center text-[10px] font-semibold">
            <span className="rounded bg-white/80 py-1 text-slate">9:00 AM</span>
            <span className="inline-flex items-center justify-center gap-1 rounded bg-teal py-1 text-white shadow-2xs">
              <Check size={10} weight="bold" aria-hidden="true" />
              10:30
            </span>
            <span className="rounded bg-white/80 py-1 text-slate">1:15 PM</span>
          </div>
        </div>
      );

    case "referrals":
      return (
        <div
          key="referrals"
          className="flex h-[68px] flex-col justify-center rounded-lg border border-teal/20 bg-mint/75 px-3.5"
        >
          <div className="flex items-center justify-between text-[10px] font-bold text-navy">
            <span>Referral Packet</span>
            <span className="text-teal">Checklist Verified</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold">
            <span className="rounded bg-white px-2 py-0.5 text-navy">
              Logged
            </span>
            <span className="h-px flex-1 bg-teal/40" aria-hidden="true" />
            <span className="rounded bg-white px-2 py-0.5 text-navy">
              Audited
            </span>
            <span className="h-px flex-1 bg-teal/40" aria-hidden="true" />
            <span className="rounded bg-teal px-2 py-0.5 text-white">
              Ready
            </span>
          </div>
        </div>
      );

    case "insurance":
      return (
        <div
          key="insurance"
          className="flex h-[68px] flex-col justify-center rounded-lg border border-teal/20 bg-mint/75 px-3.5"
        >
          <div className="flex items-center justify-between text-[10px] font-bold text-navy">
            <span>Eligibility Check</span>
            <span className="inline-flex items-center gap-1 text-teal">
              <CheckCircle size={12} weight="fill" aria-hidden="true" />
              Verified
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
            <div className="animate-pc-progress-x h-full w-full rounded-full bg-teal" />
          </div>
          <div className="mt-1 text-[10px] text-slate">
            Benefits documented before visit
          </div>
        </div>
      );

    case "back-office":
      return (
        <div
          key="back-office"
          className="flex h-[68px] flex-col justify-center gap-1.5 rounded-lg border border-teal/20 bg-mint/75 px-3.5"
        >
          <div className="flex items-center justify-between rounded bg-white px-2.5 py-1 text-[10px] font-semibold text-navy">
            <span>Fax Queue Categorized</span>
            <Check size={12} weight="bold" className="text-teal" aria-hidden="true" />
          </div>
          <div className="flex items-center justify-between rounded bg-white px-2.5 py-1 text-[10px] font-semibold text-navy">
            <span>Task Tracker Updated</span>
            <Check size={12} weight="bold" className="text-teal" aria-hidden="true" />
          </div>
        </div>
      );
  }
}

export function HeroWorkspaceVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  const displayedIndex = hoveredIndex ?? activeIndex;
  const displayedService = SERVICES[displayedIndex] ?? SERVICES[0];
  const sceneOverlay = SCENE_OVERLAYS[displayedService.id];
  const OverlayIcon = sceneOverlay.icon;

  return (
    <div className="relative flex flex-col gap-4 sm:block">
      {/* Main Scene: Animated Healthcare Receptionist / Workspace Photography */}
      <div className="relative overflow-hidden rounded-2xl bg-mint aspect-[4/3] shadow-[0_24px_56px_-24px_rgba(16,41,67,0.22)] sm:ml-14 lg:ml-24">
        <Image
          src="/photos/hero-healthcare-va.jpg"
          alt="Dedicated healthcare virtual assistant wearing a headset at a bright modern desk with laptop screen angled away"
          width={1200}
          height={900}
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="animate-pc-ken-burns h-full w-full object-cover object-center"
        />

        {/* Subtle environmental daylight drift */}
        <div
          aria-hidden="true"
          className="animate-pc-light-drift pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full bg-white/45 blur-2xl"
        />

        {/* Soft left fade on desktop for seamless panel integration */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-mint/55 to-transparent sm:block"
        />

        {/* Subtle incoming-call ambient halo when Patient Calls is active */}
        {displayedService.id === "calls" && (
          <span
            aria-hidden="true"
            className="animate-pc-pulse-ring pointer-events-none absolute top-12 right-4 h-8 w-8 rounded-full border-2 border-teal/50 bg-teal/15"
          />
        )}

        <span className="absolute top-3 right-3 rounded-md bg-white/90 px-2 py-1 text-[11px] font-medium text-slate">
          Illustrative example
        </span>

        {/* Single Synchronized Contextual Overlay Pill */}
        <div
          key={displayedService.id}
          aria-hidden="true"
          className="animate-pc-overlay-enter pointer-events-none absolute right-3 bottom-3 flex items-center gap-2.5 rounded-xl border border-white/80 bg-white/92 px-3.5 py-2 shadow-md backdrop-blur-md sm:right-4 sm:bottom-4"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal text-white">
            <OverlayIcon size={14} weight="duotone" />
          </span>
          <div className="leading-tight">
            <div className="text-[11px] font-bold text-navy">
              {sceneOverlay.title}
            </div>
            <div className="text-[10px] font-medium text-teal">
              {sceneOverlay.detail}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Glass Interactive Service Panel */}
      <div
        onMouseLeave={() => setHoveredIndex(null)}
        className="rounded-2xl border border-white/80 bg-white/92 p-3 shadow-[0_20px_48px_-16px_rgba(16,41,67,0.2)] backdrop-blur-md sm:absolute sm:top-1/2 sm:left-0 sm:w-[272px] sm:-translate-y-1/2 lg:w-[288px]"
      >
        {/* Contextual Animated Micro-Visual (Fixed Height — Zero CLS) */}
        <div className="mb-2.5">
          <ContextualPreview id={displayedService.id} />
        </div>

        {/* 5 Interactive Service Options */}
        <ul className="space-y-1" aria-label="Interactive service preview">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            const isActive = idx === displayedIndex;

            return (
              <li key={service.id}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onFocus={() => setHoveredIndex(idx)}
                  onBlur={() => setHoveredIndex(null)}
                  className={cn(
                    "flex min-h-[40px] w-full cursor-pointer items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal",
                    isActive
                      ? "border-teal/30 bg-mint text-navy shadow-2xs"
                      : "border-transparent text-slate hover:bg-mint-soft/70 hover:text-navy"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-200",
                      isActive
                        ? "bg-teal text-white"
                        : "bg-mint-soft text-teal"
                    )}
                  >
                    <Icon size={15} weight="duotone" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block truncate text-[0.8125rem] leading-tight",
                        isActive ? "font-bold text-navy" : "font-semibold"
                      )}
                    >
                      {service.label}
                    </span>
                    {isActive && (
                      <span className="mt-0.5 block truncate text-[10px] font-medium text-teal">
                        {service.caption}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
