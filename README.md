# KITHUE — Football Kit Archive & Terrace Culture

An independent, editorial digital lookbook showcasing football shirts through streetwear aesthetics, color harmony, and direct official-store indexing.

## Features
- **Industrial Stadium UI:** High-contrast carbon dark interface (`#0A0A0A`) with volt accents (`#CCFF00`), `Space Grotesk` + `JetBrains Mono` typography, and zero-runtime compiled Tailwind CSS v4 (`styles.css`).
- **Multi-Dimensional Filtering & Search:**
  - Diacritic-insensitive search across team name, kit title (TR/EN), league, season, and color (`besiktas` finds `Beşiktaş`).
  - 8-color matrix with **OR / AND (`VEYA / VE`)** intersection mode, active filter chips, one-click reset, and sorting.
  - URL query synchronization (`?q=&colors=&mode=&leagues=&sort=&fav=&lang=`) for shareable views.
- **Kit Detail Modal & Hue Matcher:** Accessible native `<dialog>` drawer displaying dominant color swatches, curated streetwear outfit color pairings, favorite toggle, and cleaned official store links.
- **Client-Side Favorites:** Saved locally via `localStorage` without requiring accounts.
- **Full Bilingual Support (TR / EN):** Instant TR/EN localization across UI, kit titles, and color labels with Turkish uppercase guards (`lang="en"` on English proper nouns) and `localStorage` persistence.
- **Security & Standards:** Strict CSP (`script-src 'self'; style-src 'self' https://fonts.googleapis.com` — no `'unsafe-inline'`), HTTP security headers (`vercel.json`), DOM-safe rendering (`createElement`/`textContent` + fixed `escapeHTML`), HTTPS-only outbound store validation with tracking param stripping (`srsltid`, `utm_*`), full SEO metadata (`og-image.png`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `404.html`), and keyboard-accessible controls.
- **Automated Ops (GitHub Actions):**
  - `keep-alive.yml`: Prevents Supabase free-tier pausing (uses repository secrets).
  - `health-check.yml`: Weekly check for broken `image_url`, base64 payloads, and `store_url` issues.

## Tech Stack
- **Frontend:** HTML5, Compiled Tailwind CSS v4, Vanilla JavaScript (ES6+)
- **Backend & Database:** Supabase (PostgreSQL + REST API, read-only RLS)
- **Automation & Hosting:** GitHub Actions, Vercel

## Rebuilding CSS
If you modify classes in `index.html`, `app.js`, or `404.html`:
```bash
npx --yes @tailwindcss/cli -i src/input.css -o styles.css --minify
```

## Required Repository Secrets (GitHub Actions)
Add these under **Settings → Secrets and variables → Actions**:
- `SUPABASE_URL` (e.g. `https://<project-ref>.supabase.co`)
- `SUPABASE_ANON_KEY` (publishable/anon key)

## Database Cleanup
Run `supabase/fix_data.sql` in the Supabase SQL Editor to trim whitespace, fix tagged colors, and strip search tracking params. See comments inside the file for migrating Beşiktaş and base64 images to Supabase Storage WebP.
