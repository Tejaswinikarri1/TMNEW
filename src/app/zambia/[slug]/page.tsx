import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ServicePageView } from "@/components/ServicePageView";
import { pageMeta } from "@/lib/seo";
import { zambiaServices } from "@/content/zambia";

export const dynamicParams = false;

export function generateStaticParams() {
  return zambiaServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = zambiaServices.find((s) => s.slug === slug);
  if (!page) return {};
  return pageMeta({ title: page.metaTitle, description: page.metaDescription, path: `/zambia/${page.slug}`, market: "zambia" });
}

export default async function ZambiaService({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = zambiaServices.find((s) => s.slug === slug);
  if (!page) notFound();
  return <ServicePageView market="zambia" page={page} all={zambiaServices} />;
}
