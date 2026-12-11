import React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { HOME_FLAGS, INSIGHTS_POSTS, SITE_LINKS } from "@/lib/home-content";

export function InsightsSection() {
  if (!HOME_FLAGS.SHOW_INSIGHTS) {
    return null;
  }

  return (
    <section
      aria-labelledby="insights-heading"
      className="border-b border-border bg-mint-soft/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal uppercase">
              PracticeCrew Insights
            </p>
            <h2
              id="insights-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl"
            >
              Playbooks for healthcare operations leaders
            </h2>
          </div>
          <Link
            href={SITE_LINKS.blog}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-hover"
          >
            <span>Explore all insights</span>
            <ArrowRight size={15} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {INSIGHTS_POSTS.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-xl border border-border bg-white p-6 transition-colors hover:border-teal/40 sm:p-7"
            >
              <div>
                <div className="flex items-center gap-3 text-xs font-semibold text-teal">
                  <span>{post.category}</span>
                  <span aria-hidden="true">&bull;</span>
                  <span className="text-slate">{post.readTime}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-navy">
                  <Link href={post.href} className="hover:text-teal">
                    {post.title}
                  </Link>
                </h3>
              </div>
              <div className="mt-5 pt-2">
                <Link
                  href={post.href}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-hover"
                >
                  <span>Read playbook</span>
                  <ArrowRight size={14} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
