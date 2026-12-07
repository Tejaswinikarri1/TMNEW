import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getInsight, getInsights } from "@/lib/content";
import { ArticleView, relatedFor } from "@/components/InsightViews";
import { pageMeta } from "@/lib/seo";

export async function generateStaticParams() {
  return (await getInsights()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = await getInsight((await params).slug);
  if (!a) return {};
  return pageMeta({
    title: `${a.seoTitle ?? a.title} | TM Digital`,
    description: a.seoDescription ?? a.excerpt,
    path: `/insights/${a.slug}`,
    image: a.cover?.src,
    type: "article",
  });
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [a, all] = await Promise.all([getInsight(slug), getInsights()]);
  if (!a) notFound();
  return (
    <ArticleView
      a={a}
      related={relatedFor(all, a)}
      base="/insights"
      crumbs={[
        { name: "TM Digital", path: "/" },
        { name: "Insights", path: "/insights" },
        { name: a.title, path: `/insights/${a.slug}` },
      ]}
    />
  );
}
