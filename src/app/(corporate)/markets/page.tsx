import Link from "next/link";
import { Band, PageHero } from "@/components/blocks";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/seo";
import { MARKETS } from "@/lib/site";
import { zambiaServices } from "@/content/zambia";
import { indiaServices } from "@/content/india";

export const metadata = pageMeta({
  title: "Our Markets | TM Digital Zambia and TM Digital India",
  description: "TM Digital serves businesses in Zambia with marketing, media and creative work, and restaurants in India with marketplace management.",
  path: "/markets",
});

const BLOCKS = [
  {
    id: "zambia" as const,
    lead: "Business growth for companies in Lusaka and across Zambia.",
    points: ["Digital marketing, media and advertising", "Outdoor, creative and events", "Growth strategy built on a free audit"],
    who: "Startups, small and medium businesses, growing companies and established businesses in Retail, Restaurants, Hospitality, Real Estate, Education, Healthcare, Automotive, Construction, Professional Services, Tourism, E-commerce, Financial Services, Events and Technology.",
    services: zambiaServices.map((x) => ({ label: x.nav, href: `/zambia/${x.slug}` })),
  },
  {
    id: "india" as const,
    lead: "Marketplace management for restaurants in India.",
    points: ["Swiggy and Zomato account management", "Menu, customer experience and advertising", "Daily, weekly and monthly reporting"],
    who: "Restaurants and restaurant groups in India that sell through Swiggy and Zomato and want their listings, menus, customer feedback, advertising and reports managed.",
    services: indiaServices.map((x) => ({ label: x.nav, href: `/india/${x.slug}` })),
  },
];

export default function Markets() {
  return (
    <>
      <PageHero
        art="markets"
        crumbs={<Breadcrumbs items={[{ name: "TM Digital", path: "/" }, { name: "Our Markets", path: "/markets" }]} />}
        title="Our markets"
        intro={["Each branch has its own services and its own way of working. Choose the one that matches your business."]}
      />
      <Band>
        <div className="grid gap-6 lg:grid-cols-2">
          {BLOCKS.map((b) => {
            const m = MARKETS[b.id];
            return (
              <article key={b.id} className="card card-lift flex flex-col p-8">
                <p className="t-meta">{m.name}</p>
                <h2 className="t-h2 mt-3">{m.brand}</h2>
                <p className="mt-4 text-body">{b.lead}</p>
                <ul className="mt-6 flex-1 text-body-2">
                  {b.points.map((p) => (
                    <li key={p} className="border-t border-line py-3">
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="t-meta mb-2 mt-6">Services</p>
                <ul className="flex flex-wrap gap-2">
                  {b.services.map((x) => (
                    <li key={x.href}>
                      <Link href={x.href} className="block rounded-[8px] border border-line px-3 py-1.5 text-sm text-body-2 hover:border-line-strong hover:text-gold-bright">
                        {x.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="t-meta mb-2 mt-6">Who it is for</p>
                <p className="text-sm text-body-2">{b.who}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={m.path} className="btn-primary">
                    Explore {m.name}
                  </Link>
                  <Link href={m.contactPath} className="btn-secondary">
                    Contact {m.name}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Band>
    </>
  );
}
