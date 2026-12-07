# Content guide

## Change page wording

| Page | File |
|---|---|
| Zambia home and service pages | `src/content/zambia.ts` |
| India home, about and service pages | `src/content/india.ts` |
| Corporate About, Markets | `src/app/(corporate)/about/page.tsx`, `markets/page.tsx` |
| Legal pages | `src/app/(corporate)/privacy`, `terms`, `cookies` |
| Contacts, socials, founder | `src/lib/site.ts` |
| Form fields, options, button text | `src/lib/enquiries/fields.ts` |

Service pages are data. Each has an intro and sections (`list`, `groups`, `steps`, `note`, `plans`). Add or reorder items in the array and the page follows. To add a whole new service page, add an object to the array. The route, sitemap entry, header menu and footer link are generated from it.

Keep the India spelling "optimisation". Do not add promised outcomes ("guaranteed", "increase sales by").

## Publish an article

1. Copy `content/insights/_template.md` to `content/insights/your-slug.md`.
2. Fill in the front matter. Set `status: published`. `market` is `zambia`, `india`, or left out for both.
3. Write the body in Markdown. Raw HTML is not rendered.
4. A `publishedAt` date in the future keeps it hidden until that day (rebuild or redeploy on that day, or use hosting-side scheduled rebuilds).
5. Cover images go in `public/insights/` and need `alt`, `width`, `height`.

An article missing a title, excerpt or date is skipped, never shown half-finished. Zambia articles appear under `/zambia/insights/` as well, with their canonical link pointing to `/insights/`.

## Publish a portfolio item

1. Put the image in `public/portfolio/` (WebP, AVIF, JPEG or PNG, under about 1.5 MB).
2. Copy `content/portfolio/_template.md` and fill it in. Every image needs `alt`, `width`, `height`.
3. Use `fit: contain` for dashboards and reports so text is never cropped, `fit: cover` for photographs.
4. Set `approved: true` only after confirming the owner and, where a client or a number is shown, the client have agreed in writing. An item with `approved: false` never appears.
5. `clientName` shows only with `clientApproved: true`. `verifiedOutcome` shows only with `outcomeApproved: true`.

Before approving, check the image for customer names, phone numbers, order IDs, revenue figures and login details. Blur or crop them out first.

## Enquiries

Stored in PostgreSQL table `enquiries` (`db/schema.sql`). Staff read them through the database host's dashboard or a read-only role. `status` can be moved from `new` to `contacted`, `closed` or `spam`. `npm run db:purge` removes records older than the approved retention period. Run it on a schedule.
