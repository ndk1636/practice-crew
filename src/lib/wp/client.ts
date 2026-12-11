import {
  BLOG_POSTS_SEED,
  SERVICES_SEED,
  SPECIALTIES_SEED,
} from "./seed-data";
import type { BlogPost, ServiceItem, SpecialtyItem } from "./types";

const WP_API_URL = process.env.WP_API_URL?.replace(/\/$/, "");

interface WPRawPost {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  yoast_head_json?: {
    title?: string;
    description?: string;
    og_image?: Array<{ url: string; width?: number; height?: number }>;
  };
  _embedded?: {
    author?: Array<{ name: string }>;
    "wp:term"?: Array<Array<{ name: string }>>;
    "wp:featuredmedia"?: Array<{
      source_url: string;
      alt_text?: string;
      media_details?: { width?: number; height?: number };
    }>;
  };
  acf?: Record<string, unknown>;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function estimateReadingTime(html: string): number {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

async function fetchWP<T>(
  endpoint: string,
  tags: string[],
  revalidateSeconds = 3600
): Promise<T | null> {
  if (!WP_API_URL) return null;

  try {
    const res = await fetch(`${WP_API_URL}${endpoint}`, {
      next: {
        revalidate: revalidateSeconds,
        tags,
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function mapWPPostToBlogPost(raw: WPRawPost): BlogPost {
  const featured = raw._embedded?.["wp:featuredmedia"]?.[0];
  const category = raw._embedded?.["wp:term"]?.[0]?.[0]?.name || "Healthcare Operations";
  const authorName = raw._embedded?.author?.[0]?.name || "PracticeCrew Team";
  const cleanTitle = stripHtml(raw.title.rendered);
  const cleanExcerpt = stripHtml(raw.excerpt.rendered);

  return {
    id: raw.id,
    slug: raw.slug,
    title: cleanTitle,
    excerpt: cleanExcerpt,
    contentHtml: raw.content.rendered,
    publishedAt: raw.date,
    updatedAt: raw.modified,
    authorName,
    category,
    readingTimeMinutes: estimateReadingTime(raw.content.rendered),
    featuredImage: featured
      ? {
          url: featured.source_url,
          alt: featured.alt_text || cleanTitle,
          width: featured.media_details?.width,
          height: featured.media_details?.height,
        }
      : undefined,
    seo: {
      title: raw.yoast_head_json?.title || `${cleanTitle} – PracticeCrew`,
      description: raw.yoast_head_json?.description || cleanExcerpt,
      canonicalPath: `/blog/${raw.slug}/`,
      ogImage: raw.yoast_head_json?.og_image?.[0]?.url || featured?.source_url,
    },
  };
}

/**
 * Fetches all Services. Uses WordPress custom post type `/services` when WP_API_URL
 * is live and configured with ACF fields; seamlessly falls back to approved seed data.
 */
export async function getServices(): Promise<ServiceItem[]> {
  const wpServices = await fetchWP<WPRawPost[]>(
    "/services?per_page=20&_embed",
    ["wp-services"]
  );

  if (!wpServices || wpServices.length === 0) {
    return SERVICES_SEED;
  }

  return wpServices.map((item) => {
    const fallback =
      SERVICES_SEED.find((s) => s.slug === item.slug) ?? SERVICES_SEED[0];
    const acf = item.acf ?? {};
    const title = stripHtml(item.title.rendered) || fallback.h1;
    const excerpt = stripHtml(item.excerpt.rendered) || fallback.shortDescription;

    return {
      ...fallback,
      slug: item.slug,
      href: `/services/${item.slug}/`,
      h1: title,
      shortDescription: excerpt,
      valueProposition:
        typeof acf.value_proposition === "string"
          ? acf.value_proposition
          : fallback.valueProposition,
      seo: {
        title: item.yoast_head_json?.title || `${title} – PracticeCrew`,
        description: item.yoast_head_json?.description || excerpt,
        canonicalPath: `/services/${item.slug}/`,
        ogImage: item.yoast_head_json?.og_image?.[0]?.url,
      },
    };
  });
}

export async function getServiceBySlug(
  slug: string
): Promise<ServiceItem | undefined> {
  const services = await getServices();
  return services.find((s) => s.slug === slug);
}

export async function getSpecialties(): Promise<SpecialtyItem[]> {
  return SPECIALTIES_SEED;
}

export async function getSpecialtyBySlug(
  slug: string
): Promise<SpecialtyItem | undefined> {
  return SPECIALTIES_SEED.find((s) => s.slug === slug);
}

export async function getBlogPosts(limit = 12): Promise<BlogPost[]> {
  const wpPosts = await fetchWP<WPRawPost[]>(
    `/posts?per_page=${limit}&_embed`,
    ["wp-posts"],
    1800
  );

  if (!wpPosts || wpPosts.length === 0) {
    return BLOG_POSTS_SEED.slice(0, limit);
  }

  return wpPosts.map(mapWPPostToBlogPost);
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | undefined> {
  const wpPosts = await fetchWP<WPRawPost[]>(
    `/posts?slug=${encodeURIComponent(slug)}&_embed`,
    ["wp-posts", `wp-post-${slug}`],
    1800
  );

  if (wpPosts && wpPosts.length > 0) {
    return mapWPPostToBlogPost(wpPosts[0]);
  }

  return BLOG_POSTS_SEED.find((p) => p.slug === slug);
}
