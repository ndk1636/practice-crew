import React from "react";
import Link from "next/link";
import { EnvelopeSimple, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { BookingButton } from "@/components/home/BookingButton";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { ContactForm } from "@/components/inner/ContactForm";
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
        <section className="bg-gradient-to-b from-mint-soft/60 to-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1240px] min-[1700px]:max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Contact", path: "/contact/" },
              ]}
            />

            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Booking & Direct Contact Info */}
              <div className="lg:col-span-5">
                <p className="border-l-2 border-teal pl-3 text-xs font-bold tracking-[0.14em] text-teal uppercase">
                  Get Started
                </p>
                <h1 className="mt-4 font-display text-[2.2rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy sm:text-[2.85rem]">
                  Book a 15-minute discovery call or send an inquiry
                </h1>
                <p className="mt-4 text-[1rem] leading-[1.65] text-slate">
                  Share your practice or agency bottlenecks—patient calls,
                  referral logging, eligibility checks, or caregiver
                  scheduling—and we will map out how a dedicated VA fits your
                  workflow.
                </p>

                <div className="mt-8 rounded-2xl border border-teal/20 bg-mint p-6">
                  <h2 className="font-display text-lg font-bold text-navy">
                    Prefer to schedule directly?
                  </h2>
                  <p className="mt-1.5 text-sm text-slate">
                    Request a 15-minute discovery call directly with our team.
                  </p>
                  <div className="mt-4">
                    {/* Without a calendar URL, stay on this page and go to the form */}
                    <BookingButton
                      location="contact_page_card"
                      href={
                        process.env.NEXT_PUBLIC_BOOKING_URL || "#send-inquiry"
                      }
                    />
                  </div>
                </div>

                <div className="mt-6 space-y-4 rounded-2xl border border-border bg-white p-6">
                  <div className="flex items-start gap-3">
                    <EnvelopeSimple
                      size={20}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-xs font-bold tracking-wider text-slate uppercase">
                        Direct Email
                      </div>
                      <a
                        href="mailto:hello@practicecrew.net"
                        className="mt-0.5 block text-sm font-semibold text-navy hover:text-teal"
                      >
                        hello@practicecrew.net
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-border pt-4">
                    <ShieldCheck
                      size={20}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    <p className="text-xs leading-relaxed text-slate">
                      For business inquiries only. Please do not submit patient
                      health information (PHI) through this form or email. See
                      our{" "}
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
              </div>

              {/* Right Column: Accessible Business Inquiry Form */}
              <div className="lg:col-span-7">
                <div
                  id="send-inquiry"
                  className="scroll-mt-24 rounded-2xl border border-border bg-white p-6 shadow-xs sm:p-8"
                >
                  <h2 className="font-display text-xl font-bold text-navy">
                    Send a business inquiry
                  </h2>
                  <p className="mt-1 mb-6 text-sm text-slate">
                    Tell us about your organization and the administrative
                    support you are looking for.
                  </p>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
