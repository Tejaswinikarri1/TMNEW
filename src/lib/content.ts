import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { MarketId } from "./site";

const ROOT = path.join(process.cwd(), "content");

export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  market: MarketId | "shared";
  category: string;
  author: string;
  publishedAt: string;
  cover?: { src: string; alt: string; width: number; height: number };
  seoTitle?: string;
  seoDescription?: string;
  readingMinutes: number;
};

export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** contain for dashboards and reports, cover for photography */
  fit: "contain" | "cover";
};

export type PortfolioItem = {
  slug: string;
  title: string;
  category: string;
  market: MarketId;
  description: string;
  body: string;
  images: PortfolioImage[];
  clientName?: string;
  projectDate?: string;
  verifiedOutcome?: string;
  sortOrder: number;
};

async function readDir(dir: string) {
  try {
    const names = await fs.readdir(path.join(ROOT, dir));
    return names.filter((n) => n.endsWith(".md") && !n.startsWith("_"));
  } catch {
    return [];
  }
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** A draft, a future date or a missing required field keeps an article off the site. */
export async function getInsights(): Promise<Insight[]> {
  const out: Insight[] = [];
  for (const file of await readDir("insights")) {
    const raw = await fs.readFile(path.join(ROOT, "insights", file), "utf8");
    const { data, content } = matter(raw);
    if (data.status !== "published") continue;
    const title = str(data.title);
    const excerpt = str(data.excerpt);
    const publishedAt = data.publishedAt instanceof Date ? data.publishedAt.toISOString().slice(0, 10) : str(data.publishedAt);
    if (!title || !excerpt || !publishedAt || publishedAt > new Date().toISOString().slice(0, 10)) continue;
    const market = data.market === "zambia" || data.market === "india" ? data.market : "shared";
    const cover = data.cover && data.cover.src && data.cover.alt ? data.cover : undefined;
    out.push({
      slug: file.replace(/\.md$/, ""),
      title,
      excerpt,
      body: content,
      market,
      category: str(data.category) || "Business Growth",
      author: str(data.author) || "TM Digital",
      publishedAt,
      cover,
      seoTitle: str(data.seoTitle) || undefined,
      seoDescription: str(data.seoDescription) || undefined,
      readingMinutes: Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 220)),
    });
  }
  return out.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export async function getInsight(slug: string) {
  return (await getInsights()).find((a) => a.slug === slug) ?? null;
}

/** Items need approved: true, a title, a description and at least one image with alt text. */
export async function getPortfolio(market: MarketId = "india"): Promise<PortfolioItem[]> {
  const out: PortfolioItem[] = [];
  for (const file of await readDir("portfolio")) {
    const raw = await fs.readFile(path.join(ROOT, "portfolio", file), "utf8");
    const { data, content } = matter(raw);
    if (data.status !== "published" || data.approved !== true) continue;
    if ((data.market ?? "india") !== market) continue;
    const images: PortfolioImage[] = Array.isArray(data.images)
      ? data.images
          .filter((i: Record<string, unknown>) => i && str(i.src) && str(i.alt) && Number(i.width) > 0 && Number(i.height) > 0)
          .map((i: Record<string, unknown>) => ({
            src: str(i.src),
            alt: str(i.alt),
            width: Number(i.width),
            height: Number(i.height),
            fit: i.fit === "cover" ? "cover" : "contain",
          }))
      : [];
    const title = str(data.title);
    const description = str(data.description);
    if (!title || !description || images.length === 0) continue;
    out.push({
      slug: file.replace(/\.md$/, ""),
      title,
      category: str(data.category) || "Digital Growth",
      market,
      description,
      body: content,
      images,
      clientName: data.clientApproved === true ? str(data.clientName) || undefined : undefined,
      projectDate: data.projectDate instanceof Date ? data.projectDate.toISOString().slice(0, 10) : str(data.projectDate) || undefined,
      verifiedOutcome: data.outcomeApproved === true ? str(data.verifiedOutcome) || undefined : undefined,
      sortOrder: Number(data.sortOrder) || 0,
    });
  }
  return out.sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getPortfolioItem(slug: string, market: MarketId = "india") {
  return (await getPortfolio(market)).find((p) => p.slug === slug) ?? null;
}
