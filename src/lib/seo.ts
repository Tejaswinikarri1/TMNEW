import type { Metadata } from "next";
import { SITE, absoluteUrl, type MarketId } from "./site";

type Meta = {
  title: string;
  description: string;
  path: string;
  market?: MarketId;
  noindex?: boolean;
  canonicalPath?: string;
  image?: string;
  type?: "website" | "article";
};

export function pageMeta({ title, description, path, market, noindex, canonicalPath, image, type = "website" }: Meta): Metadata {
  const url = absoluteUrl(canonicalPath ?? path);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type,
      locale: market === "zambia" ? "en_ZM" : market === "india" ? "en_IN" : "en",
      images: [{ url: absoluteUrl(image ?? "/opengraph-image"), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl(image ?? "/opengraph-image")] },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function serviceLd(opts: { name: string; description: string; path: string; market: MarketId }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { "@type": "Organization", name: SITE.name, url: absoluteUrl("/") },
    areaServed: opts.market === "zambia" ? { "@type": "Country", name: "Zambia" } : { "@type": "Country", name: "India" },
  };
}

/** Only verified, visible facts. No street address and no LocalBusiness type. */
export const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: SITE.name,
      url: absoluteUrl("/"),
      description: SITE.description,
      areaServed: [
        { "@type": "Country", name: "Zambia" },
        { "@type": "Country", name: "India" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      url: absoluteUrl("/"),
      name: SITE.name,
      publisher: { "@id": absoluteUrl("/#organization") },
    },
  ],
};

/** One per branch. Describes the service area only. No address or contact details are published as structured data. */
export function marketLd(market: MarketId) {
  const zambia = market === "zambia";
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": absoluteUrl(zambia ? "/zambia#service" : "/india#service"),
    name: zambia ? "TM Digital Zambia" : "TM Digital India",
    url: absoluteUrl(zambia ? "/zambia" : "/india"),
    description: zambia
      ? "Business growth, digital marketing, advertising, media and creative services for businesses in Lusaka and across Zambia."
      : "Swiggy and Zomato management, menu optimisation, marketplace advertising and reporting for restaurants in India.",
    parentOrganization: { "@id": absoluteUrl("/#organization") },
    areaServed: { "@type": "Country", name: zambia ? "Zambia" : "India" },
  };
}
