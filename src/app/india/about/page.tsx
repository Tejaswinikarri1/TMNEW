import Link from "next/link";
import { Band, CtaBand, PageHero, SectionHead, Split } from "@/components/blocks";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/seo";
import { MARKETS } from "@/lib/site";
import { indiaAbout as a } from "@/content/india";

export const metadata = pageMeta({ title: a.metaTitle, description: a.metaDescription, path: "/india/about", market: "india" });

export default function IndiaAbout() {
  return (
    <>
      <PageHero
        art="restaurant"
        crumbs={
          <Breadcrumbs
            items={[
              { name: "TM Digital", path: "/" },
              { name: "India", path: "/india" },
              { name: "About", path: "/india/about" },
            ]}
          />
        }
        title="About TM Digital India"
        intro={a.intro}
      />
      <Band>
        <Split art="analytics">
          <SectionHead index="01" title="Who we are" />
          <div className="max-w-2xl space-y-4 text-body">
            {a.story.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </Split>
      </Band>
      <Band tone="raised">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { i: "02", h: "Our purpose", t: a.purpose },
            { i: "03", h: "Our mission", t: a.mission },
            { i: "04", h: "Our vision", t: a.vision },
          ].map((x) => (
            <div key={x.h} className="card card-lift p-7">
              <span className="ledger-index">{x.i}</span>
              <h2 className="t-h3 mt-3">{x.h}</h2>
              <p className="t-small mt-3">{x.t}</p>
            </div>
          ))}
        </div>
      </Band>
      <Band>
        <SectionHead index="05" title="Our core values" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {a.values.map((v) => (
            <div key={v.title} className="card card-lift p-6">
              <h3 className="t-h3">{v.title}</h3>
              <p className="t-small mt-2">{v.text}</p>
            </div>
          ))}
        </div>
      </Band>
      <Band tone="tint">
        <Split art="growth" flip>
          <SectionHead index="06" title="Our philosophy" />
          <p className="max-w-2xl text-body">{a.philosophy}</p>
          <p className="t-small mt-8">
            TM Digital India is part of TM Digital. Read the <Link href="/about" className="link-quiet">company story</Link>.
          </p>
        </Split>
      </Band>
      <CtaBand heading="Talk to the India team" text="Request an audit of your restaurant's marketplace setup." cta={MARKETS.india.cta} href={MARKETS.india.contactPath} />
    </>
  );
}
