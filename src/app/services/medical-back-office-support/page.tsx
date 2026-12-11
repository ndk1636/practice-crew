import React from "react";
import { notFound } from "next/navigation";
import { BackOfficeView } from "@/components/inner/BackOfficeView";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getServiceBySlug } from "@/lib/wp/client";

const SLUG = "medical-back-office-support";

export async function generateMetadata() {
  const service = await getServiceBySlug(SLUG);
  if (!service) return {};
  return buildPageMetadata(service.seo);
}

export default async function MedicalBackOfficeSupportPage() {
  const service = await getServiceBySlug(SLUG);
  if (!service) notFound();
  return <BackOfficeView service={service} />;
}
