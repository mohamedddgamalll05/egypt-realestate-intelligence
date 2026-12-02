-- ILLUSTRATIVE SAMPLE DATA - all scores, prices, growth rates and project figures are invented placeholders for demo purposes. They are NOT verified market data and NOT ratings of the named companies or projects.
-- Sample Egyptian real estate intelligence data
-- Run after migrations: supabase db reset or psql -f seed.sql

INSERT INTO regions (region_id, region_name, arabic_name, description, source_url, last_verified_date) VALUES
  ('11111111-1111-1111-1111-111111111101', 'Greater Cairo', 'القاهرة الكبرى', 'Cairo metropolitan real estate market', 'https://example.com/regions/cairo', '2026-03-01'),
  ('11111111-1111-1111-1111-111111111102', 'North Coast', 'الساحل الشمالي', 'Mediterranean coastal vacation market', 'https://example.com/regions/north-coast', '2026-03-01'),
  ('11111111-1111-1111-1111-111111111103', 'New Administrative Capital', 'العاصمة الإدارية', 'NAC government and residential hub', 'https://example.com/regions/nac', '2026-03-01');

INSERT INTO areas (area_id, region_id, area_name, sub_area, average_price_per_sqm, price_growth, rental_demand_score, resale_demand_score, luxury_score, family_score, investment_score, risk_score, infrastructure_score, future_development_score, monorail_access, metro_access, source_url, last_verified_date) VALUES
  ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', 'New Cairo', 'Fifth Settlement', 45000, 0.12, 85, 82, 78, 90, 88, 25, 88, 92, true, false, 'https://example.com/areas/new-cairo', '2026-04-01'),
  ('22222222-2222-2222-2222-222222222202', '11111111-1111-1111-1111-111111111101', 'Sheikh Zayed', 'Main District', 38000, 0.09, 80, 78, 72, 85, 82, 28, 82, 85, false, true, 'https://example.com/areas/sheikh-zayed', '2026-04-01'),
  ('22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111101', '6th of October', 'Central', 28000, 0.11, 75, 76, 65, 80, 85, 32, 75, 88, false, false, 'https://example.com/areas/october', '2026-04-01'),
  ('22222222-2222-2222-2222-222222222204', '11111111-1111-1111-1111-111111111103', 'R7 District', 'Downtown', 52000, 0.15, 70, 68, 82, 75, 90, 35, 70, 95, false, false, 'https://example.com/areas/nac-r7', '2026-04-01');

INSERT INTO developers (developer_id, developer_name, arabic_name, headquarters, founded_year, total_projects, delivered_projects, under_construction_projects, primary_cities, primary_segments, developer_reputation_score, financial_strength_score, construction_quality_score, delivery_reliability_score, investment_score, luxury_score, market_category, source_url, last_verified_date) VALUES
  ('33333333-3333-3333-3333-333333333301', 'Emaar Misr', 'إعمار مصر', 'New Cairo', 2005, 12, 8, 3, ARRAY['Cairo','North Coast'], ARRAY['luxury','family'], 92, 95, 90, 88, 90, 95, 'Tier 1', 'https://www.emaarmisr.com', '2026-04-01'),
  ('33333333-3333-3333-3333-333333333302', 'Palm Hills Developments', 'بالم هيلز', '6th of October', 2005, 18, 10, 6, ARRAY['Cairo','Alexandria'], ARRAY['mid-luxury','family'], 88, 85, 86, 82, 85, 82, 'Tier 1', 'https://www.palmhillsdevelopments.com', '2026-04-01'),
  ('33333333-3333-3333-3333-333333333303', 'SODIC', 'سوديك', 'Sheikh Zayed', 1996, 15, 11, 2, ARRAY['Cairo'], ARRAY['luxury','investment'], 90, 88, 92, 90, 88, 90, 'Tier 1', 'https://www.sodic.com', '2026-04-01'),
  ('33333333-3333-3333-3333-333333333304', 'Mountain View', 'ماونتن فيو', 'New Cairo', 2005, 14, 7, 5, ARRAY['Cairo','North Coast'], ARRAY['family','vacation'], 85, 82, 84, 80, 82, 78, 'Tier 1', 'https://www.mountainview.com.eg', '2026-04-01'),
  ('33333333-3333-3333-3333-333333333305', 'Tatweer Misr', 'تطوير مصر', 'New Cairo', 2014, 8, 2, 5, ARRAY['North Coast','Cairo'], ARRAY['vacation','luxury'], 80, 78, 82, 75, 86, 85, 'Tier 2', 'https://www.tatweermisr.com', '2026-04-01');

INSERT INTO compounds (compound_id, compound_name, arabic_name, developer_id, region_id, area_id, launch_date, current_phase, delivery_date, construction_progress, project_type, project_status, starting_price, average_price, price_per_sqm, down_payment, installment_years, investment_score, rental_score, resale_score, risk_score, family_living_score, luxury_score, source_url, last_verified_date) VALUES
  ('44444444-4444-4444-4444-444444444401', 'Uptown Cairo', 'أبتاون القاهرة', '33333333-3333-3333-3333-333333333301', '11111111-1111-1111-1111-111111111101', '22222222-2222-2222-2222-222222222201', '2018-06-01', 'Phase 3', '2027-12-01', 65, 'Residential', 'under_construction', 8500000, 12000000, 55000, 10, 8, 88, 82, 80, 22, 85, 92, 'https://www.emaarmisr.com/uptown', '2026-04-01'),
  ('44444444-4444-4444-4444-444444444402', 'Palm Hills New Cairo', 'بالم هيلز القاهرة الجديدة', '33333333-3333-3333-3333-333333333302', '11111111-1111-1111-1111-111111111101', '22222222-2222-2222-2222-222222222201', '2019-03-01', 'Phase 2', '2026-06-01', 78, 'Residential', 'under_construction', 5500000, 7500000, 42000, 5, 10, 85, 80, 78, 25, 88, 75, 'https://www.palmhillsdevelopments.com', '2026-04-01'),
  ('44444444-4444-4444-4444-444444444403', 'VYE SODIC', 'فاي سوديك', '33333333-3333-3333-3333-333333333303', '11111111-1111-1111-1111-111111111101', '22222222-2222-2222-2222-222222222202', '2020-01-01', 'Phase 1', '2028-03-01', 45, 'Residential', 'under_construction', 7000000, 9500000, 48000, 10, 7, 86, 78, 82, 28, 82, 88, 'https://www.sodic.com/vye', '2026-04-01'),
  ('44444444-4444-4444-4444-444444444404', 'Aliva Mountain View', 'أليفا ماونتن فيو', '33333333-3333-3333-3333-333333333304', '11111111-1111-1111-1111-111111111101', '22222222-2222-2222-2222-222222222203', '2021-09-01', 'Phase 2', '2027-09-01', 55, 'Residential', 'under_construction', 4200000, 5800000, 32000, 5, 9, 84, 76, 75, 30, 86, 70, 'https://www.mountainview.com.eg/aliva', '2026-04-01'),
  ('44444444-4444-4444-4444-444444444405', 'Il Bosco NAC', 'إيل بوسكو', '33333333-3333-3333-3333-333333333305', '11111111-1111-1111-1111-111111111103', '22222222-2222-2222-2222-222222222204', '2022-05-01', 'Phase 1', '2029-06-01', 35, 'Mixed Use', 'under_construction', 6000000, 8200000, 50000, 10, 8, 92, 72, 70, 38, 78, 85, 'https://www.tatweermisr.com/ilbosco', '2026-04-01');

INSERT INTO unit_types (unit_type_id, compound_id, unit_type, bedrooms, bathrooms, starting_area, maximum_area, starting_price, maximum_price, average_price, price_per_sqm, expected_yield, finishing_type, delivery_status, source_url, last_verified_date) VALUES
  ('55555555-5555-5555-5555-555555555501', '44444444-4444-4444-4444-444444444401', 'Apartment', 2, 2, 120, 140, 8500000, 10200000, 9350000, 67000, 0.065, 'Semi-finished', 'Under construction', 'https://example.com/units/uptown-2br', '2026-04-01'),
  ('55555555-5555-5555-5555-555555555502', '44444444-4444-4444-4444-444444444401', 'Villa', 4, 5, 280, 350, 18000000, 28000000, 23000000, 72000, 0.055, 'Core & shell', 'Under construction', 'https://example.com/units/uptown-villa', '2026-04-01'),
  ('55555555-5555-5555-5555-555555555503', '44444444-4444-4444-4444-444444444402', 'Apartment', 3, 2, 165, 195, 6500000, 8200000, 7350000, 42000, 0.07, 'Fully finished', 'Under construction', 'https://example.com/units/ph-3br', '2026-04-01'),
  ('55555555-5555-5555-5555-555555555504', '44444444-4444-4444-4444-444444444403', 'Townhouse', 3, 3, 200, 240, 9500000, 12000000, 10750000, 48000, 0.062, 'Semi-finished', 'Under construction', 'https://example.com/units/vye-th', '2026-04-01'),
  ('55555555-5555-5555-5555-555555555505', '44444444-4444-4444-4444-444444444404', 'Apartment', 2, 2, 110, 130, 4200000, 5200000, 4700000, 38000, 0.075, 'Fully finished', 'Under construction', 'https://example.com/units/aliva-2br', '2026-04-01');

INSERT INTO pricing_history (compound_id, unit_type_id, record_date, starting_price, average_price, price_per_sqm, down_payment, installment_years, source_url, source_type, confidence_score) VALUES
  ('44444444-4444-4444-4444-444444444401', '55555555-5555-5555-5555-555555555501', '2025-01-01', 7800000, 9000000, 62000, 10, 8, 'https://example.com/pricing/jan2025', 'broker', 85),
  ('44444444-4444-4444-4444-444444444401', '55555555-5555-5555-5555-555555555501', '2026-01-01', 8500000, 9350000, 67000, 10, 8, 'https://example.com/pricing/jan2026', 'official', 95),
  ('44444444-4444-4444-4444-444444444402', '55555555-5555-5555-5555-555555555503', '2025-06-01', 5800000, 6800000, 39000, 5, 10, 'https://example.com/pricing/ph-jun2025', 'field_visit', 90),
  ('44444444-4444-4444-4444-444444444402', '55555555-5555-5555-5555-555555555503', '2026-03-01', 6500000, 7350000, 42000, 5, 10, 'https://example.com/pricing/ph-mar2026', 'official', 92);

INSERT INTO payment_plans (compound_id, plan_name, down_payment_percentage, installment_years, equal_installments, delivery_payment, maintenance_percentage, source_url, last_verified_date) VALUES
  ('44444444-4444-4444-4444-444444444401', 'Standard 10-8', 10, 8, true, 5, 8, 'https://example.com/plans/uptown', '2026-04-01'),
  ('44444444-4444-4444-4444-444444444402', 'Flex 5-10', 5, 10, true, 10, 7, 'https://example.com/plans/ph', '2026-04-01'),
  ('44444444-4444-4444-4444-444444444403', 'Investor 10-7', 10, 7, true, 5, 8, 'https://example.com/plans/vye', '2026-04-01');

INSERT INTO amenities (amenity_name, amenity_category) VALUES
  ('Swimming Pool', 'Recreation'),
  ('Clubhouse', 'Recreation'),
  ('Gated Security', 'Security'),
  ('Landscaped Gardens', 'Environment'),
  ('Commercial Strip', 'Retail'),
  ('International School', 'Education'),
  ('Medical Center', 'Healthcare'),
  ('Sports Academy', 'Recreation');

INSERT INTO compound_amenities (compound_id, amenity_id, available)
SELECT '44444444-4444-4444-4444-444444444401', amenity_id, true FROM amenities;

INSERT INTO swot_analysis (compound_id, strengths, weaknesses, opportunities, threats) VALUES
  ('44444444-4444-4444-4444-444444444401', 'Prime elevation, Emaar brand, golf community', 'Premium pricing, longer delivery', 'New Cairo appreciation, limited supply', 'Competition from New Capital luxury'),
  ('44444444-4444-4444-4444-444444444402', 'Strong Palm Hills brand, family positioning', 'Traffic during peak hours', 'Fifth Settlement infrastructure growth', 'Many competing compounds nearby');

INSERT INTO sales_intelligence (compound_id, top_selling_points, investor_selling_points, client_objections, objection_responses, best_buyer_type, alternative_projects) VALUES
  ('44444444-4444-4444-4444-444444444401', 'Iconic hilltop location, Emaar quality', 'Capital appreciation in New Cairo luxury segment', 'Price is high', 'Compare price per sqm vs comparable luxury compounds', 'Luxury family and investors', ARRAY['VYE SODIC', 'Palm Hills New Cairo']),
  ('44444444-4444-4444-4444-444444444402', 'Flexible payment, family community', 'Strong rental demand for 3BR units', 'Delivery timeline', 'Show construction progress updates', 'Young families', ARRAY['Aliva Mountain View', 'Uptown Cairo']);

INSERT INTO competitors (compound_id, competitor_compound_id, price_comparison, location_comparison, overall_competitor_score, notes) VALUES
  ('44444444-4444-4444-4444-444444444401', '44444444-4444-4444-4444-444444444403', 'Uptown ~15% premium vs VYE', 'Both premium West Cairo / New Cairo corridor', 78, 'Direct luxury competition'),
  ('44444444-4444-4444-4444-444444444402', '44444444-4444-4444-4444-444444444404', 'PH slightly higher price, better brand recognition in East Cairo', 'New Cairo vs October - different buyer profile', 72, 'Family segment overlap');

INSERT INTO investment_analysis (compound_id, expected_roi, capital_appreciation, holding_period_years, source_url, last_verified_date) VALUES
  ('44444444-4444-4444-4444-444444444401', 0.085, 0.12, 5, 'https://example.com/investment/uptown', '2026-04-01'),
  ('44444444-4444-4444-4444-444444444402', 0.092, 0.11, 4, 'https://example.com/investment/ph', '2026-04-01'),
  ('44444444-4444-4444-4444-444444444405', 0.105, 0.15, 6, 'https://example.com/investment/ilbosco', '2026-04-01');

INSERT INTO rental_analysis (compound_id, monthly_rent_min, monthly_rent_max, rental_yield, source_url, last_verified_date) VALUES
  ('44444444-4444-4444-4444-444444444401', 45000, 65000, 0.058, 'https://example.com/rental/uptown', '2026-04-01'),
  ('44444444-4444-4444-4444-444444444402', 35000, 48000, 0.068, 'https://example.com/rental/ph', '2026-04-01'),
  ('44444444-4444-4444-4444-444444444404', 22000, 32000, 0.072, 'https://example.com/rental/aliva', '2026-04-01');

INSERT INTO market_news (date, region_id, area_id, developer_id, compound_id, news_type, headline, summary, impact_level, source_url) VALUES
  ('2026-03-15', '11111111-1111-1111-1111-111111111101', '22222222-2222-2222-2222-222222222201', '33333333-3333-3333-3333-333333333301', '44444444-4444-4444-4444-444444444401', 'price_change', 'Uptown Cairo price adjustment Q1 2026', 'Average apartment prices increased 8% YoY', 'medium', 'https://example.com/news/uptown-price'),
  ('2026-03-20', '11111111-1111-1111-1111-111111111103', '22222222-2222-2222-2222-222222222204', '33333333-3333-3333-3333-333333333305', '44444444-4444-4444-4444-444444444405', 'construction', 'Il Bosco construction milestone 35%', 'Phase 1 structural work on schedule', 'low', 'https://example.com/news/ilbosco');

INSERT INTO data_sources (source_name, source_url, source_type, reliability_score, notes) VALUES
  ('Developer Official Website', NULL, 'official', 95, 'Primary source for launches and pricing'),
  ('Field Visit Report', NULL, 'field_visit', 90, 'Broker on-site verification'),
  ('Egypt Real Estate Media', 'https://example.com/media', 'media', 75, 'Secondary validation');
