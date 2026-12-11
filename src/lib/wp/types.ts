export interface SeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  noindex?: boolean;
}

export interface WorkflowStep {
  step: number;
  label: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type ServiceIconKey =
  | "front-desk"
  | "intake"
  | "insurance"
  | "back-office";

export type SpecialtyIllustrationKey = "home-health" | "home-care";

export interface ServiceItem {
  slug: string;
  href: string;
  navLabel: string;
  h1: string;
  shortDescription: string;
  valueProposition: string;
  tasks: string[];
  workflowTitle: string;
  workflow: WorkflowStep[];
  escalationBoundary: string;
  faqs: FaqItem[];
  relatedLinks: { label: string; href: string }[];
  iconKey: ServiceIconKey;
  seo: SeoMeta;
}

export interface SpecialtyItem {
  slug: string;
  href: string;
  name: string;
  eyebrow: string;
  heroPromise: string;
  audience: string;
  shortDescription: string;
  leadTasks: string[];
  illustrativeScenario: {
    title: string;
    steps: string[];
    ownershipNote: string;
  };
  faqs: FaqItem[];
  relatedServices: { label: string; href: string }[];
  illustrationKey: SpecialtyIllustrationKey;
  seo: SeoMeta;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  publishedAt: string;
  updatedAt: string;
  authorName: string;
  category: string;
  readingTimeMinutes: number;
  featuredImage?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  seo: SeoMeta;
}

export interface HiringStep {
  number: string;
  title: string;
  description: string;
  outcome: string;
}
