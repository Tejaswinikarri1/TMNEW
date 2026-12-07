// Lists everything the owner still has to confirm before the site goes live.
// Exit code 1 while anything is open, so it can gate a deployment.
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = readFileSync(path.join(root, "src/lib/site.ts"), "utf8");
const open = [];

const pendingCount = (site.match(/pending: true/g) ?? []).length;
if (pendingCount) open.push(`${pendingCount} contact value(s) in src/lib/site.ts are still marked pending (Zambia email, phone, WhatsApp).`);
if (/india:\s*{\s*email: null/.test(site)) open.push("India email, phone, WhatsApp and website are not set (src/lib/site.ts).");
if (/SOCIALS[^=]*=\s*\[\s*\]/.test(site)) open.push("No social links are configured (SOCIALS in src/lib/site.ts).");
if (/approved: false/.test(site)) open.push("Founder profile is not approved, so it is hidden (FOUNDER in src/lib/site.ts).");

const env = process.env;
for (const key of ["NEXT_PUBLIC_SITE_URL", "DATABASE_URL", "SMTP_HOST", "SMTP_USER", "SMTP_PASS", "MAIL_FROM", "ZAMBIA_ENQUIRY_TO", "INDIA_ENQUIRY_TO", "NEXT_PUBLIC_TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY", "RATE_LIMIT_SALT", "ENQUIRY_RETENTION_DAYS"]) {
  if (!env[key]) open.push(`Environment variable ${key} is not set.`);
}
if (env.ENQUIRY_STORE !== "postgres") open.push("ENQUIRY_STORE is not postgres.");
if ((env.RATE_LIMIT_SALT ?? "").startsWith("change-me")) open.push("RATE_LIMIT_SALT still has the example value.");
if ((env.NEXT_PUBLIC_SITE_URL ?? "").includes("localhost")) open.push("NEXT_PUBLIC_SITE_URL points to localhost.");

const published = (dir) => {
  try {
    return readdirSync(path.join(root, "content", dir)).filter((f) => f.endsWith(".md") && !f.startsWith("_")).length;
  } catch {
    return 0;
  }
};
if (published("portfolio") === 0) open.push("India portfolio has no items yet (shows the curated-soon notice).");

const copyDrafts = [
  "India copy in src/content/india.ts is drafted from the PRD. Replace it with the owner's India source text.",
  "Zambia copy in src/content/zambia.ts must be compared with the live Google Site. Add the sector list from the live site.",
  "About page wording (purpose, mission, vision, ambition) is a draft.",
  "Privacy Policy, Terms and Cookie Policy are drafts that need legal review. Retention period and rights contact are placeholders.",
];
open.push(...copyDrafts);

if (open.length === 0) {
  console.log("Launch check passed.");
} else {
  console.log("Open items before launch:\n");
  open.forEach((o, i) => console.log(`${String(i + 1).padStart(2, " ")}. ${o}`));
  process.exitCode = 1;
}
