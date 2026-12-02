import type { ClientMatchInput, Compound, MatchResult } from "@/lib/types/database";

type ScoredCompound = Compound & {
  developer_name?: string;
  area_name?: string;
  sales_objections?: string | null;
  alternative_projects?: string[] | null;
};

const PURPOSE_WEIGHTS: Record<ClientMatchInput["purpose"], {
  investment: number;
  rental: number;
  resale: number;
  family: number;
  luxury: number;
  vacation: number;
  risk: number;
}> = {
  investment: { investment: 0.35, rental: 0.2, resale: 0.2, family: 0.05, luxury: 0.1, vacation: 0, risk: -0.1 },
  family: { investment: 0.1, rental: 0.1, resale: 0.1, family: 0.4, luxury: 0.05, vacation: 0, risk: -0.25 },
  luxury: { investment: 0.1, rental: 0.05, resale: 0.1, family: 0.1, luxury: 0.45, vacation: 0, risk: -0.2 },
  vacation: { investment: 0.15, rental: 0.15, resale: 0.1, family: 0.1, luxury: 0.15, vacation: 0.25, risk: -0.1 },
  resale: { investment: 0.15, rental: 0.1, resale: 0.35, family: 0.1, luxury: 0.05, vacation: 0, risk: -0.25 },
};

function score(value: number | null | undefined, fallback = 50): number {
  return value ?? fallback;
}

function budgetFit(price: number | null | undefined, min: number, max: number): number {
  if (price == null) return 40;
  if (price >= min && price <= max) return 100;
  if (price < min) {
    const gap = (min - price) / min;
    return Math.max(20, 100 - gap * 100);
  }
  const gap = (price - max) / max;
  return Math.max(0, 100 - gap * 150);
}

function riskFit(compoundRisk: number | null | undefined, appetite: ClientMatchInput["risk_appetite"]): number {
  const r = score(compoundRisk, 50);
  const target = appetite === "low" ? 25 : appetite === "medium" ? 50 : 75;
  return 100 - Math.abs(r - target);
}

function deliveryFit(
  status: string | null | undefined,
  pref: ClientMatchInput["delivery_preference"]
): number {
  if (!pref || pref === "any") return 80;
  const s = (status ?? "").toLowerCase();
  if (pref === "ready" && (s === "delivered" || s === "delivering")) return 100;
  if (pref === "under_construction" && s === "under_construction") return 100;
  if (pref === "ready" && s === "under_construction") return 30;
  if (pref === "under_construction" && s === "delivered") return 50;
  return 60;
}

export function matchCompounds(
  compounds: ScoredCompound[],
  input: ClientMatchInput
): MatchResult[] {
  const weights = PURPOSE_WEIGHTS[input.purpose];

  const scored = compounds.map((c) => {
    const inv = score(c.investment_score);
    const rent = score(c.rental_score);
    const res = score(c.resale_score);
    const fam = score(c.family_living_score);
    const lux = score(c.luxury_score);
    const vac = score(c.vacation_score);
    const risk = score(c.risk_score);

    const purposeScore =
      inv * weights.investment +
      rent * weights.rental +
      res * weights.resale +
      fam * weights.family +
      lux * weights.luxury +
      vac * weights.vacation +
      risk * weights.risk;

    const budget = budgetFit(c.starting_price, input.budget_min, input.budget_max);
    const riskMatch = riskFit(c.risk_score, input.risk_appetite);
    const delivery = deliveryFit(c.project_status, input.delivery_preference);

    let areaBonus = 70;
    if (input.preferred_area_id && c.area_id === input.preferred_area_id) areaBonus = 100;
    else if (input.preferred_region_id && c.region_id === input.preferred_region_id) areaBonus = 85;

    let devBonus = 70;
    if (input.developer_preference_id && c.developer_id === input.developer_preference_id) devBonus = 100;

    let rentalBonus = input.rental_goal ? rent : 70;

    const match_score = Math.round(
      purposeScore * 0.35 +
        budget * 0.25 +
        riskMatch * 0.1 +
        delivery * 0.1 +
        areaBonus * 0.1 +
        devBonus * 0.05 +
        rentalBonus * 0.05
    );

    const reasons: string[] = [];
    if (budget >= 80) reasons.push("Fits client budget range");
    if (inv >= 80 && input.purpose === "investment") reasons.push("Strong investment score");
    if (fam >= 80 && input.purpose === "family") reasons.push("Excellent family living score");
    if (lux >= 80 && input.purpose === "luxury") reasons.push("Premium luxury positioning");
    if (rent >= 75 && input.rental_goal) reasons.push("Solid rental potential");
    if (areaBonus === 100) reasons.push("Located in preferred area");

    return {
      compound_id: c.compound_id,
      compound_name: c.compound_name,
      developer_name: c.developer_name ?? c.developers?.developer_name ?? "—",
      area_name: c.area_name ?? c.areas?.area_name ?? "—",
      starting_price: c.starting_price ?? null,
      match_score: Math.min(100, match_score),
      investment_score: inv,
      rental_score: rent,
      resale_score: res,
      risk_score: risk,
      reason_for_recommendation:
        reasons.length > 0 ? reasons.join(". ") + "." : "Balanced match across client criteria.",
      possible_objections: c.sales_objections ?? "Verify pricing and delivery timeline with latest source.",
      alternative_projects: c.alternative_projects ?? [],
    } satisfies MatchResult;
  });

  return scored.sort((a, b) => b.match_score - a.match_score).slice(0, 10);
}
