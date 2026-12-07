import Image from "next/image";
import Link from "next/link";
import { Band, CtaBand, ItemList, PageHero, SectionHead } from "@/components/blocks";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FounderProfile } from "@/components/FounderProfile";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About TM Digital | Who we are, mission and vision",
  description:
    "TM Digital is a business growth and marketing company with branches in Zambia and India. Our purpose, mission, vision, approach and long-term ambition.",
  path: "/about",
});

const approach = [
  { t: "Understand", d: "We learn about your business, your customers and your market before we recommend anything." },
  { t: "Audit", d: "We identify weaknesses, missed opportunities and areas for improvement." },
  { t: "Strategize", d: "We create a plan around your objectives, your audience and your budget." },
  { t: "Execute", d: "We implement the right marketing, advertising and media solutions for the plan." },
  { t: "Measure", d: "We track meaningful indicators such as enquiries, leads, traffic, conversions and campaign performance." },
  { t: "Improve", d: "We optimize what works and change what doesn't." },
  { t: "Grow", d: "We keep working toward stronger, more sustainable business performance." },
];

const beliefs = [
  { t: "Visibility is not the goal", d: "A business can have a website, social media pages and advertisements and still struggle to grow. The question is whether marketing efforts are creating business growth." },
  { t: "Growth is measured, not promised", d: "Businesses should understand what their marketing investment is producing, so we agree what to measure and report on it." },
  { t: "Advertising needs a business reason", d: "We do not recommend advertising simply because there is a budget. We recommend it when there is a clear business objective." },
  { t: "No single formula", d: "Every business is different. Plans are shaped around your industry, audience, competition, current performance, budget and goals." },
];

export default function About() {
  return (
    <>
      <PageHero
        art="growth"
        crumbs={<Breadcrumbs items={[{ name: "TM Digital", path: "/" }, { name: "About Us", path: "/about" }]} />}
        title="About TM Digital"
        intro={[
          "Digital Strategy. Business Growth.",
          "TM Digital is a business growth and marketing company helping businesses reach more customers, build stronger brands and improve their marketing performance. We combine digital marketing, advertising, media, creative services and business strategy to create practical growth solutions.",
        ]}
      />

      <Band>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead index="01" title="Who we are" intro="A growth-focused company." />
            <div className="max-w-xl space-y-4 text-body">
              <p>TM Digital is a company built around one question: is your marketing helping your business grow? We help businesses connect with their audiences through both digital and traditional channels.</p>
              <p>Our work spans SEO, websites, Google and Meta advertising, social media, radio, television, billboards, YouTube, influencer marketing, content, events and public relations.</p>
              <p>TM Digital is the parent brand of two branches. <Link href="/zambia" className="link-quiet">TM Digital Zambia</Link> serves businesses in Lusaka and across Zambia. <Link href="/india" className="link-quiet">TM Digital India</Link> manages the marketplace presence of restaurants on Swiggy and Zomato.</p>
            </div>
          </div>
          <Image
            src="/images/banner-attract.webp"
            alt="TM Digital: attract the right audience through digital and traditional channels"
            width={1280}
            height={832}
            sizes="(min-width:1024px) 640px, 100vw"
            className="w-full rounded-[12px] border border-line"
          />
        </div>
      </Band>

      <Band tone="raised">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead index="02" title="Our purpose" intro="Being visible is not enough." />
            <div className="max-w-xl space-y-4 text-body">
              <p>A business can be online, advertised and well presented and still not grow. We exist to close that gap.</p>
              <p className="font-display text-lg font-semibold uppercase leading-snug text-gold">Visibility → Attention → Leads → Customers → Growth</p>
              <p>We focus on understanding the business first, then creating the strategy and marketing systems needed to move it forward along that path, one stage at a time.</p>
            </div>
          </div>
          <div>
            <SectionHead index="03" title="Why we exist" intro="Marketing with a business purpose." />
            <div className="max-w-xl space-y-4 text-body">
              <p>Customers discover businesses in many ways. Some search Google. Some use Facebook and Instagram. Some listen to radio, watch television, see billboards or follow influencers. A marketing plan that ignores most of those routes leaves customers unreached.</p>
              <p>We exist to help businesses meet their customers where they are, build trust, and turn attention into enquiries, customers and repeat customers.</p>
            </div>
          </div>
        </div>
      </Band>

      <Band>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <div className="card p-8">
            <p className="ledger-index">04</p>
            <h2 className="t-h2 mt-4">Our mission</h2>
            <p className="mt-4 text-body">To help businesses grow through advanced strategy, marketing and innovation.</p>
            <p className="t-meta mb-2 mt-6">That means helping businesses</p>
            <ItemList items={["Reach more people.", "Attract better customers.", "Build stronger brands.", "Improve their marketing.", "Grow sustainably."]} columns={1} />
          </div>
          <div className="card p-8">
            <p className="ledger-index">05</p>
            <h2 className="t-h2 mt-4">Our vision</h2>
            <p className="mt-4 text-body">To build a leading business growth company that serves the markets we work in.</p>
            <p className="mt-4 text-body-2">We want to help businesses in Zambia, India and the markets we grow into compete, adapt and succeed in an increasingly digital marketplace.</p>
            <p className="t-meta mb-3 mt-6">Our vision brings three things together</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { t: "Business Growth", d: "Strategy built on the real goals of each business." },
                { t: "Marketing", d: "Digital, media, advertising and creative work that reaches the right people." },
                { t: "Technology", d: "Tools and systems that make marketing measurable." },
              ].map((x, i) => (
                <div key={x.t} className="rounded-[14px] border border-line-strong bg-elevated p-4">
                  <span className="ledger-index">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="t-h3 mt-2 !text-base">{x.t}</h3>
                  <p className="t-small mt-1">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Band>

      <Band tone="tint">
        <SectionHead index="06" title="What we believe" intro="The principles behind how we work with every client." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {beliefs.map((b) => (
            <div key={b.t} className="card card-lift p-6">
              <h3 className="t-h3">{b.t}</h3>
              <p className="t-small mt-3">{b.d}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band>
        <SectionHead index="07" title="Our approach to business growth" intro="Understand, audit, strategize, execute, measure, improve and grow." />
        <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((s, i) => (
            <li key={s.t} className="border-t border-line-strong pt-4">
              <span className="ledger-index">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-h3 mt-3">{s.t}</h3>
              <p className="t-small mt-2">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <p className="t-meta mb-4">Our growth framework</p>
          <HeroSlideshow
            label="Attract, Convert, Measure, Grow"
            aspect="aspect-[16/8]"
            interval={6500}
            slides={[
              { src: "/images/banner-attract.webp", alt: "Attract: get your business in front of the right audience", width: 1536, height: 1024, fit: "cover", label: "Attract", caption: "Get your business in front of the right audience." },
              { src: "/images/banner-convert.webp", alt: "Convert: turn attention into enquiries, leads and customers", width: 1536, height: 1024, fit: "cover", label: "Convert", caption: "Turn attention into enquiries, leads and customers." },
              { src: "/images/banner-measure.webp", alt: "Measure: understand what your marketing is producing", width: 1536, height: 1024, fit: "cover", label: "Measure", caption: "Understand what your marketing is actually producing." },
              { src: "/images/banner-grow.webp", alt: "Grow: improve marketing and customer acquisition over time", width: 1536, height: 1024, fit: "cover", label: "Grow", caption: "Improve your marketing and customer acquisition over time." },
            ]}
          />
        </div>
      </Band>

      <Band tone="raised">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead index="08" title="Our long-term ambition" intro="Build a leading business growth company, market by market." />
            <div className="max-w-xl space-y-4 text-body">
              <p>Our ambition is to grow TM Digital into a leading business growth company, one that helps businesses in every market we serve compete, adapt and grow in a digital marketplace.</p>
              <p>We see that growth resting on three things working together: business growth, marketing and technology.</p>
            </div>
            <p className="mt-6 max-w-xl text-body-2">We are building this step by step: starting in Zambia and India and widening our reach as the work proves itself.</p>
          </div>
          <div className="overflow-hidden rounded-[22px] border border-line-strong">
            <Image src="/images/banner-measure.webp" alt="TM Digital: turn digital attention into growth" width={1536} height={1024} sizes="(min-width:1024px) 45vw, 100vw" className="h-auto w-full" />
          </div>
        </div>
      </Band>

      <FounderProfile />

      <CtaBand
        heading="Talk to the right branch"
        text="Choose your market and send an enquiry. It goes to the team that handles it."
        cta="Contact TM Digital"
        href="/contact"
        secondary={{ label: "Our markets", href: "/markets" }}
      />
    </>
  );
}
