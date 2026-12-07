# Deployment

Written for Vercel because the PRD recommends a managed Next.js host. Any host that runs Node 20.9 or newer and `next start` works the same way.

## 1. Accounts

- Hosting (Vercel or equivalent).
- PostgreSQL (Supabase, Neon, or the host's own). Pick a region close to your audience.
- An SMTP account for sending enquiry email (Gmail with an App Password, your host's mail server, or a transactional provider's SMTP). Use a sending domain with SPF and DKIM set up.
- Cloudflare Turnstile. Create a widget for your domain to get a site key and a secret key.
- Optional: Google Analytics 4 measurement ID.

Give each person their own login on every account. Turn on two-factor sign-in. Do not share passwords.

## 2. Database

```bash
DATABASE_URL="postgres://..." DATABASE_SSL=true npm run db:migrate
```

Safe to run again. Optionally create the restricted `tm_web` role described at the bottom of `db/schema.sql` and use its connection string for the website, so a compromise of the site cannot read old enquiries.

Turn on automated backups at the database host, then **restore one into a scratch database** and confirm the data is there. A backup you have not restored is not yet a backup.

## 3. Environment variables

Set these in the host's secret storage, never in the repository. `.env.example` explains each.

Required in production: `NEXT_PUBLIC_SITE_URL`, `ENQUIRY_STORE=postgres`, `DATABASE_URL`, `DATABASE_SSL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `ZAMBIA_ENQUIRY_TO`, `INDIA_ENQUIRY_TO`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `RATE_LIMIT_SALT` (a long random string), `ENQUIRY_RETENTION_DAYS`.

The server refuses to take enquiries in production if the store is not Postgres or the Turnstile secret is missing. This is deliberate.

`NEXT_PUBLIC_*` values are visible in the browser. They are safe only because they are site keys and IDs, not secrets.

## 4. Deploy

1. Push the project to a private repository.
2. Import it in the host. Framework preset: Next.js. Build command `npm run build`.
3. Add the environment variables, then deploy.
4. Point the domain at the host and wait for the HTTPS certificate. HTTP should redirect to HTTPS (managed hosts do this by default).

## 5. After it is live

- [ ] `npm run check:launch` with production variables loaded
- [ ] Submit a real enquiry from each market's contact page. Confirm: stored, correct inbox only, success message shown
- [ ] Submit with a wrong market value using a tool such as curl and confirm it is rejected
- [ ] Open `/robots.txt` and `/sitemap.xml`. Submit the sitemap in Google Search Console
- [ ] Check response headers at securityheaders.com
- [ ] Run Lighthouse (mobile) on `/`, `/zambia`, `/india`, `/contact`. Targets: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less
- [ ] Accept and reject the cookie notice. With "Essential only" no request to googletagmanager.com should appear in the browser's network tab
- [ ] If the Google Sites pages move to the new domain, check the redirects in `next.config.ts`

## 6. Routine

- Schedule `npm run db:purge` (daily or weekly) once the retention period is approved.
- Update dependencies monthly (`npm outdated`, then `npm audit`). Redeploy after.
- Review who has access to hosting, database, email and Turnstile every quarter. Remove former staff the same day they leave.
- If you suspect a breach: rotate every secret, check enquiry access logs at the database host, then notify affected people and any regulator the law requires. Write down what happened and what you changed.

## 7. Known limits

- Rate limiting is per server instance plus a shared database count. For heavy abuse add Cloudflare rate rules in front.
- The Content Security Policy allows inline scripts (Next.js needs them without nonces).
- Articles and portfolio items are files. Publishing needs a commit and a deploy.
