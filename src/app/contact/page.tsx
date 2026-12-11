import React from "react";
import Link from "next/link";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BookingButton } from "@/components/home/BookingButton";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { ContactWizard } from "@/components/contact/ContactWizard";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Book a Healthcare VA Consultation – PracticeCrew",
  description:
    "Book a 15-minute discovery call or send a business inquiry to discuss dedicated healthcare virtual assistant support for your practice or agency.",
  canonicalPath: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <Header />

      <main id="main-content" className="flex-1">
        <section className="bg-gradient-to-b from-mint-soft/60 to-white py-8 sm:py-10 lg:py-12">
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Contact", path: "/contact/" },
              ]}
            />

            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="border-l-2 border-teal pl-3 text-xs font-bold tracking-[0.14em] text-teal uppercase">
                  Get Started
                </p>
                <h1 className="mt-4 font-display text-[2.2rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[2.85rem]">
                  Book a 15-minute discovery call or send an inquiry
                </h1>
                <p className="mt-4 max-w-2xl text-[1rem] leading-[1.65] text-slate">
                  Share your practice or agency bottlenecks—patient calls,
                  referral logging, eligibility checks, or caregiver
                  scheduling—and we will map out how a dedicated VA fits your
                  workflow.
                </p>
              </div>
              <div className="rounded-2xl border border-teal/20 bg-mint p-5 lg:col-span-5">
                <h2 className="font-display text-lg font-bold text-navy">
                  Prefer to schedule directly?
                </h2>
                <p className="mt-1 text-sm text-slate">
                  Request a 15-minute discovery call directly with our team.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {/* Without a calendar URL, stay on this page and go to the form */}
                  <BookingButton
                    location="contact_page_card"
                    href={process.env.NEXT_PUBLIC_BOOKING_URL || "#send-inquiry"}
                  />
                  <a
                    href="mailto:hello@practicecrew.net"
                    className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-navy hover:text-teal"
                  >
                    <EnvelopeSimple size={18} weight="duotone" className="text-teal" aria-hidden="true" />
                    hello@practicecrew.net
                  </a>
                </div>
              </div>
            </div>

            <div id="send-inquiry" className="mt-8 scroll-mt-24">
              <ContactWizard />
              <p className="mt-5 text-center text-xs text-slate">
                For business inquiries only. Please do not submit patient health
                information (PHI) through this form or email. See our{" "}
                <Link
                  href="/privacy/"
                  className="font-semibold text-teal underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
