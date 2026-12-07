import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { Band, Container, CtaBand, SectionHead, Steps } from "@/components/blocks";
import { pageMeta } from "@/lib/seo";
import { MARKETS } from "@/lib/site";

export const metadata = pageMeta({
  title: "TM Digital | Business growth in Zambia and India",
  description:
    "TM Digital helps businesses grow. In Zambia: digital marketing, SEO, advertising, media and creative. In India: Swiggy and Zomato management for restaurants.",
  path: "/",
});

const panels = [
  {
    id: "zambia" as const,
    image: { src: "/images/banner-grow.webp", alt: "TM Digital Zambia: business growth, advertising, media and creative", width: 1536, height: 1024 },
    fit: "object-cover",
    summary: "Business growth, advertising, media and creative work for businesses in Lusaka and across Zambia.",
    points: ["Digital marketing and SEO", "Radio, TV and billboard advertising", "Creative, events and activations", "Free business growth audit"],
  },
  {
    id: "india" as const,
    image: { src: "/images/india-hero.webp", alt: "TM Digital India: restaurant marketplace management", width: 1600, height: 1000 },
    fit: "object-cover",
    summary: "Marketplace presence, menu work, advertising and reporting for restaurants on Swiggy and Zomato.",
    points: ["Marketplace management", "Menu optimisation", "Marketplace advertising", "Analytics and reporting"],
  },
];

export default function CorporateHome() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pb-20 pt-14 sm:pb-28 sm:pt-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="t-meta enter">TM Digital · Zambia · India</p>
              <h1 className="t-hero enter enter-2 mt-6 !text-[clamp(2.5rem,1.2rem+5vw,5rem)]">
                Digital strategy.
                <br />
                <span className="text-gold-bright">Business growth.</span>
              </h1>
              <p className="t-lead enter enter-3 mt-8">
                TM Digital is a business growth and marketing company. We help businesses attract customers, convert attention into enquiries and measure what is working, across digital, media, advertising and creative channels.
              </p>
              <div className="enter enter-3 mt-10 flex flex-wrap gap-3">
                <Link href={MARKETS.zambia.path} className="btn-primary">
                  I am in Zambia
                </Link>
                <Link href={MARKETS.india.path} className="btn-secondary">
                  I run a restaurant in India
                </Link>
              </div>
            </div>
            <div className="enter enter-2 relative overflow-hidden rounded-[22px] border border-line-strong bg-elevated p-6 sm:p-8">
              <div className="relative z-10 flex min-h-[360px] flex-col justify-center gap-6 sm:min-h-[390px]">
                <div>
                  <p className="t-meta font-semibold">TM DIGITAL</p>
                  <h2 className="t-h2 mt-3">Two markets. One approach.</h2>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { index: "01", title: "Business Growth" },
                    { index: "02", title: "Marketing" },
                    { index: "03", title: "Technology" },
                  ].map((item) => (
                    <div key={item.index} className="flex min-h-[76px] flex-col justify-between rounded-xl border border-line-strong bg-bg p-3 sm:p-4">
                      <span className="ledger-index">{item.index}</span>
                      <span className="text-xs font-semibold text-gold-bright sm:text-sm">{item.title}</span>
                    </div>
                  ))}
                </div>
                <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                  <div className="rounded-xl border border-line-strong bg-bg p-4 sm:p-5">
                    <h3 className="t-h3 text-gold-bright">Zambia</h3>
                    <p className="t-small mt-2">Marketing, media and business growth</p>
                    <p className="t-meta mt-3">TM Digital Zambia</p>
                  </div>
                  <div className="rounded-xl border border-line-strong bg-bg p-4 sm:p-5">
                    <h3 className="t-h3 text-gold-bright">India</h3>
                    <p className="t-small mt-2">Restaurant marketplace management</p>
                    <p className="t-meta mt-3">TM Digital India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Band>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead index="01" title="Who we are" intro="A growth-focused company with two branches and one standard." />
            <div className="max-w-xl space-y-4 text-body">
              <p>Being visible is not enough. A business can have a website, social pages and advertisements and still struggle to grow. TM Digital looks at the complete journey, from attention to leads to customers to growth.</p>
              <p>In <Link href="/zambia" className="link-quiet">Zambia</Link> we combine digital marketing, advertising, traditional media, creative production and business strategy. In <Link href="/india" className="link-quiet">India</Link> we manage restaurant presence on Swiggy and Zomato.</p>
              <Link href="/about" className="btn-secondary mt-2">About TM Digital</Link>
            </div>
          </div>
          <Image src="/images/banner-attract.webp" alt="TM Digital: attract the right audience" width={1536} height={1024} sizes="(min-width:1024px) 640px, 100vw" className="w-full rounded-[12px] border border-line" />
        </div>
      </Band>

      <Band tone="raised">
        <SectionHead index="02" title="Choose your market" intro="Each branch has its own services, plans and contact route." />
        <div className="grid gap-6 lg:grid-cols-2">
          {panels.map((p) => {
            const m = MARKETS[p.id];
            return (
              <article key={p.id} className="card card-lift group flex flex-col overflow-hidden">
                <Link href={m.path} aria-label={`Explore ${m.brand}`} className="relative block aspect-[16/9] overflow-hidden border-b border-line">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    width={p.image.width}
                    height={p.image.height}
                    sizes="(min-width:1024px) 560px, 100vw"
                    className={`size-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${p.fit}`}
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="t-meta">{m.name}</p>
                  <h2 className="t-h2 mt-3">
                    <Link href={m.path} className="hover:text-gold-bright">
                      {m.brand}
                    </Link>
                  </h2>
                  <p className="mt-4 text-body-2">{p.summary}</p>
                  <ul className="mt-6 flex-1 text-sm text-body">
                    {p.points.map((t) => (
                      <li key={t} className="border-t border-line py-2.5">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link href={m.path} className="btn-primary">
                      Explore {m.name}
                    </Link>
                    <Link href={m.contactPath} className="btn-secondary">
                      {m.cta}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Band>

      <Band tone="raised">
        <SectionHead index="03" title="What we do" intro="The same services you will find on each branch, in short." />
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="t-h3 mb-4">TM Digital Zambia</h3>
            <ul className="flex flex-wrap gap-2">
              {["Start, Grow and Scale plans", "Digital marketing and SEO", "Social media", "Google Ads and Meta Ads", "Radio, television and newspaper", "Outdoor and billboards", "Creative, photography and video", "Events and activations", "Business growth strategy and audits", "Market research"].map((t) => (
                <li key={t} className="rounded-[8px] border border-line px-3 py-2 text-sm text-body-2">{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="t-h3 mb-4">TM Digital India</h3>
            <ul className="flex flex-wrap gap-2">
              {["Swiggy and Zomato account management", "Menu optimisation and updates", "Pricing and catalogue improvement", "Complaint monitoring and feedback", "Marketplace advertising and promotions", "Product launches and customer acquisition", "Analytics and performance reports"].map((t) => (
                <li key={t} className="rounded-[8px] border border-line px-3 py-2 text-sm text-body-2">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band>
        <SectionHead index="04" title="How we work in both markets" intro="The same discipline applies whether it is a Lusaka retailer or a restaurant group." />
        <Steps
          cols={4}
          steps={[
            { title: "Audit", text: "We look at where the business stands: visibility, presence, customer journey." },
            { title: "Strategy", text: "We pick the channels and actions that fit your goals and budget." },
            { title: "Execute", text: "We run the work and keep you informed." },
            { title: "Measure", text: "We report on what is actually moving, then improve what works." },
          ]}
        />
      </Band>

      <Band tone="tint">
        <SectionHead index="05" title="A look at the work" intro="Creative from TM Digital Zambia and reporting views from TM Digital India." />
        <HeroSlideshow
          label="TM Digital highlights"
          aspect="aspect-[16/8]"
          slides={[
            { src: "/images/banner-attract.webp", alt: "TM Digital Zambia: attract the right audience", width: 1536, height: 1024, fit: "cover", label: "TM Digital Zambia", caption: "Attract, convert, measure and grow." },
            { src: "/portfolio/proof-06.webp", alt: "TM Digital India: weekly advertising sales and return summary", width: 1402, height: 630, fit: "contain", label: "TM Digital India", caption: "Marketplace advertising reporting for restaurants." },
            { src: "/images/banner-convert.webp", alt: "TM Digital Zambia: turn attention into enquiries and customers", width: 1536, height: 1024, fit: "cover", label: "TM Digital Zambia", caption: "Turn attention into enquiries, leads and customers." },
            { src: "/portfolio/proof-17.webp", alt: "TM Digital India: monthly net sales dashboard", width: 1600, height: 715, fit: "contain", label: "TM Digital India", caption: "Marketplace sales reporting for restaurants." },
          ]}
        />
      </Band>

      <Band tone="raised">
        <SectionHead index="06" title="What we believe" />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { t: "Growth is measured, not promised", d: "We agree what to track, report on it and improve what works." },
            { t: "Understand first, advertise second", d: "We recommend advertising when there is a clear business objective, not simply because there is a budget." },
            { t: "Built around your business", d: "No single formula fits every business. Plans follow your industry, audience, budget and goals." },
          ].map((b) => (
            <div key={b.t} className="card card-lift p-6">
              <h3 className="t-h3">{b.t}</h3>
              <p className="t-small mt-3">{b.d}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band tone="tint">
        <SectionHead index="07" title="More about TM Digital" />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { href: "/about", title: "About us", text: "Who we are, our mission and how the two branches fit together." },
            { href: "/insights", title: "Insights", text: "Guides on digital marketing and business growth." },
            { href: "/contact", title: "Contact", text: "Choose Zambia or India and reach the right team." },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="card card-lift group p-6 transition-colors hover:bg-soft">
              <span className="t-h3 block">{c.title}</span>
              <span className="t-small mt-2 block">{c.text}</span>
              <span className="mt-5 flex items-center gap-2 text-sm text-gold-muted group-hover:text-gold-bright">
                Open <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </Band>

      <CtaBand
        heading="Not sure where to start?"
        text="Tell us about your business and we will point you to the right team."
        cta="Contact TM Digital"
        href="/contact"
      />
    </>
  );
}
