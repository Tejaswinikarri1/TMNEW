import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import type { Insight } from "@/lib/content";
import { Band, PageHero } from "./blocks";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";
import { InsightViewTracker } from "./InsightViewTracker";
import { MARKETS, SITE, absoluteUrl } from "@/lib/site";

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function InsightCard({ a, base, level = 3 }: { a: Insight; base: string; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-colors duration-150 hover:border-line-strong">
      {a.cover ? (
        <Image
          src={a.cover.src}
          alt={a.cover.alt}
          width={a.cover.width}
          height={a.cover.height}
          sizes="(min-width: 1024px) 360px, 100vw"
          loading="lazy"
          className="aspect-[16/9] w-full border-b border-line object-cover"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <p className="t-meta">
          {a.category}
          {a.market !== "shared" ? ` · ${MARKETS[a.market].name}` : ""}
        </p>
        <H className="t-h3 mt-3">
          <Link href={`${base}/${a.slug}`} className="hover:text-gold-bright">
            {a.title}
          </Link>
        </H>
        <p className="t-small mt-3 flex-1">{a.excerpt}</p>
        <p className="t-meta mt-5">
          {fmt(a.publishedAt)} · {a.readingMinutes} min read
        </p>
      </div>
    </article>
  );
}

type Filters = { market?: string; topic?: string };

/** Filters only list values that have published content behind them. */
export function InsightList({
  all,
  base,
  filters,
  crumbs,
  title,
  intro,
  lockMarket,
}: {
  all: Insight[];
  base: string;
  filters: Filters;
  crumbs: Crumb[];
  title: string;
  intro: string;
  lockMarket?: boolean;
}) {
  const markets = Array.from(new Set(all.map((a) => a.market).filter((m) => m !== "shared"))) as ("zambia" | "india")[];
  const topics = Array.from(new Set(all.map((a) => a.category))).sort();
  const shown = all.filter((a) => (!filters.market || a.market === filters.market) && (!filters.topic || a.category === filters.topic));

  const href = (f: Filters) => {
    const q = new URLSearchParams();
    if (f.market && !lockMarket) q.set("market", f.market);
    if (f.topic) q.set("topic", f.topic);
    const s = q.toString();
    return s ? `${base}?${s}` : base;
  };
  const pill = (active: boolean) =>
    `inline-flex min-h-9 items-center rounded-[8px] border px-3 text-sm transition-colors duration-150 ${
      active ? "border-gold-muted bg-soft text-gold" : "border-line text-body-2 hover:border-line-strong hover:text-gold-bright"
    }`;

  return (
    <>
      <PageHero art="insights" crumbs={<Breadcrumbs items={crumbs} />} title={title} intro={[intro]} />
      <Band>
        {all.length === 0 ? (
          <div className="card max-w-2xl p-8">
            <h2 className="t-h3">Articles are on the way</h2>
            <p className="mt-3 text-body-2">We are preparing the first guides and research notes. They will appear here when they are published.</p>
          </div>
        ) : (
          <>
            {(markets.length > 1 && !lockMarket) || topics.length > 1 ? (
              <nav aria-label="Filter articles" className="mb-10 flex flex-wrap items-center gap-2">
                <Link href={href({})} aria-current={!filters.market && !filters.topic ? "true" : undefined} className={pill(!filters.market && !filters.topic)}>
                  All
                </Link>
                {!lockMarket && markets.length > 1
                  ? markets.map((m) => (
                      <Link key={m} href={href({ market: m, topic: filters.topic })} aria-current={filters.market === m ? "true" : undefined} className={pill(filters.market === m)}>
                        {MARKETS[m].name}
                      </Link>
                    ))
                  : null}
                {topics.length > 1
                  ? topics.map((t) => (
                      <Link key={t} href={href({ market: filters.market, topic: t })} aria-current={filters.topic === t ? "true" : undefined} className={pill(filters.topic === t)}>
                        {t}
                      </Link>
                    ))
                  : null}
              </nav>
            ) : null}
            {shown.length === 0 ? (
              <p className="text-body-2">
                No articles match this filter. <Link href={base} className="link-quiet">Show all articles</Link>.
              </p>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {shown.map((a) => (
                  <InsightCard key={a.slug} a={a} base={base} level={2} />
                ))}
              </div>
            )}
          </>
        )}
      </Band>
    </>
  );
}

export function ArticleView({ a, related, crumbs, base }: { a: Insight; related: Insight[]; crumbs: Crumb[]; base: string }) {
  const marketCta = a.market === "zambia" ? MARKETS.zambia : a.market === "india" ? MARKETS.india : null;
  return (
    <>
      <InsightViewTracker slug={a.slug} category={a.category} market={a.market === "shared" ? undefined : a.market} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.excerpt,
          datePublished: a.publishedAt,
          author: { "@type": "Organization", name: a.author },
          publisher: { "@type": "Organization", name: SITE.name },
          mainEntityOfPage: absoluteUrl(`/insights/${a.slug}`),
          image: a.cover ? absoluteUrl(a.cover.src) : undefined,
        }}
      />
      <PageHero art={a.market === "india" ? "restaurant" : a.category.startsWith("Digital") ? "marketing" : a.market === "zambia" ? "media" : "growth"} crumbs={<Breadcrumbs items={crumbs} />} title={a.title}>
        <p className="t-meta mt-6">
          {a.category} · {fmt(a.publishedAt)} · {a.readingMinutes} min read · {a.author}
        </p>
      </PageHero>
      <Band>
        {a.cover ? (
          <Image
            src={a.cover.src}
            alt={a.cover.alt}
            width={a.cover.width}
            height={a.cover.height}
            priority
            sizes="(min-width: 1200px) 1100px, 100vw"
            className="mb-12 aspect-[16/9] w-full rounded-[12px] border border-line object-cover"
          />
        ) : null}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
        <div className="prose-tm">
          {/* react-markdown does not render raw HTML, so CMS text cannot inject markup. */}
          <ReactMarkdown
            components={{
              a: ({ href, children }) => {
                const external = typeof href === "string" && /^https?:\/\//.test(href);
                const safe = typeof href === "string" && (external || href.startsWith("/") || href.startsWith("#") || href.startsWith("mailto:"));
                if (!safe) return <>{children}</>;
                return external ? (
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {children}
                  </a>
                ) : (
                  <a href={href}>{children}</a>
                );
              },
            }}
          >
            {a.body}
          </ReactMarkdown>
        </div>
        <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
          <div className="overflow-hidden rounded-[22px] border border-line-strong">
            <Image
              src={`/images/art/${a.market === "india" ? "restaurant" : a.category.startsWith("Digital") ? "marketing" : a.market === "zambia" ? "media" : "growth"}.webp`}
              alt=""
              aria-hidden
              width={1536}
              height={1024}
              sizes="380px"
              className="h-auto w-full"
            />
          </div>
          <div className="card p-6">
            <p className="t-h3">{marketCta ? marketCta.brand : "TM Digital"}</p>
            <p className="t-small mt-2">Questions about how this applies to your business?</p>
            <Link href={marketCta ? marketCta.contactPath : "/contact"} className="btn-primary mt-5">
              {marketCta ? marketCta.cta : "Request an audit"}
            </Link>
          </div>
          <Link href="/insights" className="link-quiet inline-block text-sm">
            All insights
          </Link>
        </aside>
        </div>
      </Band>
      {related.length > 0 ? (
        <Band tone="raised">
          <h2 className="t-h2 mb-8">Related articles</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <InsightCard key={r.slug} a={r} base={base} />
            ))}
          </div>
        </Band>
      ) : null}
    </>
  );
}

export function relatedFor(all: Insight[], a: Insight) {
  return all.filter((x) => x.slug !== a.slug && (x.category === a.category || x.market === a.market)).slice(0, 3);
}
