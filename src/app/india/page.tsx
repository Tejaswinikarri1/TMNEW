import Image from "next/image";
import Link from "next/link";
import { Band, Container, CtaBand, ItemList, LinkCard, SectionHead, Split, Steps } from "@/components/blocks";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { getPortfolio } from "@/lib/content";
import { JsonLd } from "@/components/JsonLd";
import { marketLd, pageMeta } from "@/lib/seo";
import { MARKETS } from "@/lib/site";
import { indiaBoundaries, indiaHome as c } from "@/content/india";

export const metadata = pageMeta({
  title: c.metaTitle,
  description: c.metaDescription,
  path: "/india",
  market: "india",
});

export default async function IndiaHome() {
  const m = MARKETS.india;
  const work = await getPortfolio("india");
  const slides = work.flatMap((p) => p.images.map((im) => ({ ...im, label: p.title, caption: p.description })));
  return (
    <>
      <JsonLd data={marketLd("india")} />
      <section className="border-b border-line pb-16 pt-12 sm:pb-24 sm:pt-16">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="t-meta enter">{c.hero.eyebrow} · Hyderabad, Telangana</p>
              <h1 className="t-hero enter enter-2 mt-6 !text-[clamp(2.2rem,1.2rem+4vw,4.25rem)]">{c.hero.title}</h1>
              <p className="t-lead enter enter-3 mt-8">{c.hero.text}</p>
              <div className="enter enter-3 mt-10 flex flex-wrap gap-3">
                <Link href={m.contactPath} className="btn-primary">
                  Request a restaurant audit
                </Link>
                <Link href={m.contactPath} className="btn-secondary">
                  Discuss your requirements
                </Link>
              </div>
            </div>
            <div className="enter enter-2 overflow-hidden rounded-[22px] border border-line-strong">
              <Image src="/images/india-hero.webp" alt="TM Digital India, restaurant marketplace management" width={1600} height={1000} priority sizes="(min-width:1024px) 45vw, 100vw" className="h-auto w-full" />
            </div>
          </div>
        </Container>
      </section>

      <Band>
        <Split art="restaurant" flip>
        <SectionHead index="01" title="Restaurants and digital marketplaces" />
        <div className="max-w-2xl space-y-4 text-body">
          {c.intro.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <div className="card mt-10 max-w-2xl p-6">
          <p className="t-meta">Our objective</p>
          <p className="mt-3 text-body">{c.objective}</p>
        </div>
        </Split>
      </Band>

      <Band tone="raised">
        <SectionHead index="02" title="What we do" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.whatWeDo.map((s) => (
            <LinkCard key={s.title} href={`/india/${s.slug}`} title={s.title} text="" />
          ))}
        </div>
      </Band>

      <Band>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead index="03" title={c.audience.heading} intro={c.audience.lead} />
            <ItemList items={c.audience.groups} columns={1} />
          </div>
          <div>
            <SectionHead index="04" title="Where our role ends" intro="What the restaurant keeps responsibility for." />
            <ItemList items={indiaBoundaries} columns={1} />
          </div>
        </div>
      </Band>

      <Band tone="raised">
        <SectionHead index="05" title={c.approach.heading} />
        <Steps steps={c.approach.steps} />
      </Band>

      <Band>
        <SectionHead index="06" title="Portfolio and experience" intro="Reporting and dashboard views from marketplace work." />
        {slides.length > 0 ? (
          <div className="mb-8 max-w-4xl">
            <HeroSlideshow slides={slides} label="Marketplace reporting examples" aspect="aspect-[16/7]" />
          </div>
        ) : null}
        <Link href="/india/portfolio" className="btn-secondary">
          View portfolio
        </Link>
      </Band>

      <CtaBand heading={c.cta.heading} text={c.cta.text} cta="Request a restaurant audit" href={m.contactPath} secondary={{ label: "Discuss your requirements", href: m.contactPath }} />
    </>
  );
}
