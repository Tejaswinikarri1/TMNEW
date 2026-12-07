# Handover

What is finished, what is not, and what the owner has to supply. Nothing here has been guessed: where information was missing the site shows a clearly marked placeholder or hides the block.

## 1. How the copy was written (important)

Source documents:

- **India content.** Now taken from your pasted India text (home, about, five service pages plus marketplace management, portfolio and experience, contact) in `src/content/india.ts`. The business email and website were placeholders in that text and are not published. Add them in `src/lib/site.ts` when you have them.
- **Zambia site copy.** Now taken from your eight PDF exports of the live Google Site (Home, About, Business Growth, Business Growth & Strategy, Our growth Plan, Business Audit, Insight, Contact) and arranged into the PRD page structure in `src/content/zambia.ts`. Lists and headings use the live wording. The industry list, founder bio, portrait, Academy images and the four Attract/Convert/Measure/Grow banners are in.

The corporate About page now uses the About wording from the live Zambia site (mission, vision, why we exist, approach). The three legal pages are still draft wording.

No client names, testimonials, case studies, statistics, prices or guarantees were invented anywhere.

## 2. Owner inputs still needed

| # | Item | Where it goes | Current state |
|---|---|---|---|
| 1 | Logo and brand files (SVG preferred), font guidance | Header and footer use a text wordmark in `SiteHeader.tsx` and `SiteFooter.tsx` | Wordmark only |
| 2 | **India proofs: confirm permission to publish.** Six of your 18 dashboard screenshots are live (ROI weekly summaries, ads CPC tables, monthly net sales). They show rupee sales figures but no client or outlet names. Confirm the restaurant owners agree, or delete the three files in `content/portfolio/` | `public/portfolio/proof-*.webp`, `content/portfolio/*.md` | Published (`approved: true`) |
| 3 | India email, phone/WhatsApp, website | `CONTACTS.india` in `src/lib/site.ts` | Not set, nothing displayed |
| 4 | **Zambia phone: confirm the +91 number.** The live site shows `+91 9652963050` for a Zambia branch. Keep it, or replace with a +260 number | `CONTACTS.zambia.phone` and `.whatsapp` | Kept exactly as on the live site, marked `pending` |
| 5 | Zambia email `tmdigital.zm@gmail.com` still the public inbox | `CONTACTS.zambia.email` | Kept, marked `pending` |
| 6 | Founder: read and approve the rewritten bio (no Academy reference) and the "Founder & CEO" title | `FOUNDER` in `src/lib/site.ts` | Shown, from the live site |
| 7 | Official social URLs | `SOCIALS` in `src/lib/site.ts` | Empty, nothing displayed |
| 8 | Domain and hosting account | `NEXT_PUBLIC_SITE_URL`, DNS | Not set |
| 9 | Inbox for Zambia enquiries and for India enquiries | `ZAMBIA_ENQUIRY_TO`, `INDIA_ENQUIRY_TO` | Not set |
| 10 | Legal review of Privacy, Terms, Cookie Policy. Retention period. Rights contact | `src/app/(corporate)/privacy|terms|cookies` | Drafts with `[bracketed]` placeholders |
| 11 | The India copy source ("Pasted text.txt") | `src/content/india.ts` | Done. Wording taken from the pasted text |
| 12 | SMTP account details (host, user, password, sender) | `SMTP_*`, `MAIL_FROM` | Not set. Email is skipped and logged until set. Test with `scripts/smtp-test.mjs` |

When the Zambia contact values are confirmed, change `pending: true` to `pending: false` in `src/lib/site.ts`.

## 3. Things that differ from the PRD, and why

- **No separate CMS service.** The PRD recommends Sanity or similar. Insights and Portfolio are Markdown files in `content/`, which keeps the site to one deployable app and avoids a second login to secure. Editing means committing a file (see `CONTENT-GUIDE.md`). If non-technical editors need a browser form, add a CMS later. The data shapes in `src/lib/content.ts` map directly onto CMS fields. The PRD's CMS-only items (role-based editor accounts, revision history, scheduled publishing UI) are therefore not built. Git history is the revision history, and a future `publishedAt` date schedules an article.
- **Rate limiting** is a per-instance burst limit plus a database count shared by all instances. If you later need stricter limits, put Cloudflare rules or an Upstash-style store in front.
- **CSP keeps `'unsafe-inline'` for scripts** because Next.js inlines small bootstrap scripts. Moving to per-request nonces is the next hardening step.
- **Social icons** are text links. The icon library used for the interface has no brand logos.
- **Insights topic filters** show only values that have a published article behind them. With no articles yet the page shows an empty notice and no filters.

## 4. Before the first deployment

1. `docs/DEPLOYMENT.md` end to end.
2. `npm run check:launch` with production environment variables set. It must show only the copy items you have consciously accepted.
3. Send a real test enquiry for each market. Confirm it arrives at the right inbox and the other inbox gets nothing.
4. Run Lighthouse on mobile against the deployed URL. Core Web Vitals were not measured because no deployed environment existed (see `QA-REPORT.md`).

## 5. Build notes for this version

- **Themes:** dark is the default (black, white text, gold buttons and accents, as on the Google Site). A light theme (cream, deep gold, flat colour blocks, no gradients) is available from the sun/moon button in the header. Colours are tokens at the top of `src/app/globals.css`.
- **Market separation:** the footer and contact blocks on `/zambia/*` show only Zambia details, and on `/india/*` only India details. The India phone/WhatsApp reuses the owner number until a separate one is supplied (pending in `site.ts`).
- **Images:** every image is the highest resolution that was supplied (PDF exports max 1280 to 1662 px wide, proofs 1402 to 1600 px). Send the original HD files, logo and any team or office photos to replace them.
- **Insights page** lists the five content kinds (education, business growth, market research, industry reports, case studies) with a "Coming soon" status until real articles exist. Case studies appear only with client approval.
- **Font:** Poppins (300 to 700), self-hosted through `@fontsource/poppins`.
- **Motion:** eased scrolling (Lenis), reveal on scroll, progress bar, card lift. All switch off for visitors who prefer reduced motion.
- **Slideshows:** `HeroSlideshow` on the corporate home, Zambia home (Attract, Convert, Measure, Grow), India home and India portfolio. Autoplay with pause, arrows, dots, swipe and keys.
- **Email:** SMTP through nodemailer, no third-party email API.
- **Zambia insights page** lists the live site's topics and featured titles as topics only. They are not published articles. Add real articles in `content/insights/`.

## Academy removed (7 Dec 2026)
TM Digital is not a coaching or training company, so every Academy, training and coaching reference was removed: the Academy sections on Home, About and Zambia Contact, the Academy and enrol images, the "Education" pillar in the vision (now three pillars), the founder bio wording, the Zambia insights "Educational resources" topic (now "Guides and resources") and the Insights category (now "Digital Marketing Guides"). The old LinkedIn and YouTube links were Academy accounts and were removed. Social links are now Instagram (tmdigital.in) and Facebook. "Education" remains only as an industry a client can choose.

## Images
Banners, the home hero, page-header graphics, the Zambia slideshow (adds SEO and Social media), the favicon and the header logo mark now come from the owner's uploaded images. Images that carried the Academy logo were not used. The files were WhatsApp-compressed (1536 px wide), so sharper originals would improve clarity further.
