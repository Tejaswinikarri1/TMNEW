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
