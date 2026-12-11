import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
import { PRICING_CONTENT, SITE_LINKS } from "@/lib/home-content";

export function PricingSection() {
  const { price } = PRICING_CONTENT;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-24 border-t border-border bg-mint-soft py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] text-teal">
              {PRICING_CONTENT.eyebrow}
            </p>
            <h2
              id="pricing-heading"
              className="mt-3 font-display text-[1.9rem] leading-[1.14] font-extrabold tracking-[-0.025em] text-balance text-navy sm:text-[2.4rem]"
            >
              {PRICING_CONTENT.heading}
            </h2>
          </div>
          <div className="space-y-4 text-[1.0625rem] leading-[1.7] lg:pt-6">
            {PRICING_CONTENT.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-3xl border border-border bg-white shadow-[0_28px_56px_-36px_rgba(16,41,67,0.35)] md:grid-cols-12">
          <div className="flex flex-col justify-center bg-navy px-7 py-10 sm:px-10 md:col-span-5">
            <p className="font-display font-extrabold text-white">
              <span className="block text-lg font-semibold text-white/80">
                {price.prefix}{" "}
              </span>
              <span className="text-[5rem] leading-none tracking-[-0.04em] tabular-nums sm:text-[6.5rem]">
                {price.amount}
              </span>
              <span className="text-2xl text-[#7CE0DB]">{price.unit}</span>
            </p>
            <Link
              href={SITE_LINKS.contact}
              className="group mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-bold text-navy transition-colors hover:bg-mint focus-visible:outline-white!"
            >
              <span>{PRICING_CONTENT.ctaLabel}</span>
              <ArrowRight
                size={17}
                weight="bold"
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="px-7 py-10 sm:px-10 md:col-span-7">
            <h3 className="font-display text-xl font-bold text-navy">
              {PRICING_CONTENT.expectHeading}
            </h3>
            <ul className="mt-4 divide-y divide-border">
              {PRICING_CONTENT.expectations.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3.5 py-3.5 text-[0.95rem] font-medium text-navy"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-teal">
                    <Check size={13} weight="bold" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-4 text-center text-sm leading-relaxed">
          {PRICING_CONTENT.disclaimer}
        </p>
      </div>
    </section>
  );
}
