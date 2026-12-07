import { getInsights } from "@/lib/content";
import { InsightList } from "@/components/InsightViews";
import { Band, CtaBand, SectionHead } from "@/components/blocks";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Insights and Research | TM Digital",
  description: "Digital marketing guides, business growth articles, market research and practical guides from TM Digital.",
  path: "/insights",
});

const CATEGORIES = [
  { name: "Digital Marketing Guides", text: "Plain-language guides on SEO, social media, Google and Meta advertising, email and WhatsApp marketing, content and analytics, for beginners, business owners and marketing professionals." },
  { name: "Business Growth", text: "Articles on customer acquisition, conversion, brand positioning, sales funnels, competitor analysis and growth planning." },
  { name: "Market Research", text: "What we learn about how customers in Zambia and India discover, compare and choose businesses." },
  { name: "Industry Reports", text: "Structured looks at sectors we work in, such as retail, hospitality, restaurants and marketplaces, with the sources stated." },
  { name: "Case Studies", text: "Real projects with real, verified outcomes. A case study is published only with the client's approval." },
];

export default async function Insights({ searchParams }: { searchParams: Promise<{ market?: string; topic?: string }> }) {
  const [all, filters] = await Promise.all([getInsights(), searchParams]);
  const count = (c: string) => all.filter((a) => a.category.toLowerCase() === c.toLowerCase()).length;
  return (
    <>
    <InsightList
      all={all}
      base="/insights"
      filters={filters}
      crumbs={[{ name: "TM Digital", path: "/" }, { name: "Insights", path: "/insights" }]}
      title="Insights and research"
      intro="Articles, research and business knowledge from TM Digital: digital marketing guides, business growth articles, market research, industry reports and case studies."
    />
    <Band tone="raised">
      <SectionHead title="What we publish" intro="Five kinds of content. Market research, industry reports and case studies are published only when sourced or approved by the client." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => {
          const n = count(c.name);
          return (
            <div key={c.name} className="card card-lift p-6">
              <p className="t-meta">{n > 0 ? `${n} published` : "Coming soon"}</p>
              <h3 className="t-h3 mt-3">{c.name}</h3>
              <p className="t-small mt-3">{c.text}</p>
              {n > 0 ? (
                <Link href={`/insights?topic=${encodeURIComponent(c.name)}`} className="link-quiet mt-4 inline-block text-sm">
                  View articles
                </Link>
              ) : null}
            </div>
          );
        })}
      </div>
    </Band>
    <Band>
      <SectionHead title="Looking for Zambia marketing topics?" intro="Our Zambia branch lists the subjects it covers, from SEO guides to advertising strategy." />
      <Link href="/zambia/insights" className="btn-secondary">Zambia insights</Link>
    </Band>
    <CtaBand heading="Have a question we have not covered?" text="Send us a general enquiry and we will point you to the right team." cta="Contact TM Digital" href="/contact" />
    </>
  );
}
