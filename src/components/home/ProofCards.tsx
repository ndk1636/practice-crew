import React from "react";
import { APPROVED_PROOF } from "@/lib/home-content";

// TODO: Business to supply approved proof items in src/lib/home-content.ts
export function ProofCards() {
  if (APPROVED_PROOF.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="proof-heading"
      className="border-b border-border bg-mint-soft/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <h2
          id="proof-heading"
          className="font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl"
        >
          Trusted by healthcare operations leaders
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {APPROVED_PROOF.map((item) => (
            <figure
              key={item.id}
              className="rounded-xl border border-border bg-white p-6"
            >
              <blockquote className="text-sm leading-relaxed text-slate">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 border-t border-border pt-3 text-xs">
                <div className="font-semibold text-navy">{item.author}</div>
                <div className="text-slate">{item.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
