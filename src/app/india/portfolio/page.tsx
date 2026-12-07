import { getPortfolio } from "@/lib/content";
import { Band, CtaBand, PageHero } from "@/components/blocks";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PortfolioGrid, type GridItem } from "@/components/PortfolioViews";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { pageMeta } from "@/lib/seo";
import { MARKETS } from "@/lib/site";
import { indiaPortfolioCategories, indiaPortfolioIntro as pi } from "@/content/india";
import { ItemList, SectionHead, Split } from "@/components/blocks";

export const metadata = pageMeta({
  title: "Portfolio and Experience | TM Digital India",
  description: "Work and experience from TM Digital India in restaurant marketplace management, reporting and growth.",
  path: "/india/portfolio",
  market: "india",
});

export default async function Portfolio() {
  const items = await getPortfolio("india");
  const grid: GridItem[] = items.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    description: p.description,
    clientName: p.clientName,
    projectDate: p.projectDate,
    verifiedOutcome: p.verifiedOutcome,
    image: p.images[0]!,
    imageCount: p.images.length,
  }));
  const used = Array.from(new Set(grid.map((g) => g.category)));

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
            ]}
          />
        }
        title={pi.title}
        intro={pi.intro}
      />
      {grid.length > 0 ? (
        <Band>
          <HeroSlideshow
            slides={items.flatMap((p) => p.images.map((im) => ({ ...im, label: p.title, caption: p.description })))}
            label="Portfolio slideshow"
            aspect="aspect-[16/7]"
          />
        </Band>
      ) : null}
      <Band>
        {grid.length === 0 ? (
          <div className="card max-w-2xl p-8 sm:p-10">
            <h2 className="t-h3">The portfolio is being curated</h2>
            <p className="mt-3 text-body-2">
              We are selecting projects that clients have approved for publication. Each one will appear here with its category and a short description.
            </p>
            <p className="t-small mt-6">Work we will show falls under: {indiaPortfolioCategories.join(", ")}.</p>
          </div>
        ) : (
          <PortfolioGrid items={grid} categories={used} />
        )}
      </Band>
      <Band tone="raised">
        <SectionHead index="01" title="Selected experience" />
        <div className="grid gap-8 lg:grid-cols-3">
          {pi.experience.map((e) => (
            <div key={e.title}>
              <h3 className="t-h3">{e.title}</h3>
              <p className="t-small mb-3 mt-2">{e.lead}</p>
              <ItemList items={e.items} columns={1} />
            </div>
          ))}
        </div>
      </Band>
      <Band>
        <SectionHead index="02" title="Selected projects" />
        <div className="grid gap-5 sm:grid-cols-2">
          {pi.projects.map((p) => (
            <div key={p.title} className="card card-lift p-6">
              <h3 className="t-h3">{p.title}</h3>
              <p className="t-small mt-3">{p.text}</p>
            </div>
          ))}
        </div>
      </Band>
      <Band tone="tint">
        <Split art="insights">
          <SectionHead index="03" title="Our commitment" />
          <div className="max-w-2xl space-y-4 text-body">
            {pi.commitment.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </Split>
      </Band>
      <CtaBand
        heading="Want this for your restaurant"
        text="Tell us about your outlets and marketplace listings and we will review how they are set up."
        cta={MARKETS.india.cta}
        href={MARKETS.india.contactPath}
      />
    </>
  );
}
