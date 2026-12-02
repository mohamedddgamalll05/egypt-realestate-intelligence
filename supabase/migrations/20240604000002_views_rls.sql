-- Views, RLS, and helper functions

-- Executive dashboard aggregates
CREATE OR REPLACE VIEW v_executive_dashboard AS
SELECT
  (SELECT COUNT(*) FROM developers) AS total_developers,
  (SELECT COUNT(*) FROM areas) AS total_areas,
  (SELECT COUNT(*) FROM compounds) AS total_compounds,
  (SELECT COUNT(*) FROM unit_types) AS total_unit_types,
  (SELECT ROUND(AVG(average_price_per_sqm)::numeric, 2) FROM areas WHERE average_price_per_sqm IS NOT NULL) AS avg_price_per_sqm,
  (SELECT area_name FROM areas WHERE average_price_per_sqm IS NOT NULL ORDER BY average_price_per_sqm DESC LIMIT 1) AS most_expensive_area,
  (SELECT area_name FROM areas WHERE average_price_per_sqm IS NOT NULL ORDER BY average_price_per_sqm ASC LIMIT 1) AS most_affordable_area;

CREATE OR REPLACE VIEW v_developer_market_share AS
SELECT
  d.developer_id,
  d.developer_name,
  COUNT(c.compound_id)::integer AS compound_count,
  ROUND(COUNT(c.compound_id)::numeric / NULLIF((SELECT COUNT(*) FROM compounds), 0) * 100, 2) AS market_share_pct
FROM developers d
LEFT JOIN compounds c ON c.developer_id = d.developer_id
GROUP BY d.developer_id, d.developer_name
ORDER BY compound_count DESC;

CREATE OR REPLACE VIEW v_area_price_comparison AS
SELECT
  a.area_id,
  a.area_name,
  r.region_name,
  a.average_price_per_sqm,
  a.price_growth,
  a.investment_score,
  a.rental_demand_score
FROM areas a
JOIN regions r ON r.region_id = a.region_id
ORDER BY a.average_price_per_sqm DESC NULLS LAST;

CREATE OR REPLACE VIEW v_compound_roi_ranking AS
SELECT
  c.compound_id,
  c.compound_name,
  ia.expected_roi,
  c.investment_score,
  d.developer_name,
  a.area_name
FROM compounds c
LEFT JOIN investment_analysis ia ON ia.compound_id = c.compound_id
JOIN developers d ON d.developer_id = c.developer_id
JOIN areas a ON a.area_id = c.area_id
ORDER BY COALESCE(ia.expected_roi, 0) DESC NULLS LAST;

CREATE OR REPLACE VIEW v_rental_yield_ranking AS
SELECT
  c.compound_id,
  c.compound_name,
  ra.rental_yield,
  c.rental_score,
  a.area_name
FROM compounds c
LEFT JOIN rental_analysis ra ON ra.compound_id = c.compound_id
JOIN areas a ON a.area_id = c.area_id
ORDER BY COALESCE(ra.rental_yield, 0) DESC NULLS LAST;

CREATE OR REPLACE VIEW v_stale_data_warnings AS
SELECT 'developers' AS entity_type, developer_id AS entity_id, developer_name AS entity_name, last_verified_date
FROM developers WHERE last_verified_date IS NULL OR last_verified_date < CURRENT_DATE - INTERVAL '90 days'
UNION ALL
SELECT 'areas', area_id, area_name, last_verified_date FROM areas
WHERE last_verified_date IS NULL OR last_verified_date < CURRENT_DATE - INTERVAL '90 days'
UNION ALL
SELECT 'compounds', compound_id, compound_name, last_verified_date FROM compounds
WHERE last_verified_date IS NULL OR last_verified_date < CURRENT_DATE - INTERVAL '90 days';

-- Data quality: missing source
CREATE OR REPLACE VIEW v_missing_source_warnings AS
SELECT 'compound' AS entity_type, compound_id AS entity_id, compound_name AS name
FROM compounds WHERE source_url IS NULL OR source_url = ''
UNION ALL
SELECT 'developer', developer_id, developer_name FROM developers WHERE source_url IS NULL OR source_url = '';

-- Role helper
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS user_role AS $$
  SELECT role FROM profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.has_role(required user_role[])
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = ANY(required)
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Enable RLS
ALTER TABLE regions ENABLE ROW LEVEL SECURITY;
ALTER TABLE areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE developers ENABLE ROW LEVEL SECURITY;
ALTER TABLE compounds ENABLE ROW LEVEL SECURITY;
ALTER TABLE unit_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE compound_amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE construction_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE market_news ENABLE ROW LEVEL SECURITY;
ALTER TABLE swot_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_intelligence ENABLE ROW LEVEL SECURITY;
ALTER TABLE competitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE investment_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE rental_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE resale_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE client_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Viewer: read all core data
CREATE POLICY "read_regions" ON regions FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_areas" ON areas FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_developers" ON developers FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_compounds" ON compounds FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_unit_types" ON unit_types FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_pricing" ON pricing_history FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_payment_plans" ON payment_plans FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_amenities" ON amenities FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_compound_amenities" ON compound_amenities FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_construction" ON construction_updates FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_market_news" ON market_news FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_swot" ON swot_analysis FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_sales" ON sales_intelligence FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_competitors" ON competitors FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_investment" ON investment_analysis FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_rental" ON rental_analysis FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_resale" ON resale_analysis FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_data_sources" ON data_sources FOR SELECT TO authenticated USING (true);
CREATE POLICY "read_audit" ON data_audit_logs FOR SELECT TO authenticated USING (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role]));

-- Agent+: CRM read/write
CREATE POLICY "read_clients" ON client_profiles FOR SELECT TO authenticated USING (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role, 'agent'::user_role]));
CREATE POLICY "write_clients" ON client_profiles FOR ALL TO authenticated
  USING (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role, 'agent'::user_role]))
  WITH CHECK (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role, 'agent'::user_role]));

CREATE POLICY "read_leads" ON leads FOR SELECT TO authenticated USING (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role, 'agent'::user_role]));
CREATE POLICY "write_leads" ON leads FOR ALL TO authenticated
  USING (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role, 'agent'::user_role]))
  WITH CHECK (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role, 'agent'::user_role]));

CREATE POLICY "read_recommendations" ON recommendations FOR SELECT TO authenticated USING (true);
CREATE POLICY "write_recommendations" ON recommendations FOR INSERT TO authenticated
  WITH CHECK (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role, 'agent'::user_role]));

-- Manager+: write market data
CREATE POLICY "write_market_data" ON developers FOR ALL TO authenticated
  USING (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role]))
  WITH CHECK (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "write_compounds" ON compounds FOR ALL TO authenticated
  USING (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role]))
  WITH CHECK (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "write_pricing" ON pricing_history FOR ALL TO authenticated
  USING (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role]))
  WITH CHECK (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "write_news" ON market_news FOR ALL TO authenticated
  USING (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role]))
  WITH CHECK (public.has_role(ARRAY['admin'::user_role, 'manager'::user_role]));

-- Admin: full access on remaining tables (simplified - admin bypass via service role in app)
CREATE POLICY "profiles_select_own" ON profiles FOR SELECT TO authenticated USING (id = auth.uid() OR public.has_role(ARRAY['admin'::user_role]));
CREATE POLICY "profiles_admin_all" ON profiles FOR ALL TO authenticated
  USING (public.has_role(ARRAY['admin'::user_role]))
  WITH CHECK (public.has_role(ARRAY['admin'::user_role]));

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name', 'viewer');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
