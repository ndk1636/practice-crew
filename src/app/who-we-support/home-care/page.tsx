import React from "react";
import { notFound } from "next/navigation";
import { HomeCareView } from "@/components/inner/HomeCareView";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSpecialtyBySlug } from "@/lib/wp/client";

const SLUG = "home-care";

export async function generateMetadata() {
  const specialty = await getSpecialtyBySlug(SLUG);
  if (!specialty) return {};
  return buildPageMetadata(specialty.seo);
}

export default async function HomeCarePage() {
  const specialty = await getSpecialtyBySlug(SLUG);
  if (!specialty) notFound();
  return <HomeCareView specialty={specialty} />;
}
