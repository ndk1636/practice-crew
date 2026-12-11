import React from "react";
import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { BreadcrumbJsonLd } from "@/lib/seo/json-ld";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: BreadcrumbItem[];
  dark?: boolean;
}) {
  return (
    <>
      <BreadcrumbJsonLd items={items} />
      <nav aria-label="Breadcrumb" className="mb-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <CaretRight
                    size={12}
                    weight="bold"
                    aria-hidden="true"
                    className={dark ? "text-white/45" : "text-slate/60"}
                  />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className={
                      dark
                        ? "font-semibold text-[#7CE0DB]"
                        : "font-semibold text-teal"
                    }
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className={
                      dark
                        ? "inline-block py-1.5 text-white/75 transition-colors hover:text-white"
                        : "inline-block py-1.5 text-slate transition-colors hover:text-navy"
                    }
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
