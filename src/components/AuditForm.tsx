"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { FORM_CONFIG, type FieldDef } from "@/lib/enquiries/fields";
import type { MarketId } from "@/lib/site";
import { track } from "@/lib/analytics";

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

type Status = "idle" | "sending" | "done";

export function AuditForm({ market }: { market: MarketId }) {
  const cfg = FORM_CONFIG[market];
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const started = useRef(false);
  const tsRef = useRef<HTMLDivElement>(null);
  const tsId = useRef<string | undefined>(undefined);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  // Load Turnstile only when a site key is configured.
  useEffect(() => {
    if (!TURNSTILE_KEY || status === "done") return;
    const mount = () => {
      if (!tsRef.current || !window.turnstile || tsId.current) return;
      tsId.current = window.turnstile.render(tsRef.current, {
        sitekey: TURNSTILE_KEY,
        theme: "dark",
        callback: (t: string) => setToken(t),
        "expired-callback": () => setToken(""),
        "error-callback": () => setToken(""),
      });
    };
    if (window.turnstile) {
      mount();
      return;
    }
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = mount;
    document.head.appendChild(s);
  }, [status]);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  useEffect(() => {
    if (Object.keys(errors).length || formError) summaryRef.current?.focus();
  }, [errors, formError]);

  function onFirstInteraction() {
    if (started.current) return;
    started.current = true;
    track("audit_form_start", { market, form_type: cfg.formType });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = { market, turnstileToken: token };
    for (const f of cfg.fields) {
      payload[f.name] = f.type === "checkboxes" ? fd.getAll(f.name).map(String) : String(fd.get(f.name) ?? "");
    }
    payload.consent = fd.get("consent") === "on";
    payload.nickname = String(fd.get("nickname") ?? "");

    setStatus("sending");
    setErrors({});
    setFormError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Record<string, string> };
      if (res.ok && data.ok) {
        track("audit_form_submit", { market, form_type: cfg.formType });
        setStatus("done");
        return;
      }
      setErrors(data.errors ?? {});
      setFormError(data.errors ? "" : (data.message ?? "Something went wrong. Please try again."));
      if (window.turnstile && tsId.current) {
        window.turnstile.reset(tsId.current);
        setToken("");
      }
      setStatus("idle");
    } catch {
      setFormError("We could not reach the server. Check your connection and try again.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="card px-6 py-5 outline-none">
        <h2 className="t-h3">{cfg.success.heading}</h2>
        <p className="mt-2 text-body-2">{cfg.success.text}</p>
      </div>
    );
  }

  const errorList = Object.entries(errors);

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onFocus={onFirstInteraction}
      noValidate
      aria-labelledby={`${uid}-title`}
      className="card p-6 sm:p-8"
    >
      <h2 id={`${uid}-title`} className="t-h2">
        {cfg.heading}
      </h2>
      <p className="mt-3 max-w-xl text-body-2">{cfg.intro}</p>

      <div ref={summaryRef} tabIndex={-1} role="alert" className="outline-none">
        {errorList.length > 0 || formError ? (
          <div className="mt-6 rounded-[8px] border border-error/60 p-4 text-error">
            <p className="font-medium">{formError || "Please fix the following"}</p>
            {errorList.length > 0 ? (
              <ul className="mt-2 list-disc pl-5 text-sm">
                {errorList.map(([k, msg]) => (
                  <li key={k}>
                    <a href={`#${uid}-${k}`} className="underline">
                      {labelFor(cfg.fields, k)}
                    </a>
                    : {msg}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {cfg.fields.map((f) => (
          <Field key={f.name} def={f} id={`${uid}-${f.name}`} error={errors[f.name]} />
        ))}
      </div>

      {/* Honeypot. Hidden from people and from assistive tech. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Leave this field empty
          <input type="text" name="nickname" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-8 border-t border-line pt-6">
        <div className="flex items-start gap-3">
          <input
            id={`${uid}-consent`}
            type="checkbox"
            name="consent"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-gold"
          />
          <label htmlFor={`${uid}-consent`} className="text-sm leading-6 text-body-2">
            I agree to the{" "}
            <Link href="/privacy" target="_blank" className="link-quiet">
              Privacy Policy
            </Link>{" "}
            and that TM Digital may use these details to reply to this request.
          </label>
        </div>
        {errors.consent ? (
          <p id={`${uid}-consent-err`} className="mt-2 text-sm text-error">
            {errors.consent}
          </p>
        ) : null}
      </div>

      {TURNSTILE_KEY ? <div ref={tsRef} className="mt-6" /> : null}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary" disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? "Sending" : cfg.submit}
        </button>
        <p className="t-small">We never ask for marketplace or account passwords.</p>
      </div>
    </form>
  );
}

function labelFor(fields: FieldDef[], key: string) {
  if (key === "consent") return "Privacy consent";
  return fields.find((f) => f.name === key)?.label ?? "Form";
}

const inputCls =
  "w-full min-h-12 rounded-[8px] border border-line-strong bg-soft px-4 py-3 text-body placeholder:text-gold-muted/70 transition-colors duration-150 hover:border-gold-muted focus:border-gold-bright focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright aria-[invalid=true]:border-error";

function Field({ def, id, error }: { def: FieldDef; id: string; error?: string }) {
  const hintId = def.hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(" ") || undefined;
  const wide = def.type === "textarea" || def.type === "checkboxes";

  const common = {
    id,
    name: def.name,
    required: def.required,
    "aria-required": def.required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  };

  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      {def.type === "checkboxes" ? (
        <fieldset aria-describedby={describedBy}>
          <legend className="mb-2 text-[0.9375rem] text-gold">
            {def.label}
            {def.required ? <span className="text-gold-muted"> (required)</span> : null}
          </legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {def.options!.map((o, i) => (
              <label key={o} htmlFor={`${id}-${i}`} className="flex min-h-11 items-center gap-3 rounded-[8px] border border-line-strong px-3 text-body-2 hover:border-gold-muted">
                <input id={`${id}-${i}`} type="checkbox" name={def.name} value={o} className="h-5 w-5 accent-gold" />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <>
          <label htmlFor={id} className="mb-2 block text-[0.9375rem] text-gold">
            {def.label}
            {def.required ? <span className="text-gold-muted"> (required)</span> : null}
          </label>
          {def.type === "textarea" ? (
            <textarea {...common} rows={4} maxLength={def.maxLength} className={inputCls} />
          ) : def.type === "select" ? (
            <select {...common} defaultValue="" className={inputCls}>
              <option value="">{def.required ? "Choose one" : "No answer"}</option>
              {def.options!.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : (
            <input
              {...common}
              type={def.type}
              maxLength={def.maxLength}
              autoComplete={def.autoComplete}
              inputMode={def.inputMode}
              min={def.type === "number" ? 1 : undefined}
              step={def.type === "number" ? 1 : undefined}
              className={inputCls}
            />
          )}
        </>
      )}
      {def.hint ? (
        <p id={hintId} className="t-small mt-1.5">
          {def.hint}
        </p>
      ) : null}
      {error ? (
        <p id={errId} className="mt-1.5 text-sm text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
