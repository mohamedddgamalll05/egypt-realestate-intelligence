# Egypt Real Estate Market Intelligence Platform

A Next.js + Supabase (PostgreSQL) web application for organising Egyptian property-market data: developers, areas, compounds, units, pricing history, market news, competitor and SWOT notes, and leads. It adds a rule-based client-to-compound matching engine and **data-quality tracking** (source URLs, verification dates, confidence scores, stale-data warnings).

> **Demo data disclaimer.** The app ships with *illustrative* sample data (`supabase/seed.sql`, `src/lib/data/demo.ts`). It uses real developer and project names, but every score, price, growth rate and project figure is a made-up placeholder. None of it is verified market data or a rating of any company.

## Architecture

```mermaid
flowchart LR
    U[Browser] --> N[Next.js App Router<br/>dashboard · developers · areas · compounds<br/>pricing · news · leads · import/export]
    N --> API1["/api/match<br/>weighted matching engine"]
    N --> API2["/api/advisor<br/>rule-based Q&A over the data"]
    N --> Q[lib/data/queries.ts]
    Q -->|env vars set| SB[(Supabase PostgreSQL<br/>23 tables · views · RLS roles)]
    Q -->|no env vars| DEMO[(Embedded demo data)]
    IMP[CSV / XLSX import] --> VAL[Validator<br/>required columns · duplicate keys<br/>missing source_url] --> SB
```

## What's in it

| Area | Implementation |
|---|---|
| Data model | `supabase/migrations/`: 23 tables with UUID keys, FK indexes, `updated_at` triggers, analytical views (`v_developer_market_share`, `v_area_price_comparison`, `v_compound_roi_ranking`, `v_stale_data_warnings`, …), plus role-based Row-Level Security (admin / manager / agent / viewer) |
| Data quality | Each core entity carries `source_url`, `source_type` and `last_verified_date`. The UI flags **No source** and **Outdated (>90 days)**. Pricing history has a `confidence_score` |
| Import validation | `src/lib/import-export/validator.ts` checks required columns, duplicate keys and missing sources before loading. CSV templates are in `public/templates/` |
| Client matching | `src/lib/matching/engine.ts`: a weighted score over purpose (investment / family / luxury / vacation / resale), budget fit, risk tolerance and delivery preference, with area and developer bonuses. Returns the top 10 compounds |
| Advisor | `src/lib/ai/advisor.ts`: rule-based answers to common questions (best compounds by area, budget recommendations, comparisons) from the database or demo data. **No LLM is called.** `OPENAI_API_KEY` is a placeholder for a future extension |
| Front end | Next.js 16 (App Router), Tailwind CSS 4, Recharts, React Hook Form + Zod, TanStack Table |

## Run it

```bash
npm ci
npm run dev            # http://localhost:3000 -> /dashboard (demo mode without env vars)
npm run build          # production build
npm test               # unit tests (Node 22+, no extra dependencies)
```

To connect Supabase, copy `.env.example` to `.env.local` and fill in your project URL and keys. **Never commit `.env.local`.** Then run `supabase/migrations/*.sql` in order, and optionally `supabase/seed.sql`.

## Security model

- Row-level security on every table.
  - Market data is readable by any signed-in user.
  - Writes are limited to admin/manager.
  - Client profiles and leads are limited to admin/manager/agent.
  - The audit log is limited to admin/manager.
- New sign-ups are always created as `viewer`. The role is never taken from user-supplied metadata.
- Migration `…000003_security_hardening.sql`:
  - Makes the analytical views respect row-level security (`security_invoker`).
  - Pins `search_path` on the `SECURITY DEFINER` helpers.
  - Revokes unauthenticated table access.
- No keys are committed. `.env.example` holds placeholders only, and the service-role key must stay server-side.

## Limitations

- The migrations have been reviewed but not executed against a live Postgres instance in this repo's history.
- Tests cover the matching engine and the import validator only: 8 `node:test` cases, run with `npm test`. The UI and the database queries are untested.
- The matching weights are hand-set, not learned from outcomes.
- The data model scales on paper (indexes, `pg_trgm` search), but it has not been load-tested.

## Licence

MIT (code). The sample data is illustrative only; see the disclaimer above.
