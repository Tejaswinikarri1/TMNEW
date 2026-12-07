"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { readConsent, writeConsent } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function ConsentBanner() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const firstButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const c = readConsent();
    setAnalytics(c?.analytics === true);
    setOpen(c === null);
    setReady(true);

    const reopen = () => {
      setAnalytics(readConsent()?.analytics === true);
      setOpen(true);
    };
    const onChange = (e: Event) => setAnalytics((e as CustomEvent<{ analytics: boolean }>).detail.analytics);
    window.addEventListener("tm-open-cookie-preferences", reopen);
    window.addEventListener("tm-consent-change", onChange);
    return () => {
      window.removeEventListener("tm-open-cookie-preferences", reopen);
      window.removeEventListener("tm-consent-change", onChange);
    };
  }, []);

  useEffect(() => {
    if (open) firstButton.current?.focus();
  }, [open]);

  function choose(value: boolean) {
    writeConsent(value);
    setAnalytics(value);
    setOpen(false);
  }

  return (
    <>
      {ready && analytics && GA_ID ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}

      {ready && open ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="consent-title"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-[16px] border border-line-strong bg-elevated p-5 shadow-[0_8px_24px_rgba(0,0,0,0.6)] sm:inset-x-auto sm:right-6 sm:bottom-6"
        >
          <h2 id="consent-title" className="t-h3">
            Cookies
          </h2>
          <p className="t-small mt-2">
            We use essential storage to run the site. With your permission we also use analytics cookies to see which pages are useful.
            Nothing non-essential loads until you accept. Details are in the{" "}
            <Link href="/cookies" className="link-quiet">
              Cookie Policy
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button ref={firstButton} type="button" onClick={() => choose(true)} className="btn-primary">
              Accept analytics
            </button>
            <button type="button" onClick={() => choose(false)} className="btn-secondary">
              Essential only
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function CookiePreferencesButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("tm-open-cookie-preferences"))}>
      Cookie Preferences
    </button>
  );
}
