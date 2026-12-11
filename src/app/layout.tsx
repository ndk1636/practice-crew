import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { OrganizationJsonLd } from "@/lib/seo/json-ld";
import { isIndexingAllowed } from "@/lib/seo/indexing";
import { SITE_CONFIG } from "@/lib/wp/seed-data";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  manifest: "/manifest.webmanifest",
  title: {
    default: "Healthcare Virtual Assistants for Medical Practices – PracticeCrew",
    template: "%s",
  },
  description:
    "Get a dedicated healthcare virtual assistant to answer patient calls, schedule visits, process referrals, verify insurance, and keep your back office moving.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/`,
  },
  robots: isIndexingAllowed()
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <OrganizationJsonLd />
        {children}
      </body>
    </html>
  );
}
