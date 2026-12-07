"use client";

/**
 * Consent-aware event helper. Events are dropped unless the visitor accepted analytics.
 * Only fixed, non-personal parameters are sent. Never pass form values, emails or phone numbers.
 */
export const CONSENT_KEY = "tm-consent-v1";

export type ConsentState = { analytics: boolean } | null;

export function readConsent(): ConsentState {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { analytics?: unknown };
    return { analytics: parsed.analytics === true };
  } catch {
    return null;
  }
}

export function writeConsent(analytics: boolean) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics, at: new Date().toISOString() }));
  } catch {
    /* storage can be blocked. The choice then applies to this page view only. */
  }
  window.dispatchEvent(new CustomEvent("tm-consent-change", { detail: { analytics } }));
}

type EventName =
  | "market_select"
  | "service_cta_click"
  | "audit_form_start"
  | "audit_form_submit"
  | "contact_email_click"
  | "contact_phone_click"
  | "contact_whatsapp_click"
  | "portfolio_item_open"
  | "insight_article_view";

type Params = Partial<Record<"market" | "page" | "cta" | "form_type" | "slug" | "category", string>>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function track(name: EventName, params: Params = {}) {
  if (typeof window === "undefined") return;
  if (!readConsent()?.analytics) return;
  window.gtag?.("event", name, params);
}
