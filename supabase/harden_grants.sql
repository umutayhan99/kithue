-- KITHUE — Supabase Least-Privilege Grant Hardening
-- APPLIED directly to live project `ixghigqqpackccgyohac` (KitHue Web) on 2026-12-27.
-- Defense-in-depth: RLS already restricts access to SELECT only, and revoking
-- INSERT, UPDATE, DELETE, TRUNCATE, TRIGGER, and REFERENCES closes TRUNCATE
-- (which bypasses RLS in PostgreSQL) and removes unnecessary write privileges.

BEGIN;

REVOKE INSERT, UPDATE, DELETE, TRUNCATE, TRIGGER, REFERENCES
  ON TABLE public.kits
  FROM anon, authenticated, PUBLIC;

GRANT SELECT
  ON TABLE public.kits
  TO anon, authenticated;

COMMIT;
