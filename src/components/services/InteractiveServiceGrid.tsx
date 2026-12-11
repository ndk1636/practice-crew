import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/home/Reveal";
import { ServiceIcon } from "@/components/icons/ServiceIcons";
import type { ServiceItem } from "@/lib/wp/types";
import { ServiceCardArt } from "./ServiceCardArt";

export function InteractiveServiceGrid({
  services,
}: {
  services: ServiceItem[];
}) {
  return (
    <section
      aria-labelledby="services-list-heading"
      className="bg-white py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <h2 id="services-list-heading" className="sr-only">
          Four core healthcare virtual assistant services
        </h2>

        <div className="grid gap-7 md:grid-cols-2">
          {services.map((service, idx) => (
            <Reveal key={service.slug} delayMs={(idx % 2) * 80} className="h-full">
              <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-white p-6 transition-[translate,border-color,box-shadow] duration-300 focus-within:border-teal hover:-translate-y-1 hover:border-teal/50 hover:shadow-[0_22px_44px_-22px_rgba(16,41,67,0.28)] motion-reduce:hover:translate-y-0 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-mint">
                    <ServiceIcon iconKey={service.iconKey} />
                  </span>
                  <span className="font-display text-xs font-bold tracking-wider text-teal uppercase">
                    0{idx + 1} &bull; Core Role
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-navy">
                  {service.navLabel}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-slate">
                  {service.valueProposition}
                </p>

                <ServiceCardArt iconKey={service.iconKey} />

                <ul className="mt-5 mb-7 space-y-2.5 text-sm text-navy">
                  {service.tasks.map((task) => (
                    <li key={task} className="flex items-start gap-2.5">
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

                <div className="mt-auto border-t border-border pt-4">
                  {/* Stretched link: the whole card is the click target */}
                  <Link
                    href={service.href}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-teal transition-colors after:absolute after:inset-0 after:rounded-2xl hover:text-teal-hover"
                  >
                    <span>Explore {service.navLabel}</span>
                    <ArrowRight
                      size={15}
                      weight="bold"
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
