# TM Digital website

Corporate site for TM Digital with two market branches: **TM Digital Zambia** (business growth, advertising, media, creative) and **TM Digital India** (restaurant marketplace management). Built to the PRD/TRD dated 4 December 2026.

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Zod, PostgreSQL (`pg`), SMTP (nodemailer) for email, Cloudflare Turnstile for bot protection. Content for Insights and the India Portfolio is plain Markdown in `content/`, so there is no separate CMS service to run (see "Editing content").

## Run it

```bash
npm install
cp .env.example .env.local      # defaults work for development
npm run dev                     # http://localhost:3000
```

In development enquiries are written to `.data/enquiries.jsonl`, email is skipped and the bot check is skipped. Production refuses all three shortcuts.

Other commands:

| Command | What it does |
|---|---|
| `npm run build` / `npm start` | Production build and server |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests for form validation |
| `npm run smoke` | End-to-end check of every route and the enquiry API (needs a running server, development settings) |
| `npm run check:launch` | Lists everything still open before launch. Exits 1 while anything is open |
| `npm run db:migrate` | Creates the enquiries table in PostgreSQL |
| `npm run db:purge` | Deletes enquiries older than `ENQUIRY_RETENTION_DAYS` |

## Where things live

```
src/app/(corporate)/     Home, About, Markets, Insights, Contact, legal pages
src/app/zambia/          Zambia home, services ([slug]), insights, contact
src/app/india/           India home, about, services ([slug]), portfolio, contact
src/app/api/enquiry/     The only server endpoint
src/content/             Page copy: zambia.ts, india.ts, types.ts
src/lib/site.ts          Contacts, socials, founder, CTAs, privacy version
src/lib/enquiries/       Form fields, validation, storage, email, rate limiting, bot check
src/components/          Shared components
content/insights/        Articles (Markdown)
content/portfolio/       Portfolio items (Markdown)
public/portfolio/        Portfolio images
db/schema.sql            PostgreSQL table
docs/                    HANDOVER, CONTENT-GUIDE, DEPLOYMENT, QA-REPORT
scripts/                 migrate, purge, check-launch, smoke
```

Design tokens (the black and gold palette, type scale, radii) are in one place: the `@theme` block at the top of `src/app/globals.css`.

## Read this before launch

Start with `docs/HANDOVER.md`. It lists the inputs still needed from the owner and the places where copy was written from the PRD instead of the original source text. `npm run check:launch` prints the same list from the code.

## Credits

The visual pass followed the rules in the open-source "unslop" design skill by heydamir (CC BY 4.0), which targets common machine-generated design habits. Nothing from that repository is bundled in this project.
