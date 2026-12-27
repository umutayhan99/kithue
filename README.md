# KITHUE — Football Kit Archive & Terrace Culture (`ARC // 02`)

An independent, editorial digital lookbook showcasing **96 football shirts across 90 clubs and 6 major leagues** through streetwear aesthetics (blokecore), dominant color harmony, and direct official-store indexing.

## Features
- **Konsept B — Dark Bento Stadium HUD v2:** Carbon dark canvas (`#0B0B0D`), volt accents (`#CCFF00`), 3D matte geometric jersey pedestals, radial club-hue glows, single-row floating glassmorphic filter dock, continuous 8-color spectrum bar, and zero-runtime compiled Tailwind CSS v4 (`styles.css`).
- **Multi-Dimensional Filtering & Search:**
  - Diacritic-insensitive search across team name, kit title (TR/EN), league, season, and color (`besiktas` finds `Beşiktaş`).
  - 8-color matrix with segmented **OR / AND (`VEYA / VE`)** intersection mode, active filter chips, one-click reset, and sorting.
  - Validated URL query synchronization (`?q=&colors=&mode=&leagues=&sort=&fav=&lang=`) for shareable views.
- **Kit Detail Modal & Hue Matcher:** Accessible native `<dialog>` drawer displaying dominant color swatches, curated streetwear outfit pairings (with hex codes), favorite toggle (`localStorage`), and cleaned official store links.
- **Full Bilingual Support (TR / EN):** Instant TR/EN localization across UI, FAQ, kit titles, and color labels with Turkish uppercase guards (`lang="en"` on English proper nouns).
- **SEO & AI Discovery:** Pre-rendered static league landing pages (`/lig/super-lig`, `/lig/premier-league`, `/lig/la-liga`, `/lig/serie-a`, `/lig/bundesliga`, `/lig/ligue-1`), JSON-LD `@graph` (`WebSite` + `SearchAction`, `Organization`, `CollectionPage` + `ItemList`, `FAQPage`, `BreadcrumbList`), `hreflang`, `sitemap.xml`, `robots.txt`, `llms.txt`, and `1200×630` `og-image.png`.
- **Security & Defense-in-Depth:** Strict CSP (`script-src 'self'; style-src 'self' https://fonts.googleapis.com` — no `'unsafe-inline'`), HTTP security headers (`vercel.json`: `X-Frame-Options: DENY`, `COOP: same-origin`, `HSTS`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`), least-privilege Supabase Postgres grants (`SELECT` only for `anon`/`authenticated`; `INSERT/UPDATE/DELETE/TRUNCATE/TRIGGER/REFERENCES` revoked — see `supabase/harden_grants.sql`), hardened GitHub Actions (`permissions: {}`, `timeout-minutes: 5`), HTTPS-only URL sanitization with tracking param stripping, and `max-age=0, must-revalidate` for CSS/JS/sitemap.

## Tech Stack
- **Frontend:** HTML5, Compiled Tailwind CSS v4, Vanilla JavaScript (ES6+)
- **Backend & Database:** Supabase (PostgreSQL + REST API, read-only RLS + SELECT-only grants)
- **Automation & Hosting:** GitHub Actions, Vercel

## Required Repository Secrets (GitHub Actions)
Add these under **Settings → Secrets and variables → Actions**:
- `SUPABASE_URL` (e.g. `https://<project-ref>.supabase.co`)
- `SUPABASE_ANON_KEY` (publishable/anon key)

## Database Audit Scripts
- `supabase/fix_data.sql`: Idempotent cleanup audit record (whitespace, colors, tracking params, CDN fix).
- `supabase/harden_grants.sql`: Least-privilege `REVOKE`/`GRANT` lockdown record.
