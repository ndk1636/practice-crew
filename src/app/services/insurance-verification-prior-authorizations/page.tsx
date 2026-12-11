import React from "react";
import { notFound } from "next/navigation";
import { InsuranceAuthView } from "@/components/inner/InsuranceAuthView";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getServiceBySlug } from "@/lib/wp/client";

const SLUG = "insurance-verification-prior-authorizations";

export async function generateMetadata() {
  const service = await getServiceBySlug(SLUG);
  if (!service) return {};
  return buildPageMetadata(service.seo);
}

export default async function InsuranceVerificationPage() {
  const service = await getServiceBySlug(SLUG);
  if (!service) notFound();
  return <InsuranceAuthView service={service} />;
}
