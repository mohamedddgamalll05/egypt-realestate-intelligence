export type UserRole = "admin" | "manager" | "agent" | "viewer";

export interface Region {
  region_id: string;
  region_name: string;
  arabic_name?: string | null;
  description?: string | null;
  source_url?: string | null;
  last_verified_date?: string | null;
}

export interface Area {
  area_id: string;
  region_id: string;
  area_name: string;
  sub_area?: string | null;
  average_price_per_sqm?: number | null;
  price_growth?: number | null;
  rental_demand_score?: number | null;
  resale_demand_score?: number | null;
  luxury_score?: number | null;
  family_score?: number | null;
  investment_score?: number | null;
  risk_score?: number | null;
  infrastructure_score?: number | null;
  future_development_score?: number | null;
  monorail_access?: boolean | null;
  metro_access?: boolean | null;
  source_url?: string | null;
  last_verified_date?: string | null;
  regions?: Region;
}

export interface Developer {
  developer_id: string;
  developer_name: string;
  arabic_name?: string | null;
  official_website?: string | null;
  headquarters?: string | null;
  founded_year?: number | null;
  total_projects?: number | null;
  delivered_projects?: number | null;
  under_construction_projects?: number | null;
  developer_reputation_score?: number | null;
  financial_strength_score?: number | null;
  construction_quality_score?: number | null;
  delivery_reliability_score?: number | null;
  investment_score?: number | null;
  luxury_score?: number | null;
  market_category?: string | null;
  primary_segments?: string[] | null;
  top_10_strengths?: string[] | null;
  top_10_weaknesses?: string[] | null;
  source_url?: string | null;
  last_verified_date?: string | null;
}

export interface Compound {
  compound_id: string;
  compound_name: string;
  arabic_name?: string | null;
  developer_id: string;
  region_id: string;
  area_id: string;
  launch_date?: string | null;
  delivery_date?: string | null;
  construction_progress?: number | null;
  project_status?: string | null;
  starting_price?: number | null;
  average_price?: number | null;
  price_per_sqm?: number | null;
  investment_score?: number | null;
  rental_score?: number | null;
  resale_score?: number | null;
  risk_score?: number | null;
  family_living_score?: number | null;
  luxury_score?: number | null;
  vacation_score?: number | null;
  source_url?: string | null;
  last_verified_date?: string | null;
  developers?: Developer;
  areas?: Area;
}

export interface UnitType {
  unit_type_id: string;
  compound_id: string;
  unit_type: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  starting_price?: number | null;
  average_price?: number | null;
  price_per_sqm?: number | null;
  expected_yield?: number | null;
}

export interface PricingHistory {
  pricing_id: string;
  compound_id: string;
  unit_type_id?: string | null;
  record_date: string;
  starting_price?: number | null;
  average_price?: number | null;
  price_per_sqm?: number | null;
  confidence_score?: number | null;
  source_url?: string | null;
}

export interface MarketNews {
  news_id: string;
  date: string;
  headline: string;
  summary?: string | null;
  news_type?: string | null;
  impact_level?: string | null;
  source_url?: string | null;
}

export interface ClientProfile {
  client_id: string;
  client_name: string;
  phone?: string | null;
  email?: string | null;
  budget_min?: number | null;
  budget_max?: number | null;
  purpose?: string | null;
  unit_type_preference?: string | null;
  risk_appetite?: string | null;
}

export interface Lead {
  lead_id: string;
  client_id?: string | null;
  lead_status: string;
  source?: string | null;
  assigned_agent?: string | null;
  follow_up_date?: string | null;
  notes?: string | null;
}

export interface ExecutiveDashboard {
  total_developers: number;
  total_areas: number;
  total_compounds: number;
  total_unit_types: number;
  avg_price_per_sqm: number | null;
  most_expensive_area: string | null;
  most_affordable_area: string | null;
}

export interface MatchResult {
  compound_id: string;
  compound_name: string;
  developer_name: string;
  area_name: string;
  starting_price: number | null;
  match_score: number;
  investment_score: number;
  rental_score: number;
  resale_score: number;
  risk_score: number;
  reason_for_recommendation: string;
  possible_objections: string;
  alternative_projects: string[];
}

export interface ClientMatchInput {
  budget_min: number;
  budget_max: number;
  preferred_area_id?: string;
  preferred_region_id?: string;
  purpose: "investment" | "family" | "luxury" | "vacation" | "resale";
  unit_type_preference?: string;
  delivery_preference?: "ready" | "under_construction" | "any";
  risk_appetite: "low" | "medium" | "high";
  developer_preference_id?: string;
  cash_or_installment?: "cash" | "installment" | "either";
  rental_goal?: boolean;
}
