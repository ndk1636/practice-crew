import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/home/Reveal";

const AUDIENCES = [
  {
    title: "US Medical Practices",
    text: "Front-desk call handling, scheduling, insurance eligibility checks, and back-office support for practice owners and office managers.",
    href: "/services/",
    cta: "Explore Services",
    image: "/photos/front-desk-receptionist.jpg",
    alt: "Receptionist wearing a headset taking notes at a medical front desk",
  },
  {
    title: "Home Health Agencies",
    text: "Referral logging, missing-record requests, physician order follow-ups, and intake coordination for administrators and intake leaders.",
    href: "/who-we-support/home-health/",
    cta: "Home Health Support",
    image: "/photos/home-health-intake.jpg",
    alt: "Home health intake coordinator organizing referral paperwork",
  },
  {
    title: "Home Care Agencies",
    text: "Caregiver scheduling, call-off coordination, open-shift outreach, and family follow-ups for agency owners and schedulers.",
    href: "/who-we-support/home-care/",
    cta: "Home Care Support",
    image: "/photos/home-care-scheduling.jpg",
    alt: "Home care scheduler working through a weekly caregiver schedule",
  },
];

export function AudienceCards() {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-3">
      {AUDIENCES.map((a, i) => (
        <Reveal key={a.title} delayMs={i * 90} className="h-full">
          <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white transition-[translate,border-color,box-shadow] duration-300 focus-within:border-teal hover:-translate-y-1 hover:border-teal/50 hover:shadow-[0_22px_44px_-24px_rgba(16,41,67,0.3)] motion-reduce:hover:translate-y-0">
            <div className="relative aspect-[3/2] overflow-hidden bg-mint">
              <Image
                src={a.image}
                alt={a.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100"
              />
            </div>
            <span aria-hidden="true" className="block h-1 origin-left scale-x-0 bg-teal transition-transform duration-500 group-focus-within:scale-x-100 group-hover:scale-x-100" />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-lg font-bold text-navy">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{a.text}</p>
              <Link
                href={a.href}
                className="mt-auto inline-flex min-h-[44px] items-end gap-1.5 pt-4 text-sm font-semibold text-teal after:absolute after:inset-0 after:rounded-3xl hover:text-teal-hover"
              >
                <span>{a.cta}</span>
                <ArrowRight size={14} weight="bold" aria-hidden="true" className="mb-0.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
