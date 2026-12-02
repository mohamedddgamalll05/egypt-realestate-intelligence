# Changelog

## 2026-12-03 — Security hardening (AI-assisted, pending your approval to push)
- Added `supabase/migrations/20261203000003_security_hardening.sql`:
  - `security_invoker` on all 7 analytical views, so they respect row-level security instead of running as the view owner.
  - Pinned `search_path` on the 3 `SECURITY DEFINER` functions.
  - Revoked `anon` table access.
- Added 8 unit tests (`tests/matching.test.ts`, Node's built-in runner) for the matching engine and the import validator, and a CI workflow that runs them (the production build is not yet checked in CI). All 8 pass locally on Node 22.16.
- **Migration not executed** against a live database: no Supabase or Postgres instance was used. Check it in a development project before production.

## 1.0.0 - Portfolio release
- Author's project. The working tree had never been committed beyond the create-next-app scaffold. Local copies with a `-Biso` suffix (OneDrive sync conflicts) contained the real application files and were restored to their canonical names (`package.json`, `src/app/page.tsx`, `layout.tsx`, `globals.css`). The lockfile matches.
- AI-assisted packaging: a new README with an architecture diagram and an explicit illustrative-data disclaimer (also added as a header comment in `supabase/seed.sql` and `src/lib/data/demo.ts`). MIT licence. Excluded local agent-instruction files and the spreadsheets in `data/`.
- Verified: clean `npm ci` + `npm run build` (Next.js 16), and a secret scan (no keys; `.env*` git-ignored, `.env.example` holds placeholders only).
