-- Security hardening (2026-12 portfolio review, AI-assisted).
--
-- 1) Views run with the privileges of their owner by default, so row-level
--    security on the underlying tables is bypassed. Through the Supabase API that
--    could expose the market-data views to the `anon` role. security_invoker makes
--    each view apply the caller's RLS policies (PostgreSQL 15+, as used by Supabase).
ALTER VIEW public.v_executive_dashboard      SET (security_invoker = true);
ALTER VIEW public.v_developer_market_share   SET (security_invoker = true);
ALTER VIEW public.v_area_price_comparison    SET (security_invoker = true);
ALTER VIEW public.v_compound_roi_ranking     SET (security_invoker = true);
ALTER VIEW public.v_rental_yield_ranking     SET (security_invoker = true);
ALTER VIEW public.v_stale_data_warnings      SET (security_invoker = true);
ALTER VIEW public.v_missing_source_warnings  SET (security_invoker = true);

-- 2) SECURITY DEFINER functions should pin search_path so that a malicious object
--    in another schema cannot shadow `profiles`.
ALTER FUNCTION public.get_user_role()            SET search_path = public, pg_temp;
ALTER FUNCTION public.has_role(user_role[])      SET search_path = public, pg_temp;
ALTER FUNCTION public.handle_new_user()          SET search_path = public, pg_temp;

-- 3) Defence in depth: the app never needs unauthenticated table or view access.
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon;
