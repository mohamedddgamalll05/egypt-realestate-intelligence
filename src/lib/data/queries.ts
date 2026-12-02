import { createClient } from "@/lib/supabase/server";
import {
  DEMO_AREAS,
  DEMO_COMPOUNDS,
  DEMO_DASHBOARD,
  DEMO_DEVELOPERS,
  DEMO_NEWS,
} from "./demo";

function useDemo() {
  return (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project")
  );
}

export async function getExecutiveDashboard() {
  if (useDemo()) return DEMO_DASHBOARD;
  const supabase = await createClient();
  const { data } = await supabase.from("v_executive_dashboard").select("*").single();
  return data ?? DEMO_DASHBOARD;
}

export async function getDevelopers(search?: string) {
  if (useDemo()) {
    let list = DEMO_DEVELOPERS;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((d) => d.developer_name.toLowerCase().includes(q));
    }
    return list;
  }
  const supabase = await createClient();
  let q = supabase.from("developers").select("*").order("developer_name");
  if (search) q = q.ilike("developer_name", `%${search}%`);
  const { data } = await q;
  return data ?? [];
}

export async function getDeveloperById(id: string) {
  if (useDemo()) return DEMO_DEVELOPERS.find((d) => d.developer_id === id) ?? null;
  const supabase = await createClient();
  const { data } = await supabase.from("developers").select("*").eq("developer_id", id).single();
  return data;
}

export type AreaWithRegion = import("@/lib/types/database").Area & {
  region_name?: string;
};

export async function getAreas(): Promise<AreaWithRegion[]> {
  if (useDemo()) return DEMO_AREAS;
  const supabase = await createClient();
  const { data } = await supabase
    .from("areas")
    .select("*, regions(region_name)")
    .order("area_name");
  return (data ?? []).map((a) => {
    const row = a as AreaWithRegion & { regions?: { region_name?: string } };
    return {
      ...row,
      region_name: row.regions?.region_name ?? row.region_name,
    };
  });
}

export async function getAreaById(id: string) {
  if (useDemo()) return DEMO_AREAS.find((a) => a.area_id === id) ?? null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("areas")
    .select("*, regions(region_name)")
    .eq("area_id", id)
    .single();
  return data;
}

export async function getCompounds(filters?: {
  q?: string;
  area_id?: string;
  developer_id?: string;
}) {
  if (useDemo()) {
    let list = DEMO_COMPOUNDS;
    if (filters?.q) {
      const s = filters.q.toLowerCase();
      list = list.filter(
        (c) =>
          c.compound_name.toLowerCase().includes(s) ||
          c.developers?.developer_name?.toLowerCase().includes(s)
      );
    }
    if (filters?.area_id) list = list.filter((c) => c.area_id === filters.area_id);
    if (filters?.developer_id)
      list = list.filter((c) => c.developer_id === filters.developer_id);
    return list;
  }
  const supabase = await createClient();
  let q = supabase
    .from("compounds")
    .select("*, developers(developer_name), areas(area_name)")
    .order("compound_name");
  if (filters?.q) q = q.ilike("compound_name", `%${filters.q}%`);
  if (filters?.area_id) q = q.eq("area_id", filters.area_id);
  if (filters?.developer_id) q = q.eq("developer_id", filters.developer_id);
  const { data } = await q;
  return data ?? [];
}

export async function getCompoundById(id: string) {
  if (useDemo()) return DEMO_COMPOUNDS.find((c) => c.compound_id === id) ?? null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("compounds")
    .select("*, developers(*), areas(*, regions(region_name))")
    .eq("compound_id", id)
    .single();
  return data;
}

export async function getPricingHistory(compoundId?: string) {
  if (useDemo()) {
    return [
      {
        pricing_id: "1",
        compound_id: "44444444-4444-4444-4444-444444444401",
        record_date: "2025-01-01",
        average_price: 9000000,
        price_per_sqm: 62000,
        confidence_score: 85,
        source_url: "https://example.com/pricing/jan2025",
      },
      {
        pricing_id: "2",
        compound_id: "44444444-4444-4444-4444-444444444401",
        record_date: "2026-01-01",
        average_price: 9350000,
        price_per_sqm: 67000,
        confidence_score: 95,
        source_url: "https://example.com/pricing/jan2026",
      },
    ];
  }
  const supabase = await createClient();
  let q = supabase.from("pricing_history").select("*").order("record_date", { ascending: false });
  if (compoundId) q = q.eq("compound_id", compoundId);
  const { data } = await q.limit(100);
  return data ?? [];
}

export async function getMarketNews() {
  if (useDemo()) return DEMO_NEWS;
  const supabase = await createClient();
  const { data } = await supabase.from("market_news").select("*").order("date", { ascending: false }).limit(50);
  return data ?? [];
}

export async function getDeveloperMarketShare() {
  if (useDemo()) {
    return DEMO_DEVELOPERS.map((d) => ({
      developer_name: d.developer_name,
      compound_count: DEMO_COMPOUNDS.filter((c) => c.developer_id === d.developer_id).length,
      market_share_pct: 20,
    }));
  }
  const supabase = await createClient();
  const { data } = await supabase.from("v_developer_market_share").select("*").limit(20);
  return data ?? [];
}

export async function getAreaPriceComparison() {
  if (useDemo()) {
    return DEMO_AREAS.map((a) => ({
      area_name: a.area_name,
      average_price_per_sqm: a.average_price_per_sqm,
      investment_score: a.investment_score,
    }));
  }
  const supabase = await createClient();
  const { data } = await supabase.from("v_area_price_comparison").select("*");
  return data ?? [];
}

export async function getLeads() {
  if (useDemo()) {
    return [
      {
        lead_id: "1",
        lead_status: "qualified",
        source: "Referral",
        follow_up_date: "2026-06-10",
        notes: "Interested in New Cairo 3BR",
        client_profiles: { client_name: "Ahmed Hassan", budget_max: 8000000 },
      },
    ];
  }
  const supabase = await createClient();
  const { data } = await supabase
    .from("leads")
    .select("*, client_profiles(client_name, budget_max)")
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getMatchCandidates() {
  const compounds = await getCompounds();
  return compounds.map((c) => ({
    ...c,
    developer_name: c.developers?.developer_name,
    area_name: c.areas?.area_name,
  }));
}
