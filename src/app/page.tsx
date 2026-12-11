import React from "react";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { ServiceCards } from "@/components/home/ServiceCards";
import { WhoWeSupportBands } from "@/components/home/WhoWeSupportBands";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Boundaries } from "@/components/home/Boundaries";
import { ProofCards } from "@/components/home/ProofCards";
import { PricingTeaser } from "@/components/home/PricingTeaser";
import { InsightsSection } from "@/components/home/InsightsSection";
import { FAQ } from "@/components/home/FAQ";
import { CTABanner } from "@/components/home/CTABanner";
import { Footer } from "@/components/home/Footer";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { FaqJsonLd, WebSiteJsonLd } from "@/lib/seo/json-ld";
import { HOME_FAQS } from "@/lib/home-content";

export const metadata = buildPageMetadata({
  title: "Healthcare Virtual Assistants for Medical Practices – PracticeCrew",
  description:
    "Dedicated healthcare virtual assistants to answer patient calls, schedule visits, process referrals, verify insurance, and handle back-office support.",
  canonicalPath: "/",
});

export default function HomePage() {
  return (
    <>
      <WebSiteJsonLd />
      <FaqJsonLd faqs={HOME_FAQS} />

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <ServiceCards />
        <WhoWeSupportBands />
        <HowItWorks />
        <Boundaries />
        <ProofCards />
        <PricingTeaser />
        <InsightsSection />
        <FAQ />
        <CTABanner />
      </main>

      <Footer />
      <StickyMobileCTA />
    </>
  );
}
