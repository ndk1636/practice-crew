import React from "react";
import { notFound } from "next/navigation";
import { IntakeReferralsView } from "@/components/inner/IntakeReferralsView";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getServiceBySlug } from "@/lib/wp/client";

const SLUG = "patient-intake-referrals";

export async function generateMetadata() {
  const service = await getServiceBySlug(SLUG);
  if (!service) return {};
  return buildPageMetadata(service.seo);
}

export default async function PatientIntakeReferralsPage() {
  const service = await getServiceBySlug(SLUG);
  if (!service) notFound();
  return <IntakeReferralsView service={service} />;
}
