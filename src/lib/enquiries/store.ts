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
