import { sendMail, smtpConfigured } from "@/lib/mail";
import type { StoredEnquiry } from "./store";
import { emailLayout } from "./emailTemplate";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** The destination is fixed per market on the server. The visitor cannot influence it. */
export function recipientFor(market: "zambia" | "india"): string | null {
  const v = market === "zambia" ? process.env.ZAMBIA_ENQUIRY_TO : process.env.INDIA_ENQUIRY_TO;
  return v && v.includes("@") ? v.trim() : null;
}

function label(market: "zambia" | "india") {
  return market === "zambia" ? "Zambia" : "India";
}

function rows(e: StoredEnquiry): [string, string][] {
  const base: [string, string][] = [
    ["Market", label(e.market)],
    ["Form", e.formType],
    ["Business", e.company],
    ["Contact", e.name],
    ["Email", e.email],
    ["Phone", e.phone],
    ["Location", e.location],
    ["Services of interest", e.serviceInterests.join(", ") || "None selected"],
  ];
  for (const [k, v] of Object.entries(e.details)) {
    if (v === null || v === "" || v === undefined) continue;
    base.push([k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()), String(v)]);
  }
  base.push(["Challenge", e.message]);
  return base;
}

/** Sends the team notification and, if enabled, the visitor's receipt. Never throws. */
export async function notifyEnquiry(e: StoredEnquiry): Promise<boolean> {
  const to = recipientFor(e.market);
  if (!smtpConfigured() || !to) {
    console.error(`[enquiry] SMTP or the ${e.market} recipient is not configured, email skipped`);
    return false;
  }
  const text = rows(e)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  const ok = await sendMail({
    to,
    replyTo: e.email,
    subject: `[${label(e.market)}] New audit request from ${e.company.slice(0, 80).replace(/[\r\n]/g, " ")}`,
    html: emailLayout({
      preheader: `${e.company} · ${e.name} · ${e.email}`,
      badge: label(e.market),
      title: "New audit request",
      intro: `${e.name} from ${e.company} has sent a request through the ${label(e.market)} page.`,
      rows: rows(e),
      button: { label: "Reply to " + e.name, href: `mailto:${encodeURIComponent(e.email).replace(/%40/g, "@")}` },
      footer: `Sent by the TM Digital website. Replying goes straight to ${e.email}.`,
    }),
    text,
  });

  if (process.env.SEND_CONFIRMATION_EMAIL === "true") {
    const team = e.market === "zambia" ? "TM Digital Zambia" : "TM Digital India";
    await sendMail({
      to: e.email,
      subject: `We received your request | ${team}`,
      html: emailLayout({
        preheader: "We have your request.",
        badge: label(e.market),
        title: "We received your request",
        intro: `Hello ${e.name}, thank you for contacting ${team}. We have your request and the team will review it. This message confirms receipt only.`,
        footer: team,
      }),
      text: `Hello ${e.name},\n\nThank you for contacting ${team}. We have your request and the team will review it.\n\nThis message confirms receipt only.\n\n${team}`,
    });
  }
  return ok;
}
