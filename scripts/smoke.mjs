// End-to-end smoke test against a running server.
//   npm run build && npm run start   (in one terminal)
//   BASE_URL=http://localhost:3000 npm run smoke
// Runs against the file store, so use a development environment.
import { readFileSync, rmSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
let failed = 0;
const ok = (cond, label) => {
  console.log(`${cond ? "PASS" : "FAIL"}  ${label}`);
  if (!cond) failed++;
};

const routes = [
  "/", "/about", "/markets", "/insights", "/contact", "/privacy", "/terms", "/cookies",
  "/zambia", "/zambia/business-growth-solutions", "/zambia/digital-marketing", "/zambia/media-advertising",
  "/zambia/outdoor-advertising", "/zambia/creative-content", "/zambia/events-activations",
  "/zambia/business-growth-strategy", "/zambia/insights", "/zambia/contact",
  "/india", "/india/about", "/india/marketplace-management", "/india/menu-optimisation",
  "/india/customer-experience", "/india/marketplace-advertising", "/india/restaurant-growth",
  "/india/analytics-reporting", "/india/portfolio", "/india/contact",
  "/robots.txt", "/sitemap.xml",
];

for (const r of routes) {
  const res = await fetch(BASE + r);
  const html = await res.text();
  const isPage = !r.endsWith(".txt") && !r.endsWith(".xml");
  const h1 = isPage ? (html.match(/<h1[\s>]/g) ?? []).length : 1;
  const canonical = isPage ? /<link rel="canonical"/.test(html) : true;
  const title = isPage ? /<title>[^<]{5,}<\/title>/.test(html) : true;
  ok(res.status === 200 && h1 === 1 && canonical && title, `${r}  status=${res.status} h1=${h1} canonical=${canonical} title=${title}`);
}

for (const r of ["/zambia/nope", "/india/nope", "/insights/nope", "/india/portfolio/nope", "/nothing-here"]) {
  const res = await fetch(BASE + r);
  ok(res.status === 404, `${r} returns 404 (got ${res.status})`);
}

const home = await fetch(BASE + "/");
const h = home.headers;
ok(!!h.get("content-security-policy"), "CSP header present");
ok(!!h.get("strict-transport-security"), "HSTS header present");
ok(h.get("x-content-type-options") === "nosniff", "nosniff header present");
ok(h.get("x-frame-options") === "DENY", "X-Frame-Options DENY");
ok(!h.get("x-powered-by"), "x-powered-by removed");

const post = (body, headers = {}) =>
  fetch(BASE + "/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: new URL(BASE).origin, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

const zambia = {
  market: "zambia", businessName: "Smoke Test Ltd", contactName: "Test", email: "test@example.com", phone: "+260971234567",
  location: "Lusaka", industry: "Technology", challenge: "Smoke test enquiry.", services: ["Digital marketing"], consent: true,
};
const india = {
  market: "india", businessName: "Smoke Kitchen", contactName: "Test", email: "test@example.com", phone: "+919876543210",
  location: "Hyderabad", outlets: 2, challenge: "Smoke test enquiry.", services: ["Menu optimisation"], consent: true,
};

try { rmSync(".data/enquiries.jsonl"); } catch {}

let res = await post(zambia, { "x-forwarded-for": "10.0.0.1" });
ok(res.status === 200 && (await res.json()).ok === true, "valid Zambia enquiry accepted");

res = await post(india, { "x-forwarded-for": "10.0.0.2" });
ok(res.status === 200 && (await res.json()).ok === true, "valid India enquiry accepted");

let stored = [];
try { stored = readFileSync(".data/enquiries.jsonl", "utf8").trim().split("\n").map((l) => JSON.parse(l)); } catch {}
ok(stored.length === 2, `2 enquiries stored (got ${stored.length})`);
ok(stored.some((s) => s.market === "zambia" && s.formType === "zambia-business-growth-audit"), "Zambia enquiry has the Zambia form type");
ok(stored.some((s) => s.market === "india" && s.formType === "india-restaurant-marketplace-audit"), "India enquiry has the India form type");
ok(stored.every((s) => /^[0-9a-f]{32}$/.test(s.ipHash) && !JSON.stringify(s).includes("10.0.0.")), "client address stored only as a hash");
ok(stored.every((s) => s.consentAt && s.consentVersion), "consent time and version recorded");

res = await post({ ...zambia, market: "kenya" }, { "x-forwarded-for": "10.0.0.3" });
ok(res.status === 400, `unknown market rejected (${res.status})`);

res = await post({ ...zambia, email: "bad", consent: false }, { "x-forwarded-for": "10.0.0.4" });
let j = await res.json();
ok(res.status === 422 && j.errors?.email && j.errors?.consent, "invalid fields return field errors");
ok(!JSON.stringify(j).includes("stack"), "error response has no stack trace");

res = await post({ ...india, outlets: 0 }, { "x-forwarded-for": "10.0.0.5" });
ok(res.status === 422, "zero outlets rejected");

res = await post({ ...zambia, nickname: "bot" }, { "x-forwarded-for": "10.0.0.6" });
j = await res.json();
let after = 0;
try { after = readFileSync(".data/enquiries.jsonl", "utf8").trim().split("\n").length; } catch {}
ok(res.status === 200 && j.ok === true && after === 2, "honeypot looks successful but stores nothing");

res = await post(zambia, { Origin: "https://evil.example", "x-forwarded-for": "10.0.0.7" });
ok(res.status === 403, `cross-origin post blocked (${res.status})`);

res = await post("x".repeat(20000), { "x-forwarded-for": "10.0.0.8" });
ok(res.status === 413, `oversize body rejected (${res.status})`);

res = await post("{not json", { "x-forwarded-for": "10.0.0.9" });
ok(res.status === 400, "malformed JSON rejected");

res = await fetch(BASE + "/api/enquiry", { method: "POST", headers: { "Content-Type": "text/plain", Origin: new URL(BASE).origin }, body: "hi" });
ok(res.status === 415, "non-JSON content type rejected");

res = await fetch(BASE + "/api/enquiry");
ok(res.status === 405, "GET not allowed");

let limited = 0;
for (let i = 0; i < 7; i++) {
  const r = await post(zambia, { "x-forwarded-for": "10.9.9.9" });
  if (r.status === 429) limited++;
}
ok(limited >= 1, `rate limit kicks in (${limited} of 7 blocked)`);

try { rmSync(".data/enquiries.jsonl"); } catch {}
console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
