import React from "react";
import Link from "next/link";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { Breadcrumbs } from "@/components/inner/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Privacy Policy – PracticeCrew",
  description:
    "Review how PracticeCrew handles business inquiry information on practicecrew.net, our non-PHI submission policy, and pending legal disclosures.",
  canonicalPath: "/privacy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />

      <main id="main-content" className="flex-1 bg-white">
        <section className="border-b border-border bg-mint-soft/50 py-12 sm:py-16">
          <div className="mx-auto max-w-[920px] px-5 sm:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Privacy Policy", path: "/privacy/" },
              ]}
            />
            <p className="text-xs font-bold tracking-[0.14em] text-teal uppercase">
              Privacy &amp; Data Practices
            </p>
            <h1 className="mt-3 font-display text-[2.2rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-navy sm:text-[2.75rem]">
              Privacy Policy
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              This page describes the information PracticeCrew collects through{" "}
              <span className="font-semibold text-navy">practicecrew.net</span>{" "}
              and highlights legal disclosures pending final business and legal
              counsel sign-off prior to public launch.
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-[920px] space-y-10 px-5 text-[0.9625rem] leading-[1.7] text-slate sm:px-8">
            {/* Business / Legal Approval Banner */}
            <div className="rounded-xl border border-teal/30 bg-mint p-5 text-sm text-navy">
              <p className="font-bold">
                Pending Business &amp; Legal Approval Notice
              </p>
              <p className="mt-1.5 leading-relaxed text-slate">
                Before commercial launch, PracticeCrew&apos;s business and legal
                owners must confirm the formal legal entity name, registered
                mailing address, data retention schedule, third-party
                sub-processors (such as calendar, CRM, and email providers), and
                applicable state or federal privacy disclosures.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy">
                1. Information Collected on This Website
              </h2>
              <p className="mt-3">
                When you submit a business inquiry through our{" "}
                <Link
                  href="/contact/"
                  className="font-semibold text-teal underline underline-offset-2"
                >
                  Contact page
                </Link>
                , we collect only the business details you choose to provide:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>Your name and work email address</li>
                <li>Your practice or healthcare agency name</li>
                <li>Optional business phone number</li>
                <li>
                  Your organization specialty, support area of interest, and
                  business inquiry message
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy">
                2. Do Not Submit Patient Health Information (PHI)
              </h2>
              <p className="mt-3">
                Our website forms and public contact email (
                <a
                  href="mailto:hello@practicecrew.net"
                  className="font-semibold text-teal underline underline-offset-2"
                >
                  hello@practicecrew.net
                </a>
                ) are intended solely for general business inquiries. Please do
                not include patient names, medical records, insurance member
                IDs, or any protected health information (PHI) in website forms
                or introductory emails.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy">
                3. How Business Inquiry Information Is Used
              </h2>
              <p className="mt-3">
                Information submitted through business inquiry channels is used
                solely to respond to your consultation request, evaluate role
                fit, and coordinate discovery calls.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy">
                4. Website Analytics
              </h2>
              <p className="mt-3">
                {/* [VERIFY] Confirm final analytics provider and cookie banner requirements before launch */}
                Booking-button interaction events are configured to avoid
                sending form field values, contact details, or patient
                information into analytics.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-navy">
                5. Items Pending Final Legal &amp; Operations Confirmation
              </h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>
                  {/* [VERIFY] Legal entity name & physical address */}
                  Registered legal entity name and physical mailing address
                </li>
                <li>
                  {/* [VERIFY] Approved CRM, email, and calendar scheduling processors */}
                  Final list of approved calendar, email, and CRM processors
                </li>
                <li>
                  {/* [VERIFY] Data retention periods and deletion request workflow */}
                  Confirmed inquiry retention schedule and formal deletion
                  process
                </li>
                <li>
                  {/* [VERIFY] Effective date upon final legal review */}
                  Formal effective date upon final legal review
                </li>
              </ul>
            </div>

            <div className="border-t border-border pt-8">
              <h2 className="font-display text-xl font-bold text-navy">
                6. Contact for Privacy Questions
              </h2>
              <p className="mt-3">
                If you have questions about this notice or wish to request
                updates to a business inquiry, email{" "}
                <a
                  href="mailto:hello@practicecrew.net"
                  className="font-semibold text-teal underline underline-offset-2"
                >
                  hello@practicecrew.net
                </a>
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
