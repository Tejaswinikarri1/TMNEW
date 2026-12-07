# QA report

Run on 5 December 2026 against the code in this package. "Not tested" items are listed at the end so nothing is assumed.

## Automated

| Check | Result |
|---|---|
| TypeScript (`npm run typecheck`) | Clean |
| Unit tests (`npm test`) | 12 of 12 pass: normalization, allow-lists, market separation, consent, URL scheme, outlets, length limits, honeypot, ignored recipient field |
| Production build | 33 pages generated, no errors |
| Smoke test (`npm run smoke`) | All pass |

The smoke test covers: all 28 sitemap routes return 200 with exactly one H1, a canonical link and a title; `robots.txt` and `sitemap.xml`; five unknown paths return 404; CSP, HSTS, nosniff, frame and powered-by headers; Zambia and India enquiries stored with the right form type; client address stored only as a hash; consent time and version recorded; unknown market rejected; invalid fields return field errors with no stack trace; honeypot discarded silently; cross-origin post blocked; oversize and malformed bodies rejected; wrong content type rejected; GET rejected; rate limit engages.

A bug found and fixed during testing: a filled honeypot field returned a validation error, which tells a bot it is a trap. It now returns success and stores nothing.

## Browser (Chromium)

- No horizontal overflow on 16 pages at 320, 360, 390, 768, 1024, 1280 and 1440 px.
- No console errors on those pages.
- Form flow on mobile width: no form until a market is chosen; the choice is kept in the URL; empty submit lists 8 errors and moves focus to the summary; a valid India submission stores one record and shows the confirmation.
- Lightbox (tested with temporary sample content, since removed): opens from the keyboard, keeps focus inside, closes with Escape, returns focus to the opening button.
- Content loaders (same temporary content): approved item shown; unapproved, draft and future-dated items hidden and returning 404; a raw script tag and a `javascript:` link in article Markdown were not rendered; Zambia article view points its canonical at `/insights/...`; sitemap lists only canonical article URLs.
- Mobile menu opens, lists all links and closes with Escape.

## Colour contrast (WCAG 2.2)

Computed from the real tokens, on the page background `#050505`:

| Text | Ratio |
|---|---|
| Body `#E8DDBB` | 15.0 : 1 |
| Secondary `#C4B58E` | 10.0 : 1 |
| Headings `#D4AF37` | 9.7 : 1 |
| Muted labels `#B89446` | 7.2 : 1 |
| Error `#E08A78` | 7.8 : 1 |
| Button text on gold | 9.5 : 1 |

All pass AA for text. Form control borders were first at 1.6 : 1, below the 3 : 1 needed for control boundaries; they now use the stronger border at 3.1 : 1. Decorative card borders stay subtle on purpose.

## Security review of the enquiry path

Server-side schema validation with allow-lists; recipient fixed per market on the server; body and field length limits; same-origin check; honeypot; Turnstile verification (fail-closed in production); burst limit plus database-backed window limit; IP stored as a salted hash; logs carry no names, emails, phone numbers or message text; error responses are generic; the store refuses to run on files in production; production refuses to accept enquiries without a Turnstile secret. No secrets are in the source or in browser bundles (only `NEXT_PUBLIC_` site keys are exposed). Email content is HTML-escaped.

## Not tested, and why

- **Core Web Vitals (LCP, INP, CLS).** Need a deployed site on real hosting. The build is mostly static, ships no third-party scripts before consent, uses self-hosted fonts and explicit image sizes, so the targets are realistic, but they are unmeasured.
- **Real PostgreSQL.** No database server was available in the build environment. The SQL in `db/schema.sql` and `store.ts` was written carefully and the file store (same interface) was exercised, but run `npm run db:migrate` and send a test enquiry against your database before launch.
- **Delivery to your real SMTP account** and **live Turnstile**. Both need your keys. The code paths are written; the no-key behaviour was tested.
- **Other browsers.** Only Chromium. Firefox, Safari, iOS Safari and Android Chrome need a manual pass.
- **Screen readers.** Labels, landmarks, focus handling and live regions follow the PRD, but no screen reader was run.
- **Google Analytics events.** Wired and consent-gated; not verified against a real GA property.
- **CMS roles and MFA.** There is no CMS service (see `HANDOVER.md` section 3).
- **Legal text and copy accuracy.** See `HANDOVER.md` sections 1 and 2.
