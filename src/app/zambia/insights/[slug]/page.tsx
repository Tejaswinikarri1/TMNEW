import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getInsight, getInsights } from "@/lib/content";
import { ArticleView, relatedFor } from "@/components/InsightViews";
import { pageMeta } from "@/lib/seo";

async function zambiaInsights() {
  return (await getInsights()).filter((a) => a.market === "zambia" || a.market === "shared");
}

export async function generateStaticParams() {
  return (await zambiaInsights()).map((a) => ({ slug: a.slug }));
}

/** The canonical home of every article is /insights/[slug]. This view only adds Zambia context. */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = await getInsight((await params).slug);
  if (!a || (a.market !== "zambia" && a.market !== "shared")) return {};
  return pageMeta({
    title: `${a.seoTitle ?? a.title} | TM Digital Zambia`,
    description: a.seoDescription ?? a.excerpt,
    path: `/zambia/insights/${a.slug}`,
    canonicalPath: `/insights/${a.slug}`,
    market: "zambia",
    image: a.cover?.src,
    type: "article",
  });
}

export default async function ZambiaArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await zambiaInsights();
  const a = all.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <ArticleView
      a={a}
      related={relatedFor(all, a)}
      base="/zambia/insights"
      crumbs={[
        { name: "TM Digital", path: "/" },
        { name: "Zambia", path: "/zambia" },
        { name: "Insights", path: "/zambia/insights" },
        { name: a.title, path: `/zambia/insights/${a.slug}` },
      ]}
    />
  );
}
