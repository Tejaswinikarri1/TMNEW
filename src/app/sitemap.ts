import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { zambiaServices } from "@/content/zambia";
import { indiaServices } from "@/content/india";
import { getInsights, getPortfolio } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed = [
    "/",
    "/about",
    "/markets",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
    "/zambia",
    ...zambiaServices.map((s) => `/zambia/${s.slug}`),
    "/zambia/insights",
    "/zambia/contact",
    "/india",
    "/india/about",
    ...indiaServices.map((s) => `/india/${s.slug}`),
    "/india/portfolio",
    "/india/contact",
  ];
  const [insights, portfolio] = await Promise.all([getInsights(), getPortfolio("india")]);
  const now = new Date();
  return [
    ...fixed.map((p) => ({ url: absoluteUrl(p), lastModified: now })),
    // Zambia article views point their canonical at /insights/[slug], so only the canonical is listed.
    ...insights.map((a) => ({ url: absoluteUrl(`/insights/${a.slug}`), lastModified: new Date(a.publishedAt) })),
    ...portfolio.map((p) => ({ url: absoluteUrl(`/india/portfolio/${p.slug}`), lastModified: now })),
  ];
}
