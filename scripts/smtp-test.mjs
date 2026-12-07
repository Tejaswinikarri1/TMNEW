// Starts a throw-away SMTP server, posts one enquiry per market to the running site and checks each email arrives.
// Start the site first:  SMTP_HOST=127.0.0.1 SMTP_PORT=2525 SMTP_USER=u SMTP_PASS=p MAIL_FROM=site@example.com \
//   ZAMBIA_ENQUIRY_TO=zm@example.com INDIA_ENQUIRY_TO=in@example.com npm start
// Then run:  SITE=http://localhost:3100 node scripts/smtp-test.mjs
import { SMTPServer } from "smtp-server";
import { simpleParser } from "mailparser";

const got = [];
const server = new SMTPServer({
  authOptional: false, disabledCommands: ["STARTTLS"], allowInsecureAuth: true,
  onAuth(a, _s, cb) { a.username === "u" && a.password === "p" ? cb(null, { user: 1 }) : cb(new Error("bad login")); },
  onData(stream, _s, cb) { simpleParser(stream).then((m) => { got.push(m); cb(); }); },
});
await new Promise((r) => server.listen(2525, "127.0.0.1", r));
const site = process.env.SITE ?? "http://localhost:3100";
const stamp = Date.now();
const base = { businessName: "Acme", contactName: "Test Person", email: `visitor${stamp}@example.com`, phone: "+260970000000", challenge: "Hello from the test.", consent: true };
const cases = [
  { to: "zm@example.com", body: { ...base, market: "zambia", location: "Lusaka", industry: "Retail", services: ["Digital marketing"] } },
  { to: "in@example.com", body: { ...base, email: `visitor${stamp}b@example.com`, phone: "+91 98765 43210", market: "india", location: "Hyderabad", outlets: 2, services: ["Marketplace management"] } },
];
let ok = true;
for (const c of cases) {
  const before = got.length;
  const res = await fetch(site + "/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(c.body) });
  const j = await res.json();
  await new Promise((r) => setTimeout(r, 900));
  const m = got[before];
  if (process.env.DUMP && m) (await import("node:fs")).writeFileSync(`${process.env.DUMP}/mail-${c.body.market}.html`, m.html || "");
  const pass = res.ok && j.ok && m && m.to.text.includes(c.to) && m.replyTo?.text.includes("visitor") && m.text.includes("Hello from the test.");
  console.log(pass ? `SMTP OK ${c.body.market}: ${m.subject} | to ${m.to.text}` : `SMTP FAILED ${c.body.market} ` + JSON.stringify({ status: res.status, j, mails: got.length - before }));
  ok &&= !!pass;
}
// Checks: a repeat email, a bad Indian phone and a bad Zambian phone must all be refused.
const post = (b) => fetch(site + "/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) });
const dup = await post({ ...cases[0].body });
const dupAlias = await post({ ...cases[0].body, email: `Visitor${stamp}+again@Example.com` });
const badIn = await post({ ...cases[1].body, email: `new${stamp}@example.com`, phone: "+91 12345 67890" });
const badZm = await post({ ...cases[0].body, email: `new${stamp}z@example.com`, phone: "+91 98765 43210" });
for (const [n, r, want] of [["repeat email", dup, 409], ["email with +tag", dupAlias, 409], ["bad India phone", badIn, 422], ["bad Zambia phone", badZm, 422]]) {
  const pass = r.status === want;
  console.log(pass ? `REFUSED OK ${n} (${r.status})` : `FAILED ${n}: got ${r.status}, wanted ${want}`);
  ok &&= pass;
}
server.close();
process.exit(ok ? 0 : 1);
