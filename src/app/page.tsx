import React from "react";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { ServiceCards } from "@/components/home/ServiceCards";
import { WhoWeSupportBands } from "@/components/home/WhoWeSupportBands";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Boundaries } from "@/components/home/Boundaries";
import { ProofCards } from "@/components/home/ProofCards";
import { PricingSection } from "@/components/home/PricingSection";
import { ProblemSolution } from "@/components/home/ProblemSolution";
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
    "Dedicated healthcare virtual assistants for US medical practices, home health and home care agencies: patient calls, scheduling, referrals and insurance.",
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
        <ProblemSolution />
        <ServiceCards />
        <WhoWeSupportBands />
        <HowItWorks />
        <Boundaries />
        <ProofCards />
        <InsightsSection />
        <PricingSection />
        <FAQ />
        <CTABanner />
      </main>

      <Footer />
      <StickyMobileCTA />
    </>
  );
}
