import Link from "next/link";
import { Band, Container, CtaBand, ItemList, LinkCard, SectionHead, Steps } from "@/components/blocks";
import { FounderProfile } from "@/components/FounderProfile";
import { Journey } from "@/components/Journey";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { JsonLd } from "@/components/JsonLd";
import { marketLd, pageMeta } from "@/lib/seo";
import { MARKETS } from "@/lib/site";
import { zambiaHome as c } from "@/content/zambia";

export const metadata = pageMeta({
  title: c.metaTitle,
  description: c.metaDescription,
  path: "/zambia",
  market: "zambia",
});

const slides = [
  { src: "/images/banner-attract.webp", alt: "Attract: get your business in front of the right audience", width: 1536, height: 1024, fit: "cover" as const, label: "Attract", caption: "Get your business in front of the right audience." },
  { src: "/images/banner-convert.webp", alt: "Convert: turn attention into enquiries, leads and customers", width: 1536, height: 1024, fit: "cover" as const, label: "Convert", caption: "Turn attention into enquiries, leads and customers." },
  { src: "/images/banner-measure.webp", alt: "Measure: understand what your marketing is actually producing", width: 1536, height: 1024, fit: "cover" as const, label: "Measure", caption: "Understand what your marketing is actually producing." },
  { src: "/images/banner-grow.webp", alt: "Grow: improve your marketing and customer acquisition over time", width: 1536, height: 1024, fit: "cover" as const, label: "Grow", caption: "Improve your marketing and customer acquisition over time." },
  { src: "/images/seo.webp", alt: "SEO: search engine optimisation, keywords, content and rankings", width: 1536, height: 1024, fit: "cover" as const, label: "SEO", caption: "Help customers find your business when they search." },
  { src: "/images/social.webp", alt: "Social media marketing across Instagram, Facebook, TikTok, YouTube, LinkedIn and X", width: 1536, height: 1024, fit: "cover" as const, label: "Social media", caption: "Build an audience and turn it into enquiries." },
];

export default function ZambiaHome() {
  const m = MARKETS.zambia;
  return (
    <>
      <JsonLd data={marketLd("zambia")} />
      <section className="border-b border-line pb-16 pt-16 sm:pb-24 sm:pt-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <p className="t-meta enter">{c.hero.eyebrow}</p>
              <h1 className="t-hero enter enter-2 mt-6 max-w-4xl">{c.hero.title}</h1>
              <p className="enter enter-3 mt-8 max-w-xl text-body">{c.hero.text}</p>
              <p className="enter enter-3 mt-4 max-w-xl text-body-2">{c.hero.text2}</p>
              <div className="enter enter-3 mt-10 flex flex-wrap gap-3">
                <Link href={m.contactPath} className="btn-primary">
                  {m.cta}
                </Link>
                <Link href="/zambia/business-growth-solutions" className="btn-secondary">
                  See our services
                </Link>
              </div>
            </div>
            <div className="enter enter-3">
              <HeroSlideshow slides={slides} label="How TM Digital helps businesses grow: Attract, Convert, Measure, Grow" priority />
            </div>
          </div>
        </Container>
      </section>

      <Band>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead index="01" title={c.problem.heading} intro={c.problem.lead} />
            <p className="t-meta mb-3">{c.problem.haveHeading}</p>
            <ItemList items={c.problem.have} columns={1} />
          </div>
          <div className="self-center space-y-4 text-body">
            {c.problem.text.map((t) => (
              <p key={t} className="max-w-xl">{t}</p>
            ))}
          </div>
        </div>
        <div className="mt-14">
          <p className="t-meta mb-4">The complete journey</p>
          <Journey />
        </div>
      </Band>

      <Band tone="raised">
        <SectionHead index="02" title={c.market.heading} intro={c.market.text} />
        <ul className="flex flex-wrap gap-2">
          {c.market.channels.map((ch) => (
            <li key={ch} className="rounded-[8px] border border-line px-3 py-2 text-sm text-body-2">
              {ch}
            </li>
          ))}
        </ul>
      </Band>

      <Band>
        <SectionHead index="03" title={c.framework.heading} />
        <div className="grid gap-5 md:grid-cols-2">
          {c.framework.parts.map((p) => (
            <div key={p.title} className="card card-lift p-6">
              <h3 className="t-h3 uppercase">{p.title}</h3>
              <p className="t-small mt-2">{p.text}</p>
              <ul className="mt-4 text-sm text-body">
                {p.items.map((it) => (
                  <li key={it} className="border-t border-line py-2">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Band>

      <Band tone="raised">
        <SectionHead index="04" title="Our business growth and digital marketing solutions" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.services.map((s) => (
            <LinkCard key={s.slug} href={`/zambia/${s.slug}`} title={s.title} text={s.text} />
          ))}
        </div>
      </Band>

      <Band>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead index="05" title={c.system.heading} intro={c.system.kicker} />
            <p className="mb-4 max-w-xl text-body">{c.system.lead}</p>
            <ItemList items={c.system.questions} columns={1} />
            <p className="mt-6 max-w-xl text-body">{c.system.close}</p>
          </div>
          <div>
            <SectionHead title="Our growth process" />
            <Steps steps={c.process} cols={1} />
          </div>
        </div>
      </Band>

      <Band tone="raised">
        <SectionHead index="06" title={c.auditPreview.heading} intro={c.auditPreview.text} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.auditPreview.areas.map((a) => (
            <div key={a.title} className="card card-lift p-5">
              <h3 className="t-h3">{a.title}</h3>
              <p className="t-small mt-2">{a.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link href={m.contactPath} className="btn-primary">
            {m.cta}
          </Link>
        </div>
      </Band>

      <Band>
        <SectionHead index="07" title="Growth plans built around your business" intro={c.plansIntro} />
        <ItemList items={c.plansBasis} columns={3} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {c.plans.map((p) => (
            <div key={p.name} className="card card-lift p-6">
              <h3 className="t-h3 uppercase">{p.name}</h3>
              <p className="t-small mt-3">{p.text}</p>
            </div>
          ))}
        </div>
        <p className="t-small mt-6">{c.plansFootnote}</p>
      </Band>

      <Band tone="raised">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead index="08" title={c.audience.heading} />
            <ItemList items={c.audience.groups} columns={1} />
          </div>
          <div>
            <SectionHead title="Industries" intro={c.sectorsIntro} />
            <ul className="flex flex-wrap gap-2">
              {c.sectors.map((s) => (
                <li key={s} className="rounded-[8px] border border-line px-3 py-2 text-sm text-body-2">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band>
        <SectionHead index="09" title={c.proof.heading} intro={c.proof.text} />
        <ul className="flex flex-wrap gap-2">
          {c.proof.measures.map((s) => (
            <li key={s} className="rounded-[8px] border border-line px-3 py-2 text-sm text-body-2">
              {s}
            </li>
          ))}
        </ul>
        <p className="t-small mt-6 max-w-xl">{c.proof.note}</p>
      </Band>

      <FounderProfile />

      <CtaBand heading={c.audit.heading} text={c.audit.text} cta={m.cta} href={m.contactPath} />
    </>
  );
}
