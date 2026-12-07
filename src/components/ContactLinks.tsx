"use client";

import { CONTACTS, GOOGLE_FORM_URL, MARKETS, waDigits, type MarketId } from "@/lib/site";
import { track } from "@/lib/analytics";

/**
 * Email, phone and WhatsApp links for one market. Renders nothing for a value that is not set.
 * Values come from src/lib/site.ts and are visible to everyone, so never put internal inboxes there.
 */
export function ContactLinks({ market, compact = false }: { market: MarketId; compact?: boolean }) {
  const c = CONTACTS[market];
  const rows: { key: string; label: string; href: string; text: string; event: "contact_email_click" | "contact_phone_click" | "contact_whatsapp_click"; external?: boolean }[] = [];
  if (c.email) rows.push({ key: "e", label: "Email", href: `mailto:${c.email.value}`, text: c.email.value, event: "contact_email_click" });
  if (c.phone) rows.push({ key: "p", label: "Phone", href: `tel:${c.phone.value}`, text: c.phone.value.replace(/^(\+\d{2})(\d+)$/, "$1 $2"), event: "contact_phone_click" });
  if (c.whatsapp)
    rows.push({ key: "w", label: "WhatsApp", href: `https://wa.me/${waDigits(c.whatsapp.value)}`, text: "Chat on WhatsApp", event: "contact_whatsapp_click", external: true });

  if (!compact)
    rows.push({ key: "f", label: "Form", href: GOOGLE_FORM_URL, text: "Google Form", event: "contact_email_click", external: true });
  if (rows.length === 0) return null;

  return (
    <div>
      {compact ? <p className="t-meta mb-1">{MARKETS[market].name}</p> : null}
      <ul className={compact ? "space-y-1" : "space-y-3"}>
        {rows.map((r) => (
          <li key={r.key} className={compact ? "" : "flex items-baseline gap-4"}>
            {compact ? null : <span className="t-meta w-[4.5rem] shrink-0">{r.label}</span>}
            <a
              href={r.href}
              {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={() => track(r.event, { market })}
              className={compact ? "t-small break-all hover:text-gold-bright" : "link-quiet whitespace-nowrap text-[0.95rem]"}
            >
              {r.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
