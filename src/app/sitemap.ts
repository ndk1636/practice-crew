import type { MetadataRoute } from "next";
import { getServices, getSpecialties } from "@/lib/wp/client";
import { SITE_CONFIG } from "@/lib/wp/seed-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.domain;
  const now = new Date();

  const staticRoutes = [
    "/",
    "/services/",
    "/who-we-support/",
    "/how-it-works/",
    "/about/",
    "/contact/",
    "/privacy/",
  ];

  const [services, specialties] = await Promise.all([
    getServices(),
    getSpecialties(),
  ]);

  const entries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
  }));

  for (const service of services) {
    entries.push({
      url: `${baseUrl}${service.href}`,
      lastModified: now,
    });
  }

  for (const specialty of specialties) {
    entries.push({
      url: `${baseUrl}${specialty.href}`,
      lastModified: now,
    });
  }

  return entries;
}
