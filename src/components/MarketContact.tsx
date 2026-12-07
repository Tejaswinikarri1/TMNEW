"use client";

import { useState } from "react";
import { AuditForm } from "./AuditForm";
import { ContactLinks } from "./ContactLinks";
import { MARKETS, type MarketId } from "@/lib/site";
import { track } from "@/lib/analytics";

const COPY: Record<MarketId, string> = {
  zambia: "Marketing, media, advertising and creative work for businesses in Zambia.",
  india: "Swiggy and Zomato management for restaurants in India.",
};

/** The visitor picks a market first. The choice survives validation errors because the form stays mounted. */
export function MarketContact({ initial }: { initial: MarketId | null }) {
  const [market, setMarket] = useState<MarketId | null>(initial);

  function pick(m: MarketId) {
    setMarket(m);
    track("market_select", { market: m, page: "contact" });
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("market", m);
      window.history.replaceState(null, "", url);
    } catch {
      /* the choice still works without the URL update */
    }
  }

  return (
    <div>
      <fieldset>
        <legend className="t-h3 mb-4">Which market is your enquiry about?</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {(["zambia", "india"] as const).map((id) => {
            const selected = market === id;
            return (
              <label
                key={id}
                className={`card block cursor-pointer p-5 transition-colors duration-150 hover:!border-gold-muted has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-bright ${
                  selected ? "!border-gold-muted bg-soft" : "!border-line-strong"
                }`}
              >
                <input type="radio" name="market" value={id} checked={selected} onChange={() => pick(id)} className="sr-only" />
                <span className="flex items-baseline justify-between gap-3">
                  <span className="t-h3">{MARKETS[id].brand}</span>
                  <span className="t-meta">{selected ? "Selected" : "Choose"}</span>
                </span>
                <span className="t-small mt-2 block">{COPY[id]}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-10">
        {market ? (
          <div className="grid gap-10 lg:grid-cols-[1fr_300px] lg:[&:not(:has(aside))]:grid-cols-1">
            <AuditForm key={market} market={market} />
            <aside className="lg:pt-2">
              <p className="t-meta mb-4">Or contact {MARKETS[market].name} directly</p>
              <ContactLinks market={market} />
            </aside>
          </div>
        ) : (
          <p className="text-body-2">Choose a market above to see the right enquiry form.</p>
        )}
      </div>
    </div>
  );
}
