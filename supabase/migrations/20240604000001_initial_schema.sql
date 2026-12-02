-- Egypt Real Estate Intelligence Platform - Initial Schema
-- Scalable foundation for 150+ developers, 2000+ compounds, 50k+ pricing records

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Enums
CREATE TYPE user_role AS ENUM ('admin', 'manager', 'agent', 'viewer');
CREATE TYPE source_type_enum AS ENUM ('official', 'broker', 'field_visit', 'media', 'client', 'internal', 'other');
CREATE TYPE project_status_enum AS ENUM ('upcoming', 'launching', 'under_construction', 'delivering', 'delivered', 'sold_out', 'on_hold');
CREATE TYPE lead_status_enum AS ENUM ('new', 'contacted', 'qualified', 'viewing', 'negotiating', 'won', 'lost', 'nurturing');
CREATE TYPE news_type_enum AS ENUM ('launch', 'price_change', 'construction', 'infrastructure', 'policy', 'developer_news', 'market_report', 'other');
CREATE TYPE impact_level_enum AS ENUM ('low', 'medium', 'high', 'critical');

-- Regions
CREATE TABLE regions (
  region_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  region_name TEXT NOT NULL,
  arabic_name TEXT,
  description TEXT,
  source_url TEXT,
  source_type source_type_enum DEFAULT 'internal',
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_regions_name ON regions USING gin (region_name gin_trgm_ops);

-- Areas
CREATE TABLE areas (
  area_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  region_id UUID NOT NULL REFERENCES regions(region_id) ON DELETE RESTRICT,
  area_name TEXT NOT NULL,
  sub_area TEXT,
  average_price_per_sqm NUMERIC(14,2),
  price_growth NUMERIC(8,4),
  rental_demand_score NUMERIC(5,2) CHECK (rental_demand_score BETWEEN 0 AND 100),
  resale_demand_score NUMERIC(5,2) CHECK (resale_demand_score BETWEEN 0 AND 100),
  luxury_score NUMERIC(5,2) CHECK (luxury_score BETWEEN 0 AND 100),
  family_score NUMERIC(5,2) CHECK (family_score BETWEEN 0 AND 100),
  investment_score NUMERIC(5,2) CHECK (investment_score BETWEEN 0 AND 100),
  risk_score NUMERIC(5,2) CHECK (risk_score BETWEEN 0 AND 100),
  infrastructure_score NUMERIC(5,2) CHECK (infrastructure_score BETWEEN 0 AND 100),
  future_development_score NUMERIC(5,2) CHECK (future_development_score BETWEEN 0 AND 100),
  population_growth NUMERIC(8,4),
  government_investment TEXT,
  top_developers TEXT[],
  top_compounds TEXT[],
  schools TEXT[],
  hospitals TEXT[],
  malls TEXT[],
  business_districts TEXT[],
  transportation_access TEXT,
  monorail_access BOOLEAN DEFAULT FALSE,
  metro_access BOOLEAN DEFAULT FALSE,
  source_url TEXT,
  source_type source_type_enum DEFAULT 'internal',
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_areas_region ON areas(region_id);
CREATE INDEX idx_areas_name ON areas USING gin (area_name gin_trgm_ops);
CREATE INDEX idx_areas_investment ON areas(investment_score DESC NULLS LAST);

-- Developers
CREATE TABLE developers (
  developer_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  developer_name TEXT NOT NULL,
  arabic_name TEXT,
  official_website TEXT,
  official_email TEXT,
  official_hotline TEXT,
  headquarters TEXT,
  founded_year INTEGER,
  founder TEXT,
  chairman TEXT,
  ceo TEXT,
  ownership_type TEXT,
  stock_exchange_listing BOOLEAN DEFAULT FALSE,
  stock_ticker TEXT,
  number_of_employees INTEGER,
  estimated_revenue NUMERIC(18,2),
  land_bank_size NUMERIC(18,2),
  total_projects INTEGER DEFAULT 0,
  delivered_projects INTEGER DEFAULT 0,
  under_construction_projects INTEGER DEFAULT 0,
  upcoming_projects INTEGER DEFAULT 0,
  primary_cities TEXT[],
  primary_areas TEXT[],
  primary_segments TEXT[],
  developer_reputation_score NUMERIC(5,2),
  financial_strength_score NUMERIC(5,2),
  construction_quality_score NUMERIC(5,2),
  delivery_reliability_score NUMERIC(5,2),
  after_sales_service_score NUMERIC(5,2),
  community_management_score NUMERIC(5,2),
  rental_strength_score NUMERIC(5,2),
  resale_strength_score NUMERIC(5,2),
  luxury_score NUMERIC(5,2),
  investment_score NUMERIC(5,2),
  top_projects TEXT[],
  top_3_projects TEXT[],
  most_famous_project TEXT,
  highest_value_project TEXT,
  newest_project TEXT,
  target_customer TEXT,
  top_10_strengths TEXT[],
  top_10_weaknesses TEXT[],
  top_10_opportunities TEXT[],
  top_10_risks TEXT[],
  competitive_position TEXT,
  top_competitors TEXT[],
  market_category TEXT,
  growth_potential TEXT,
  source_url TEXT,
  source_type source_type_enum DEFAULT 'internal',
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_developers_name ON developers USING gin (developer_name gin_trgm_ops);
CREATE INDEX idx_developers_investment ON developers(investment_score DESC NULLS LAST);

-- Compounds
CREATE TABLE compounds (
  compound_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  compound_name TEXT NOT NULL,
  arabic_name TEXT,
  developer_id UUID NOT NULL REFERENCES developers(developer_id) ON DELETE RESTRICT,
  region_id UUID NOT NULL REFERENCES regions(region_id) ON DELETE RESTRICT,
  area_id UUID NOT NULL REFERENCES areas(area_id) ON DELETE RESTRICT,
  sub_area TEXT,
  google_maps_link TEXT,
  coordinates POINT,
  official_website TEXT,
  sales_hotline TEXT,
  launch_date DATE,
  current_phase TEXT,
  delivery_date DATE,
  construction_progress NUMERIC(5,2) CHECK (construction_progress BETWEEN 0 AND 100),
  master_plan_available BOOLEAN DEFAULT FALSE,
  project_type TEXT,
  project_status project_status_enum DEFAULT 'under_construction',
  residential_available BOOLEAN DEFAULT TRUE,
  commercial_available BOOLEAN DEFAULT FALSE,
  administrative_available BOOLEAN DEFAULT FALSE,
  medical_available BOOLEAN DEFAULT FALSE,
  mixed_use_available BOOLEAN DEFAULT FALSE,
  hospitality_available BOOLEAN DEFAULT FALSE,
  starting_price NUMERIC(14,2),
  average_price NUMERIC(14,2),
  highest_price NUMERIC(14,2),
  price_per_sqm NUMERIC(14,2),
  down_payment NUMERIC(14,2),
  installment_years INTEGER,
  maintenance_fees NUMERIC(14,2),
  investment_score NUMERIC(5,2),
  rental_score NUMERIC(5,2),
  resale_score NUMERIC(5,2),
  risk_score NUMERIC(5,2),
  family_living_score NUMERIC(5,2),
  luxury_score NUMERIC(5,2),
  vacation_score NUMERIC(5,2),
  source_url TEXT,
  source_type source_type_enum DEFAULT 'internal',
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_compounds_developer ON compounds(developer_id);
CREATE INDEX idx_compounds_area ON compounds(area_id);
CREATE INDEX idx_compounds_region ON compounds(region_id);
CREATE INDEX idx_compounds_name ON compounds USING gin (compound_name gin_trgm_ops);
CREATE INDEX idx_compounds_price ON compounds(starting_price);
CREATE INDEX idx_compounds_status ON compounds(project_status);
CREATE INDEX idx_compounds_launch ON compounds(launch_date DESC NULLS LAST);

-- Unit Types
CREATE TABLE unit_types (
  unit_type_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  unit_type TEXT NOT NULL,
  bedrooms INTEGER,
  bathrooms INTEGER,
  starting_area NUMERIC(10,2),
  maximum_area NUMERIC(10,2),
  average_area NUMERIC(10,2),
  starting_price NUMERIC(14,2),
  maximum_price NUMERIC(14,2),
  average_price NUMERIC(14,2),
  price_per_sqm NUMERIC(14,2),
  rental_range TEXT,
  resale_range TEXT,
  expected_yield NUMERIC(8,4),
  finishing_type TEXT,
  delivery_status TEXT,
  source_url TEXT,
  source_type source_type_enum DEFAULT 'internal',
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_unit_types_compound ON unit_types(compound_id);
CREATE INDEX idx_unit_types_bedrooms ON unit_types(bedrooms);

-- Pricing History
CREATE TABLE pricing_history (
  pricing_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  unit_type_id UUID REFERENCES unit_types(unit_type_id) ON DELETE SET NULL,
  record_date DATE NOT NULL,
  starting_price NUMERIC(14,2),
  average_price NUMERIC(14,2),
  maximum_price NUMERIC(14,2),
  price_per_sqm NUMERIC(14,2),
  down_payment NUMERIC(14,2),
  installment_years INTEGER,
  maintenance_fees NUMERIC(14,2),
  source_url TEXT,
  source_type source_type_enum DEFAULT 'internal',
  confidence_score NUMERIC(5,2) CHECK (confidence_score BETWEEN 0 AND 100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_pricing_compound ON pricing_history(compound_id);
CREATE INDEX idx_pricing_date ON pricing_history(record_date DESC);
CREATE INDEX idx_pricing_compound_date ON pricing_history(compound_id, record_date DESC);

-- Payment Plans
CREATE TABLE payment_plans (
  payment_plan_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  plan_name TEXT NOT NULL,
  down_payment_percentage NUMERIC(5,2),
  installment_years INTEGER,
  equal_installments BOOLEAN DEFAULT TRUE,
  delivery_payment NUMERIC(5,2),
  maintenance_percentage NUMERIC(5,2),
  club_membership_fees NUMERIC(14,2),
  parking_fees NUMERIC(14,2),
  notes TEXT,
  source_url TEXT,
  source_type source_type_enum DEFAULT 'internal',
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_payment_plans_compound ON payment_plans(compound_id);

-- Amenities
CREATE TABLE amenities (
  amenity_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  amenity_name TEXT NOT NULL UNIQUE,
  amenity_category TEXT NOT NULL
);

CREATE TABLE compound_amenities (
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  amenity_id UUID NOT NULL REFERENCES amenities(amenity_id) ON DELETE CASCADE,
  available BOOLEAN DEFAULT TRUE,
  notes TEXT,
  PRIMARY KEY (compound_id, amenity_id)
);

-- Construction Updates
CREATE TABLE construction_updates (
  update_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  update_date DATE NOT NULL,
  progress_percentage NUMERIC(5,2),
  phase TEXT,
  description TEXT,
  source_url TEXT,
  source_type source_type_enum DEFAULT 'internal',
  confidence_score NUMERIC(5,2),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_construction_compound ON construction_updates(compound_id);

-- Market News
CREATE TABLE market_news (
  news_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL,
  region_id UUID REFERENCES regions(region_id) ON DELETE SET NULL,
  area_id UUID REFERENCES areas(area_id) ON DELETE SET NULL,
  developer_id UUID REFERENCES developers(developer_id) ON DELETE SET NULL,
  compound_id UUID REFERENCES compounds(compound_id) ON DELETE SET NULL,
  news_type news_type_enum DEFAULT 'other',
  headline TEXT NOT NULL,
  summary TEXT,
  impact_level impact_level_enum DEFAULT 'medium',
  expected_effect TEXT,
  source_url TEXT,
  source_type source_type_enum DEFAULT 'media',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_market_news_date ON market_news(date DESC);
CREATE INDEX idx_market_news_area ON market_news(area_id);
CREATE INDEX idx_market_news_impact ON market_news(impact_level);

-- SWOT Analysis
CREATE TABLE swot_analysis (
  swot_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  strengths TEXT,
  weaknesses TEXT,
  opportunities TEXT,
  threats TEXT,
  source_url TEXT,
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (compound_id)
);

-- Sales Intelligence
CREATE TABLE sales_intelligence (
  sales_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  top_selling_points TEXT,
  investor_selling_points TEXT,
  family_selling_points TEXT,
  luxury_selling_points TEXT,
  vacation_selling_points TEXT,
  client_objections TEXT,
  objection_responses TEXT,
  closing_script TEXT,
  best_buyer_type TEXT,
  alternative_projects TEXT[],
  source_url TEXT,
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (compound_id)
);

-- Competitors
CREATE TABLE competitors (
  competitor_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  competitor_compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  price_comparison TEXT,
  location_comparison TEXT,
  developer_comparison TEXT,
  roi_comparison TEXT,
  rental_yield_comparison TEXT,
  resale_comparison TEXT,
  overall_competitor_score NUMERIC(5,2),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (compound_id != competitor_compound_id)
);

CREATE INDEX idx_competitors_compound ON competitors(compound_id);

-- Investment / Rental / Resale Analysis
CREATE TABLE investment_analysis (
  analysis_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  expected_roi NUMERIC(8,4),
  capital_appreciation NUMERIC(8,4),
  holding_period_years INTEGER,
  risk_adjusted_return NUMERIC(8,4),
  notes TEXT,
  source_url TEXT,
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE rental_analysis (
  analysis_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  monthly_rent_min NUMERIC(14,2),
  monthly_rent_max NUMERIC(14,2),
  rental_yield NUMERIC(8,4),
  occupancy_rate NUMERIC(5,2),
  tenant_profile TEXT,
  notes TEXT,
  source_url TEXT,
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE resale_analysis (
  analysis_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  resale_liquidity_score NUMERIC(5,2),
  average_resale_premium NUMERIC(8,4),
  time_to_sell_months INTEGER,
  notes TEXT,
  source_url TEXT,
  last_verified_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Client Profiles & CRM
CREATE TABLE client_profiles (
  client_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  budget_min NUMERIC(14,2),
  budget_max NUMERIC(14,2),
  preferred_region UUID REFERENCES regions(region_id) ON DELETE SET NULL,
  preferred_area UUID REFERENCES areas(area_id) ON DELETE SET NULL,
  purpose TEXT,
  unit_type_preference TEXT,
  delivery_preference TEXT,
  risk_appetite TEXT,
  developer_preference UUID REFERENCES developers(developer_id) ON DELETE SET NULL,
  cash_or_installment TEXT,
  rental_goal BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE leads (
  lead_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES client_profiles(client_id) ON DELETE SET NULL,
  lead_status lead_status_enum DEFAULT 'new',
  source TEXT,
  assigned_agent UUID,
  follow_up_date DATE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_leads_status ON leads(lead_status);
CREATE INDEX idx_leads_follow_up ON leads(follow_up_date);

CREATE TABLE recommendations (
  recommendation_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES client_profiles(client_id) ON DELETE CASCADE,
  compound_id UUID NOT NULL REFERENCES compounds(compound_id) ON DELETE CASCADE,
  match_score NUMERIC(5,2),
  investment_score NUMERIC(5,2),
  rental_score NUMERIC(5,2),
  resale_score NUMERIC(5,2),
  risk_score NUMERIC(5,2),
  reason_for_recommendation TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_recommendations_client ON recommendations(client_id);

-- Data Governance
CREATE TABLE data_sources (
  source_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_name TEXT NOT NULL,
  source_url TEXT,
  source_type source_type_enum DEFAULT 'other',
  reliability_score NUMERIC(5,2) CHECK (reliability_score BETWEEN 0 AND 100),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE data_audit_logs (
  log_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  table_name TEXT NOT NULL,
  record_id UUID NOT NULL,
  field_name TEXT,
  old_value TEXT,
  new_value TEXT,
  source_url TEXT,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_audit_table_record ON data_audit_logs(table_name, record_id);
CREATE INDEX idx_audit_created ON data_audit_logs(created_at DESC);

-- User profiles (extends Supabase Auth)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  role user_role NOT NULL DEFAULT 'viewer',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers
CREATE TRIGGER tr_regions_updated BEFORE UPDATE ON regions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_areas_updated BEFORE UPDATE ON areas FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_developers_updated BEFORE UPDATE ON developers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_compounds_updated BEFORE UPDATE ON compounds FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_unit_types_updated BEFORE UPDATE ON unit_types FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_payment_plans_updated BEFORE UPDATE ON payment_plans FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_swot_updated BEFORE UPDATE ON swot_analysis FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_sales_updated BEFORE UPDATE ON sales_intelligence FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_competitors_updated BEFORE UPDATE ON competitors FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_client_profiles_updated BEFORE UPDATE ON client_profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_leads_updated BEFORE UPDATE ON leads FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER tr_profiles_updated BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
