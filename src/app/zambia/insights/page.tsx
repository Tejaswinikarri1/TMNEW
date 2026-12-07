import { getInsights } from "@/lib/content";
import { InsightList } from "@/components/InsightViews";
import { pageMeta } from "@/lib/seo";
import { zambiaInsights } from "@/content/zambia";
import { Band, CtaBand, ItemList, SectionHead, Steps } from "@/components/blocks";

export const metadata = pageMeta({
  title: "Insights | TM Digital Zambia",
  description: "Digital marketing tips, business growth, SEO guides, social media tips and advertising strategies for businesses in Zambia.",
  path: "/zambia/insights",
  market: "zambia",
});

export default async function ZambiaInsights({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const [all, { topic }] = await Promise.all([getInsights(), searchParams]);
  const zambia = all.filter((a) => a.market === "zambia" || a.market === "shared");
  return (
    <>
      <InsightList
        all={zambia}
        base="/zambia/insights"
        filters={{ topic }}
        lockMarket
        crumbs={[
          { name: "TM Digital", path: "/" },
          { name: "Zambia", path: "/zambia" },
          { name: "Insights", path: "/zambia/insights" },
        ]}
        title={zambiaInsights.title}
        intro={`${zambiaInsights.intro} ${zambiaInsights.intro2}`}
      />
      {zambiaInsights.topics.map((t, i) => (
        <Band key={t.title} tone={i % 2 === 0 ? "raised" : "plain"} id={t.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <p className="ledger-index mb-3">{String(i + 1).padStart(2, "0")} · {t.title}</p>
              <h2 className="t-h2">{t.headline}</h2>
              <div className="mt-5 max-w-xl space-y-3 text-body-2">
                {t.lead.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
              <p className="t-meta mb-3 mt-8">{t.coversLabel}</p>
              <ul className="flex flex-wrap gap-2">
                {t.covers.map((c) => (
                  <li key={c} className="rounded-full border border-line px-3 py-1.5 text-sm text-body-2">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              {t.featured.length > 0 ? (
                <>
                  <p className="t-meta mb-3">Featured topics</p>
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {t.featured.map((f, n) => (
                      <li key={f} className="card card-lift p-5">
                        <span className="ledger-index">{String(n + 1).padStart(2, "0")}</span>
                        <p className="mt-3 font-display text-base font-semibold text-heading">{f}</p>
                        <p className="t-small mt-2">Guide in preparation</p>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  {zambiaInsights.learners.map((l) => (
                    <div key={l.title} className="card card-lift p-5">
                      <h3 className="t-h3">{l.title}</h3>
                      <p className="t-small mt-2">{l.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Band>
      ))}

      <Band tone="tint">
        <SectionHead title="Start here" intro="New to digital marketing? If you're not sure where to begin, start with these:" />
        <Steps steps={zambiaInsights.startHere} cols={3} />
      </Band>

      <Band>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="t-meta mb-3">{zambiaInsights.forZambia.kicker}</p>
            <h2 className="t-h2">{zambiaInsights.forZambia.heading}</h2>
            <p className="mt-5 max-w-xl text-body">{zambiaInsights.forZambia.text}</p>
            <p className="mt-6 max-w-xl text-body-2">{zambiaInsights.forZambia.objective}</p>
          </div>
          <div>
            <p className="t-meta mb-3">{zambiaInsights.forZambia.lead}</p>
            <ItemList items={zambiaInsights.forZambia.items} columns={1} />
          </div>
        </div>
      </Band>

      <CtaBand heading={`${zambiaInsights.question.kicker} ${zambiaInsights.question.heading}`} text={zambiaInsights.question.text} cta="Request a Free Business Growth Audit" href="/zambia/contact" />
    </>
  );
}
