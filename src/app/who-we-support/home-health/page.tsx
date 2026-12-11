import React from "react";
import { notFound } from "next/navigation";
import { HomeHealthView } from "@/components/inner/HomeHealthView";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSpecialtyBySlug } from "@/lib/wp/client";

const SLUG = "home-health";

export async function generateMetadata() {
  const specialty = await getSpecialtyBySlug(SLUG);
  if (!specialty) return {};
  return buildPageMetadata(specialty.seo);
}

export default async function HomeHealthPage() {
  const specialty = await getSpecialtyBySlug(SLUG);
  if (!specialty) notFound();
  return <HomeHealthView specialty={specialty} />;
}
