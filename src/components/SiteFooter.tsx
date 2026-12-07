import Link from "next/link";
import { CONTACTS, LEGAL_NAV, SOCIALS, SITE, MARKETS, type MarketId } from "@/lib/site";
import { zambiaServices } from "@/content/zambia";
import { indiaServices } from "@/content/india";
import { ContactLinks } from "./ContactLinks";
import { CookiePreferencesButton } from "./ConsentBanner";

const colTitle = "t-meta mb-4";
const linkCls = "t-small block py-1 hover:text-gold-bright transition-colors duration-150";


function MarketColumns({ market }: { market: MarketId }) {
  const m = MARKETS[market];
  const services = market === "zambia" ? zambiaServices : indiaServices;
  const extra = market === "zambia" ? [{ label: "Insights", href: "/zambia/insights" }] : [{ label: "Portfolio", href: "/india/portfolio" }];
  return (
    <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-8">
      <div className="col-span-2 sm:col-span-1">
        <p className={colTitle}>{m.brand}</p>
        <ul>
          <li>
            <Link href={m.path} className={linkCls}>
              {m.name} home
            </Link>
          </li>
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`${m.path}/${s.slug}`} className={linkCls}>
                {s.nav}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className={colTitle}>{m.name}</p>
        <ul>
          {extra.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkCls}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href={m.contactPath} className={linkCls}>
              Contact {m.name}
            </Link>
          </li>
        </ul>
        <p className={`${colTitle} mt-8`}>TM Digital</p>
        <ul>
          <li>
            <Link href="/about" className={linkCls}>
              About Us
            </Link>
          </li>
          <li>
            <Link href="/markets" className={linkCls}>
              Our Markets
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <p className={colTitle}>Contact {m.name}</p>
        <ContactLinks market={market} compact />
        {CONTACTS[market].location ? <p className="t-small mt-3">{CONTACTS[market].location}</p> : null}
      </div>
    </div>
  );
}

function CorporateColumns() {
  return (
    <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-8">
      <div>
        <p className={colTitle}>{MARKETS.zambia.brand}</p>
        <ul>
          <li>
            <Link href="/zambia" className={linkCls}>
              Zambia home
            </Link>
          </li>
          {zambiaServices.slice(0, 4).map((s) => (
            <li key={s.slug}>
              <Link href={`/zambia/${s.slug}`} className={linkCls}>
                {s.nav}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/zambia/contact" className={linkCls}>
              Contact Zambia
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <p className={colTitle}>{MARKETS.india.brand}</p>
        <ul>
          <li>
            <Link href="/india" className={linkCls}>
              India home
            </Link>
          </li>
          {indiaServices.slice(0, 4).map((s) => (
            <li key={s.slug}>
              <Link href={`/india/${s.slug}`} className={linkCls}>
                {s.nav}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/india/contact" className={linkCls}>
              Contact India
            </Link>
          </li>
        </ul>
      </div>
      <div className="col-span-2 sm:col-span-1">
        <p className={colTitle}>Company</p>
        <ul>
          {[
            ["About Us", "/about"],
            ["Our Markets", "/markets"],
            ["Insights", "/insights"],
            ["Contact", "/contact"],
          ].map(([l, h]) => (
            <li key={h}>
              <Link href={h} className={linkCls}>
                {l}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-5 space-y-3">
          <ContactLinks market="zambia" compact />
          <ContactLinks market="india" compact />
        </div>
      </div>
    </div>
  );
}

export function SiteFooter({ market }: { market?: MarketId }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-line bg-elevated">
      <div className="mx-auto px-5 py-16 sm:px-8 lg:px-12 2xl:px-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-[1.5rem] leading-none text-gold">TM Digital</p>
            <p className="t-small mt-4 max-w-xs">{market === "zambia" ? "Business growth, advertising, media and creative for businesses in Lusaka and across Zambia." : market === "india" ? "Swiggy and Zomato management for restaurants in India." : "Digital strategy and business growth for companies in Zambia and restaurants in India."}</p>
            {SOCIALS.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {SOCIALS.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="t-small link-quiet">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {market ? <MarketColumns market={market} /> : <CorporateColumns />}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="t-small">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {LEGAL_NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="t-small hover:text-gold-bright">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookiePreferencesButton className="t-small hover:text-gold-bright" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export { CONTACTS };
