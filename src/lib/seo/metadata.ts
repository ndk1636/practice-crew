import type { Metadata } from "next";
import { isIndexingAllowed } from "@/lib/seo/indexing";
import { SITE_CONFIG } from "@/lib/wp/seed-data";
import type { SeoMeta } from "@/lib/wp/types";

export function buildPageMetadata(seo: SeoMeta): Metadata {
  const canonicalUrl = `${SITE_CONFIG.domain}${seo.canonicalPath}`;
  const ogImage = seo.ogImage || "/og-image.png";
  const allowIndex = isIndexingAllowed() && !seo.noindex;

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: allowIndex
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [ogImage],
    },
  };
}
