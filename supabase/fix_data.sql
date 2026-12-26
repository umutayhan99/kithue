-- KITHUE — Supabase Data Cleanup Script
-- APPLIED directly to live project `ixghigqqpackccgyohac` (KitHue Web) on 2026-12-26.
-- Kept as an idempotent audit record of applied fixes.

BEGIN;

-- 1. [APPLIED] Trim trailing/leading whitespace on team_name (id=1: "Galatasaray " -> "Galatasaray")
UPDATE public.kits
SET team_name = TRIM(team_name)
WHERE team_name <> TRIM(team_name);

-- 2. [APPLIED] Normalize kit_name casing (id=9: "Away kit" -> "Away Kit")
UPDATE public.kits
SET kit_name = 'Away Kit'
WHERE id = 9
  AND kit_name = 'Away kit';

-- 3. [APPLIED] Fix Bayern München (id=24) color tag: red,blue -> red,white
UPDATE public.kits
SET color = 'red,white'
WHERE id = 24
  AND color = 'red,blue';

-- 4. [APPLIED] Strip Google search tracking parameter (srsltid) from Puma store URLs (id=13, id=21)
UPDATE public.kits
SET store_url = regexp_replace(store_url, '[?&]srsltid=[^&]*', '', 'g')
WHERE store_url LIKE '%srsltid=%';

-- 5. [APPLIED] Migrate 5 Beşiktaş image URLs from dead kartalyuvasi.mncdn.com
--    to live cdn-ms.kartalyuvasi.com.tr (verified HTTP 200)
UPDATE public.kits
SET image_url = REPLACE(image_url, 'https://kartalyuvasi.mncdn.com/', 'https://cdn-ms.kartalyuvasi.com.tr/')
WHERE image_url LIKE 'https://kartalyuvasi.mncdn.com/%';

COMMIT;

-- ---------------------------------------------------------------------------
-- OPTIONAL FUTURE IMPROVEMENT: Migrate 3 inline base64 JPEG rows to Storage
-- ---------------------------------------------------------------------------
-- Chelsea FC (id=10), Brentford FC (id=11), Arsenal (id=12 — low-res/blurry).
-- After uploading high-res WebP assets to a public Supabase Storage bucket (`kits`),
-- replace the `data:image/jpeg;base64,...` strings:
--
-- UPDATE public.kits SET image_url = 'https://ixghigqqpackccgyohac.supabase.co/storage/v1/object/public/kits/chelsea-2526-home.webp'   WHERE id = 10;
-- UPDATE public.kits SET image_url = 'https://ixghigqqpackccgyohac.supabase.co/storage/v1/object/public/kits/brentford-2526-home.webp' WHERE id = 11;
-- UPDATE public.kits SET image_url = 'https://ixghigqqpackccgyohac.supabase.co/storage/v1/object/public/kits/arsenal-2526-away.webp'   WHERE id = 12;
