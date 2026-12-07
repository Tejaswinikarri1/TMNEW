import Link from "next/link";
import type { ServicePage, Section } from "@/content/types";
import { MARKETS, type MarketId } from "@/lib/site";
import { Breadcrumbs } from "./Breadcrumbs";
import { Band, CtaBand, ItemList, LinkCard, PageHero, SectionHead, Steps } from "./blocks";
import { JsonLd } from "./JsonLd";
import { serviceLd } from "@/lib/seo";
import { indiaBoundaries } from "@/content/india";

function SectionView({ section, index }: { section: Section; index: string }) {
  switch (section.kind) {
    case "list":
      return (
        <>
          <SectionHead index={index} title={section.heading} intro={section.intro} />
          <ItemList items={section.items} columns={section.items.length > 6 ? 2 : 1} />
        </>
      );
    case "groups":
      return (
        <>
          <SectionHead index={index} title={section.heading} intro={section.intro} />
          <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
            {section.groups.map((g) => (
              <div key={g.title}>
                <h3 className="t-h3 mb-3">{g.title}</h3>
                <ItemList items={g.items} columns={1} />
              </div>
            ))}
          </div>
        </>
      );
    case "steps":
      return (
        <>
          <SectionHead index={index} title={section.heading} intro={section.intro} />
          <Steps steps={section.steps} />
        </>
      );
    case "cards":
      return (
        <>
          <SectionHead index={index} title={section.heading} intro={section.intro} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {section.cards.map((c) => (
              <div key={c.title} className="card card-lift p-6">
                <h3 className="t-h3">{c.title}</h3>
                <p className="t-small mt-3">{c.text}</p>
              </div>
            ))}
          </div>
        </>
      );
    case "note":
      return (
        <>
          <SectionHead index={index} title={section.heading} />
          <div className="max-w-2xl space-y-4 text-body">
            {section.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </>
      );
    case "plans":
      return (
        <div id="growth-plans">
          <SectionHead index={index} title={section.heading} intro={section.intro} />
          <div className="grid gap-5 md:grid-cols-3">
            {section.plans.map((p) => (
              <div key={p.name} className="card p-6">
                <h3 className="t-h3">{p.name}</h3>
                <p className="t-small mt-3">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="t-small mt-6">{section.footnote}</p>
        </div>
      );
  }
}

export function ServicePageView({
  market,
  page,
  all,
}: {
  market: MarketId;
  page: ServicePage;
  all: ServicePage[];
}) {
  const m = MARKETS[market];
  const path = `${m.path}/${page.slug}`;
  const related = page.related.map((s) => all.find((x) => x.slug === s)).filter((x): x is ServicePage => Boolean(x));

  return (
    <>
      <JsonLd data={serviceLd({ name: page.title, description: page.metaDescription, path, market })} />
      <PageHero
        art={market === "india" ? (page.slug === "analytics-reporting" ? "analytics" : "restaurant") : page.slug.includes("media") || page.slug.includes("outdoor") || page.slug.includes("event") ? "media" : page.slug.includes("growth") || page.slug.includes("strategy") ? "growth" : "marketing"}
        crumbs={
          <Breadcrumbs
            items={[
              { name: "TM Digital", path: "/" },
              { name: m.name, path: m.path },
              { name: page.nav, path },
            ]}
          />
        }
        title={page.title}
        intro={page.intro}
      >
        <div className="enter enter-3 mt-8">
          <Link href={m.contactPath} className="btn-primary">
            {m.cta}
          </Link>
        </div>
      </PageHero>

      {page.sections.map((s, i) => (
        <Band key={s.heading} tone={i % 2 === 1 ? "raised" : "plain"}>
          <SectionView section={s} index={String(i + 1).padStart(2, "0")} />
        </Band>
      ))}

      {market === "india" ? (
        <Band>
          <SectionHead title="How we work with your restaurant" intro="The limits of the service, stated plainly." />
          <ItemList items={indiaBoundaries} columns={1} />
        </Band>
      ) : null}

      {related.length > 0 ? (
        <Band tone="raised">
          <SectionHead title="Related services" />
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <LinkCard key={r.slug} href={`${m.path}/${r.slug}`} title={r.nav} text={r.metaDescription.split(".")[0] + "."} />
            ))}
          </div>
        </Band>
      ) : null}

      <CtaBand
        heading={page.closing?.heading ?? (market === "zambia" ? "Start with a free audit" : "Start with a marketplace audit")}
        text={
          page.closing?.text ??
          (market === "zambia"
            ? "Tell us about your business and we will show you where the opportunities are."
            : "Tell us about your restaurant and outlets and we will review how your marketplace presence is set up.")
        }
        cta={m.cta}
        href={m.contactPath}
      />
    </>
  );
}
