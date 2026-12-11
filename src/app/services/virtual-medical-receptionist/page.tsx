import React from "react";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/inner/ServiceDetailTemplate";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getServiceBySlug } from "@/lib/wp/client";

const SLUG = "virtual-medical-receptionist";

export async function generateMetadata() {
  const service = await getServiceBySlug(SLUG);
  if (!service) return {};
  return buildPageMetadata(service.seo);
}

export default async function VirtualMedicalReceptionistPage() {
  const service = await getServiceBySlug(SLUG);
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
