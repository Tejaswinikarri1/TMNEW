import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ServicePageView } from "@/components/ServicePageView";
import { pageMeta } from "@/lib/seo";
import { indiaServices } from "@/content/india";

export const dynamicParams = false;

export function generateStaticParams() {
  return indiaServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = indiaServices.find((s) => s.slug === slug);
  if (!page) return {};
  return pageMeta({ title: page.metaTitle, description: page.metaDescription, path: `/india/${page.slug}`, market: "india" });
}

export default async function IndiaService({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = indiaServices.find((s) => s.slug === slug);
  if (!page) notFound();
  return <ServicePageView market="india" page={page} all={indiaServices} />;
}
