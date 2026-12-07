/** Branded HTML for enquiry emails. Table layout and inline styles only, so it renders in Gmail, Outlook and phone clients. */

const GOLD = "#d4af37";
const GOLD_BRIGHT = "#f0d060";
const BLACK = "#0a0a0a";
const FONT = "Poppins,'Segoe UI',Helvetica,Arial,sans-serif";

export const escHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

type Layout = {
  preheader: string;
  badge: string; // for example "Zambia"
  title: string;
  intro?: string;
  rows?: [string, string][];
  button?: { label: string; href: string };
  footer: string;
};

export function emailLayout(o: Layout): string {
  const rows = (o.rows ?? [])
    .map(
      ([k, v]) => `<tr>
<td style="padding:12px 16px 12px 0;border-bottom:1px solid #ece7d6;width:34%;vertical-align:top;font:600 12px/1.4 ${FONT};letter-spacing:.04em;text-transform:uppercase;color:#8a6d12">${escHtml(k)}</td>
<td style="padding:12px 0;border-bottom:1px solid #ece7d6;vertical-align:top;font:400 14px/1.6 ${FONT};color:#1a1a1a;white-space:pre-wrap">${escHtml(v)}</td></tr>`,
    )
    .join("");
  const button = o.button
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:28px"><tr><td style="background:${GOLD};border-radius:999px">
<a href="${escHtml(o.button.href)}" style="display:inline-block;padding:12px 26px;font:600 14px/1 ${FONT};color:${BLACK};text-decoration:none">${escHtml(o.button.label)}</a></td></tr></table>`
    : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${escHtml(o.title)}</title></head>
<body style="margin:0;padding:0;background:#f4f1e8">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escHtml(o.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1e8"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px">
<tr><td style="background:${BLACK};border-radius:18px 18px 0 0;padding:26px 32px;border-bottom:3px solid ${GOLD}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td style="font:700 22px/1 ${FONT};color:${GOLD_BRIGHT};letter-spacing:.01em">TM Digital</td>
<td align="right"><span style="display:inline-block;border:1px solid ${GOLD};border-radius:999px;padding:5px 14px;font:500 12px/1 ${FONT};color:${GOLD_BRIGHT}">${escHtml(o.badge)}</span></td>
</tr></table></td></tr>
<tr><td style="background:#ffffff;padding:34px 32px 30px">
<h1 style="margin:0;font:700 24px/1.25 ${FONT};color:${BLACK}">${escHtml(o.title)}</h1>
<div style="width:56px;height:3px;background:${GOLD};margin:14px 0 18px"></div>
${o.intro ? `<p style="margin:0 0 20px;font:400 15px/1.7 ${FONT};color:#3a3a3a">${escHtml(o.intro)}</p>` : ""}
${rows ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #ece7d6">${rows}</table>` : ""}
${button}
</td></tr>
<tr><td style="background:${BLACK};border-radius:0 0 18px 18px;padding:20px 32px;font:400 12px/1.6 ${FONT};color:#b9b19a">${escHtml(o.footer)}</td></tr>
</table></td></tr></table></body></html>`;
}
