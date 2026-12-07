# Code changes for phone, duplicate email and security
Paste each block over the file named above it. Paths are inside the project folder.

## `src/lib/enquiries/schema.ts` (whole file)

```ts
import { z } from "zod";
import {
  INDIA_SERVICES,
  ZAMBIA_BUDGETS,
  ZAMBIA_INDUSTRIES,
  ZAMBIA_SERVICES,
} from "./fields";

const clean = (max: number) =>
  z
    .string()
    .transform((v) => v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim())
    .pipe(z.string().max(max, `Keep this under ${max} characters`));

const requiredText = (max: number, label: string) => clean(max).pipe(z.string().min(1, `${label} is required`));

const email = clean(200)
  .transform((v) => v.toLowerCase())
  .pipe(z.string().min(1, "Email address is required").regex(/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/, "Enter a valid email address"));

/**
 * Phone numbers are checked per market and saved in one format.
 * India: +91 then exactly 10 digits, the first one 6, 7, 8 or 9. Accepts 9876543210, 09876543210,
 *        919876543210 and +91 98765 43210, and saves +919876543210.
 * Zambia: +260 then exactly 9 digits, the first one 2 (landline), 7 or 9 (mobile). Accepts 0977123456,
 *        260977123456 and +260 977 123 456, and saves +260977123456.
 */
const digitsOnly = (v: string) => v.replace(/[\s().-]/g, "");

function marketPhone(code: string, national: RegExp, length: number, example: string, label: string) {
  return clean(30)
    .transform((v) => digitsOnly(v))
    .pipe(z.string().min(1, "Phone number is required"))
    .transform((v) => {
      let d = v;
      if (d.startsWith("+")) d = d.slice(1);
      else if (d.startsWith("00")) d = d.slice(2);
      if (d.startsWith(code) && d.length === code.length + length) d = d.slice(code.length);
      else if (d.startsWith("0") && d.length === length + 1) d = d.slice(1);
      return { raw: v, national: d };
    })
    .refine((v) => /^\d+$/.test(v.national) && v.national.length === length && national.test(v.national) && !v.raw.slice(1).includes("+"), {
      message: `Enter a valid ${label} number, for example ${example}`,
    })
    .transform((v) => `+${code}${v.national}`);
}

const indiaPhone = marketPhone("91", /^[6-9]\d{9}$/, 10, "+91 98765 43210", "Indian mobile");
const zambiaPhone = marketPhone("260", /^[279]\d{8}$/, 9, "+260 977 123 456", "Zambian");

/** Optional http(s) URL. A missing scheme is added. Anything else is rejected. */
const optionalUrl = clean(300)
  .transform((v) => (v && !/^[a-z][a-z0-9+.-]*:/i.test(v) ? `https://${v}` : v))
  .pipe(
    z.string().refine(
      (v) => {
        if (v === "") return true;
        try {
          const u = new URL(v);
          return (u.protocol === "http:" || u.protocol === "https:") && u.hostname.includes(".");
        } catch {
          return false;
        }
      },
      { message: "Enter a valid link, for example https://example.com" },
    ),
  )
  .optional()
  .default("");

const services = (allowed: readonly string[]) =>
  z
    .array(z.string())
    .max(allowed.length)
    .default([])
    .refine((arr) => arr.every((s) => allowed.includes(s)), { message: "Choose from the listed services" })
    .transform((arr) => Array.from(new Set(arr)));

const shared = {
  businessName: requiredText(120, "Business name"),
  contactName: requiredText(100, "Your name"),
  email,
  challenge: requiredText(1500, "This field"),
  consent: z.literal(true, { error: "You need to agree to the Privacy Policy to continue" }),
  /**
   * Honeypot. Real visitors never see or fill it. It is accepted here on purpose so a bot gets
   * no validation error; the route handler drops the request quietly when it is not empty.
   */
  nickname: z.string().max(200).optional().default(""),
  turnstileToken: z.string().max(4096).optional().default(""),
};

export const zambiaSchema = z.object({
  market: z.literal("zambia"),
  ...shared,
  phone: zambiaPhone,
  location: requiredText(120, "Location"),
  industry: z.enum(ZAMBIA_INDUSTRIES, { error: "Choose an industry" }),
  website: optionalUrl,
  googleProfile: optionalUrl,
  socialLinks: clean(600).optional().default(""),
  services: services(ZAMBIA_SERVICES),
  budget: z
    .enum(ZAMBIA_BUDGETS)
    .optional()
    .or(z.literal("").transform(() => undefined)),
});

export const indiaSchema = z.object({
  market: z.literal("india"),
  ...shared,
  phone: indiaPhone,
  location: requiredText(160, "Restaurant location"),
  outlets: z.coerce
    .number({ error: "Enter the number of outlets" })
    .int("Use a whole number")
    .min(1, "At least 1 outlet")
    .max(5000, "That number looks too high"),
  swiggyLink: optionalUrl,
  zomatoLink: optionalUrl,
  services: services(INDIA_SERVICES),
});

/** The market field picks the schema. Unknown markets are rejected. */
export const enquirySchema = z.discriminatedUnion("market", [zambiaSchema, indiaSchema]);

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

```

## `src/lib/enquiries/store.ts` (whole file)

```ts
import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { Pool } from "pg";
import type { EnquiryInput } from "./schema";

export type StoredEnquiry = {
  id: string;
  market: "zambia" | "india";
  formType: string;
  name: string;
  email: string;
  /** Normalised address used to spot repeats: lower case, no +tag, no dots for Gmail. */
  emailKey: string;
  phone: string;
  company: string;
  location: string;
  serviceInterests: string[];
  details: Record<string, unknown>;
  message: string;
  consentAt: string;
  consentVersion: string;
  ipHash: string;
  createdAt: string;
};

/** Same person, different spelling: Name+tag@x.com and n.ame@gmail.com count as one address. */
export function emailKey(email: string): string {
  const [local = "", domainRaw = ""] = email.trim().toLowerCase().split("@");
  const domain = domainRaw === "googlemail.com" ? "gmail.com" : domainRaw;
  let l = local.split("+")[0]!;
  if (domain === "gmail.com") l = l.replace(/\./g, "");
  return `${l}@${domain}`;
}

export class DuplicateEmailError extends Error {
  constructor() {
    super("duplicate email");
    this.name = "DuplicateEmailError";
  }
}

const DATA_DIR = path.join(process.cwd(), ".data");
const FILE = path.join(DATA_DIR, "enquiries.jsonl");

let pool: Pool | null = null;
function db() {
  if (!pool) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    pool = new Pool({
      connectionString: url,
      max: 5,
      ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : undefined,
    });
  }
  return pool;
}

export function storeMode(): "postgres" | "file" {
  const mode = process.env.ENQUIRY_STORE ?? "file";
  if (mode === "postgres") return "postgres";
  if (process.env.NODE_ENV === "production") {
    throw new Error("ENQUIRY_STORE must be postgres in production");
  }
  return "file";
}

export function buildRecord(
  input: EnquiryInput,
  meta: { formType: string; ipHash: string; consentVersion: string },
): StoredEnquiry {
  const now = new Date().toISOString();
  const common = {
    id: randomUUID(),
    market: input.market,
    formType: meta.formType,
    name: input.contactName,
    email: input.email,
    emailKey: emailKey(input.email),
    phone: input.phone,
    company: input.businessName,
    location: input.location,
    serviceInterests: input.services,
    message: input.challenge,
    consentAt: now,
    consentVersion: meta.consentVersion,
    ipHash: meta.ipHash,
    createdAt: now,
  };
  if (input.market === "zambia") {
    return {
      ...common,
      market: "zambia",
      details: {
        industry: input.industry,
        website: input.website,
        googleProfile: input.googleProfile,
        socialLinks: input.socialLinks,
        budget: input.budget ?? null,
      },
    };
  }
  return {
    ...common,
    market: "india",
    details: { outlets: input.outlets, swiggyLink: input.swiggyLink, zomatoLink: input.zomatoLink },
  };
}

/** True when this address, in any spelling, has already sent a request. Spam-marked rows do not count. */
export async function emailExists(key: string): Promise<boolean> {
  if (storeMode() === "postgres") {
    const res = await db().query("SELECT 1 FROM enquiries WHERE email_key = $1 AND status <> 'spam' LIMIT 1", [key]);
    return (res.rowCount ?? 0) > 0;
  }
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return raw
      .split("\n")
      .filter(Boolean)
      .some((l) => {
        const r = JSON.parse(l) as StoredEnquiry;
        return (r.emailKey ?? emailKey(r.email)) === key;
      });
  } catch {
    return false;
  }
}

export async function saveEnquiry(record: StoredEnquiry): Promise<void> {
  if (storeMode() === "postgres") {
    try {
      await db().query(
      `INSERT INTO enquiries
        (id, market, form_type, name, email, email_key, phone, company, location, service_interests,
         details, message, consent_at, consent_version, ip_hash, created_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,
      [
        record.id,
        record.market,
        record.formType,
        record.name,
        record.email,
        record.emailKey,
        record.phone,
        record.company,
        record.location,
        record.serviceInterests,
        JSON.stringify(record.details),
        record.message,
        record.consentAt,
        record.consentVersion,
        record.ipHash,
        record.createdAt,
      ],
      );
    } catch (err) {
      // The unique index is the final guard when two identical requests arrive together.
      if ((err as { code?: string }).code === "23505") throw new DuplicateEmailError();
      throw err;
    }
    return;
  }
  if (await emailExists(record.emailKey)) throw new DuplicateEmailError();
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.appendFile(FILE, JSON.stringify(record) + "\n", { mode: 0o600 });
}

/** Marks the outcome of the notification attempt. Best effort. */
export async function markNotified(id: string, ok: boolean): Promise<void> {
  if (storeMode() !== "postgres") return;
  try {
    await db().query("UPDATE enquiries SET notification_status = $2 WHERE id = $1", [id, ok ? "sent" : "failed"]);
  } catch {
    /* the enquiry is already saved, so this is not worth failing the request */
  }
}

/** Number of enquiries from one hashed address inside the window. Used by the rate limiter. */
export async function countRecent(ipHash: string, windowMinutes: number): Promise<number> {
  const since = new Date(Date.now() - windowMinutes * 60_000).toISOString();
  if (storeMode() === "postgres") {
    const res = await db().query("SELECT count(*)::int AS n FROM enquiries WHERE ip_hash = $1 AND created_at > $2", [ipHash, since]);
    return res.rows[0]?.n ?? 0;
  }
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return raw
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as StoredEnquiry)
      .filter((r) => r.ipHash === ipHash && r.createdAt > since).length;
  } catch {
    return 0;
  }
}

```

## `src/app/api/enquiry/route.ts` (whole file)

```ts
import { NextResponse } from "next/server";
import { enquirySchema, fieldErrors } from "@/lib/enquiries/schema";
import { FORM_CONFIG } from "@/lib/enquiries/fields";
import { buildRecord, countRecent, DuplicateEmailError, emailExists, emailKey, markNotified, saveEnquiry } from "@/lib/enquiries/store";
import { notifyEnquiry } from "@/lib/enquiries/notify";
import { burstLimited, clientIp, hashIp, limits, verifyTurnstile } from "@/lib/enquiries/guard";
import { PRIVACY_VERSION } from "@/lib/site";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16 * 1024;

const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

const duplicate = () =>
  json(
    {
      ok: false,
      message: "Please check the highlighted fields.",
      errors: { email: "A request has already been sent from this email address. Our team will reply to it. Please use a different email if this is a new business." },
    },
    409,
  );

export async function POST(req: Request) {
  // Same-origin check. Browsers always send Origin on cross-site POSTs.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  // In production a browser form post always carries Origin, so a missing one is refused.
  if (!origin && process.env.NODE_ENV === "production") return json({ ok: false, message: "Request not allowed." }, 403);
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return json({ ok: false, message: "Request not allowed." }, 403);
    } catch {
      return json({ ok: false, message: "Request not allowed." }, 403);
    }
  }

  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return json({ ok: false, message: "Unsupported request." }, 415);
  }

  const declared = Number(req.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) return json({ ok: false, message: "Request is too large." }, 413);

  let raw: string;
  try {
    raw = await req.text();
  } catch {
    return json({ ok: false, message: "Could not read the request." }, 400);
  }
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return json({ ok: false, message: "Request is too large." }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, message: "Could not read the request." }, 400);
  }

  const ip = clientIp(req.headers);
  const ipHash = hashIp(ip);

  if (burstLimited(ipHash)) {
    return json({ ok: false, message: "Too many requests. Please wait a moment and try again." }, 429);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    // An unknown market is a bad request, not a field error the visitor can fix.
    const market = (body as { market?: unknown } | null)?.market;
    if (market !== "zambia" && market !== "india") {
      return json({ ok: false, message: "Choose Zambia or India." }, 400);
    }
    return json({ ok: false, message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) }, 422);
  }
  const input = parsed.data;

  // Honeypot. Answer as if it worked so bots learn nothing.
  if (input.nickname) return json({ ok: true });

  if (!(await verifyTurnstile(input.turnstileToken, ip))) {
    return json({ ok: false, message: "We could not verify you are human. Please try again." }, 400);
  }

  try {
    const { max, windowMinutes } = limits();
    if ((await countRecent(ipHash, windowMinutes)) >= max) {
      return json({ ok: false, message: "Too many requests. Please try again later." }, 429);
    }

    if (await emailExists(emailKey(input.email))) return duplicate();

    const record = buildRecord(input, {
      formType: FORM_CONFIG[input.market].formType,
      ipHash,
      consentVersion: PRIVACY_VERSION,
    });
    await saveEnquiry(record);

    // The enquiry is saved. A mail failure must not turn into an error for the visitor.
    const sent = await notifyEnquiry(record);
    await markNotified(record.id, sent);
    // Log metadata only. No names, emails, phone numbers or message text.
    console.info(`[enquiry] stored market=${record.market} notified=${sent}`);
    return json({ ok: true });
  } catch (err) {
    if (err instanceof DuplicateEmailError) return duplicate();
    console.error("[enquiry] failed to process", err instanceof Error ? err.name : "unknown");
    return json({ ok: false, message: "Something went wrong on our side. Please try again shortly." }, 500);
  }
}

export function GET() {
  return json({ ok: false, message: "Method not allowed." }, 405);
}

```

## `db/schema.sql` (whole file)

```sql
-- Enquiry storage for PostgreSQL. Run with: npm run db:migrate
-- Safe to run more than once.

CREATE TABLE IF NOT EXISTS enquiries (
  id                   uuid PRIMARY KEY,
  market               text NOT NULL CHECK (market IN ('zambia', 'india')),
  form_type            text NOT NULL,
  name                 text NOT NULL,
  email                text NOT NULL,
  phone                text NOT NULL,
  company              text NOT NULL,
  location             text NOT NULL,
  service_interests    text[] NOT NULL DEFAULT '{}',
  details              jsonb NOT NULL DEFAULT '{}',
  message              text NOT NULL,
  consent_at           timestamptz NOT NULL,
  consent_version      text NOT NULL,
  ip_hash              text NOT NULL,
  status               text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed', 'spam')),
  notification_status  text NOT NULL DEFAULT 'pending' CHECK (notification_status IN ('pending', 'sent', 'failed')),
  created_at           timestamptz NOT NULL DEFAULT now()
);

-- One request per email address. email_key is lower case, without +tags and, for Gmail, without dots.
-- Rows saved before this column existed keep NULL and are not blocked.
ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS email_key text;
CREATE UNIQUE INDEX IF NOT EXISTS enquiries_email_key_uq ON enquiries (email_key) WHERE status <> 'spam';

CREATE INDEX IF NOT EXISTS enquiries_created_idx ON enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_ip_idx ON enquiries (ip_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS enquiries_market_status_idx ON enquiries (market, status);

-- Recommended: a separate role for the website that can only insert and update the
-- notification status. Staff read enquiries with a different role.
--
--   CREATE ROLE tm_web LOGIN PASSWORD '...';
--   GRANT INSERT ON enquiries TO tm_web;
--   GRANT SELECT (id, ip_hash, created_at, email_key, status) ON enquiries TO tm_web;
--   GRANT UPDATE (notification_status) ON enquiries TO tm_web;

```

## `src/lib/enquiries/fields.ts` (two hint lines)

Zambia phone field: `hint: "Zambian number, for example +260 977 123 456.",`

India phone field: `hint: "10-digit Indian mobile number starting 6, 7, 8 or 9, for example +91 98765 43210.",`

## Run once on the live database

`npm run db:migrate` (adds the `email_key` column and the one-request-per-email index). Do this before deploying the new code.
