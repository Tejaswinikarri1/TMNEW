import { createHmac } from "node:crypto";

/** Hash of the caller's address. The raw address is never stored or logged. */
export function hashIp(ip: string): string {
  const salt = process.env.RATE_LIMIT_SALT ?? "";
  return createHmac("sha256", salt || "dev-only-salt").update(ip).digest("hex").slice(0, 32);
}

export function clientIp(headers: Headers): string {
  const xff = headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]!.trim();
  return headers.get("x-real-ip") ?? headers.get("cf-connecting-ip") ?? "unknown";
}

/**
 * Per-instance sliding window. It slows bursts on one server. The durable limit is
 * the database count in store.countRecent, which every instance shares.
 */
const hits = new Map<string, number[]>();

export function burstLimited(key: string, max = 8, windowMs = 60_000): boolean {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(key, arr);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t > windowMs)) hits.delete(k);
  }
  return arr.length > max;
}

export function limits() {
  return {
    max: Math.max(1, Number(process.env.RATE_LIMIT_MAX ?? 5) || 5),
    windowMinutes: Math.max(1, Number(process.env.RATE_LIMIT_WINDOW_MINUTES ?? 15) || 15),
  };
}

/** Verifies a Cloudflare Turnstile token. In development without keys the check is skipped. */
export async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      console.error("[enquiry] TURNSTILE_SECRET_KEY is not set in production");
      return false;
    }
    return true;
  }
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip && ip !== "unknown") body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(6000),
    });
    const json = (await res.json()) as { success?: boolean };
    return json.success === true;
  } catch {
    return false;
  }
}
