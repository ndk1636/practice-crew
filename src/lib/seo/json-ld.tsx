import { SITE_CONFIG } from "@/lib/wp/seed-data";
import type { FaqItem, ServiceItem } from "@/lib/wp/types";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.domain}/`,
    logo: `${SITE_CONFIG.domain}/og-image.png`,
    description:
      "Dedicated healthcare virtual assistants for US medical practices, home health agencies, and home care agencies.",
    email: SITE_CONFIG.email,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebSiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.domain}/`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ServiceCatalogJsonLd({
  services,
}: {
  services: ServiceItem[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "PracticeCrew Healthcare Virtual Assistant Services",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.h1,
        description: service.shortDescription,
        url: `${SITE_CONFIG.domain}${service.href}`,
        provider: {
          "@type": "Organization",
          name: SITE_CONFIG.brandName,
        },
        areaServed: "US",
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; path: string }>;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.domain}${item.path}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd({ faqs }: { faqs: FaqItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ServiceJsonLd({ service }: { service: ServiceItem }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    description: service.shortDescription,
    url: `${SITE_CONFIG.domain}${service.href}`,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.domain}/`,
    },
    areaServed: "US",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
