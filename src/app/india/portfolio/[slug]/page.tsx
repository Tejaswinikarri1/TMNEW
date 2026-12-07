import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import { getPortfolio, getPortfolioItem } from "@/lib/content";
import { Band, CtaBand, PageHero } from "@/components/blocks";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/seo";
import { MARKETS } from "@/lib/site";

export async function generateStaticParams() {
  return (await getPortfolio("india")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getPortfolioItem((await params).slug);
  if (!p) return {};
  return pageMeta({
    title: `${p.title} | TM Digital India`,
    description: p.description,
    path: `/india/portfolio/${p.slug}`,
    market: "india",
    image: p.images[0]?.src,
  });
}

export default async function PortfolioDetail({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPortfolioItem((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHero
        art="analytics"
        crumbs={
          <Breadcrumbs
            items={[
              { name: "TM Digital", path: "/" },
              { name: "India", path: "/india" },
              { name: "Portfolio", path: "/india/portfolio" },
              { name: p.title, path: `/india/portfolio/${p.slug}` },
            ]}
          />
        }
        title={p.title}
        intro={[p.description]}
      >
        <p className="t-meta mt-6">
          {p.category}
          {p.clientName ? ` · ${p.clientName}` : ""}
          {p.projectDate ? ` · ${p.projectDate}` : ""}
        </p>
      </PageHero>
      <Band>
        <div className="grid gap-8">
          {p.images.map((img, i) => (
            <figure key={img.src} className="flex items-center justify-center rounded-[12px] border border-line bg-soft">
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                priority={i === 0}
                sizes="(min-width: 1200px) 1100px, 100vw"
                className={`w-full ${img.fit === "cover" ? "object-cover" : "object-contain"}`}
              />
            </figure>
          ))}
        </div>
        {p.verifiedOutcome ? (
          <p className="mt-10 max-w-2xl text-body">
            <span className="t-meta mr-3">Outcome</span>
            {p.verifiedOutcome}
          </p>
        ) : null}
        {p.body.trim() ? (
          <div className="prose-tm mt-10">
            <ReactMarkdown>{p.body}</ReactMarkdown>
          </div>
        ) : null}
      </Band>
      <CtaBand heading="Want this for your restaurant" text="Tell us about your outlets and we will review your marketplace setup." cta={MARKETS.india.cta} href={MARKETS.india.contactPath} />
    </>
  );
}
