import type { Compound, Developer, Area } from "@/lib/types/database";

export interface AdvisorContext {
  compounds: (Compound & { developers?: Developer; areas?: Area })[];
  developers: Developer[];
  areas: Area[];
}

export function buildAdvisorContext(ctx: AdvisorContext): string {
  const devSummary = ctx.developers
    .slice(0, 30)
    .map(
      (d) =>
        `- ${d.developer_name}: investment=${d.investment_score ?? "N/A"}, reputation=${d.developer_reputation_score ?? "N/A"}, projects=${d.total_projects ?? 0}, segment=${(d.primary_segments ?? []).join("/")}`
    )
    .join("\n");

  const areaSummary = ctx.areas
    .slice(0, 30)
    .map(
      (a) =>
        `- ${a.area_name}: avg EGP/sqm=${a.average_price_per_sqm ?? "N/A"}, investment=${a.investment_score ?? "N/A"}, rental demand=${a.rental_demand_score ?? "N/A"}`
    )
    .join("\n");

  const compoundSummary = ctx.compounds
    .slice(0, 50)
    .map(
      (c) =>
        `- ${c.compound_name} (${c.developers?.developer_name ?? "Unknown dev"}) in ${c.areas?.area_name ?? "Unknown area"}: from EGP ${c.starting_price ?? "N/A"}, investment=${c.investment_score ?? "N/A"}, rental=${c.rental_score ?? "N/A"}, status=${c.project_status ?? "N/A"}`
    )
    .join("\n");

  return `EGYPT REAL ESTATE INTELLIGENCE DATABASE (verified sample — always cite source URLs when advising)

DEVELOPERS:
${devSummary}

AREAS:
${areaSummary}

COMPOUNDS:
${compoundSummary}

RULES: Never invent prices. If data is missing, say so. Flag records without source_url. Warn if last_verified_date > 90 days old.`;
}

export function answerFromDatabase(question: string, ctx: AdvisorContext): string {
  const q = question.toLowerCase();

  if (q.includes("new cairo") && (q.includes("invest") || q.includes("best compound"))) {
    const matches = ctx.compounds
      .filter((c) => c.areas?.area_name?.toLowerCase().includes("new cairo"))
      .sort((a, b) => (b.investment_score ?? 0) - (a.investment_score ?? 0))
      .slice(0, 5);
    if (matches.length === 0) return "No New Cairo compounds found in the current database.";
    return (
      "**Top New Cairo compounds for investment** (by investment score):\n\n" +
      matches
        .map(
          (c, i) =>
            `${i + 1}. **${c.compound_name}** — ${c.developers?.developer_name}: investment score ${c.investment_score ?? "N/A"}, starting ~EGP ${c.starting_price?.toLocaleString() ?? "verify"}, rental ${c.rental_score ?? "N/A"}`
        )
        .join("\n") +
      "\n\n*Verify pricing via source_url before client presentation.*"
    );
  }

  if (q.match(/\d+\s*m/) || q.includes("budget")) {
    const budgetMatch = q.match(/(\d+(?:\.\d+)?)\s*m/i);
    const millions = budgetMatch ? parseFloat(budgetMatch[1]) * 1_000_000 : 8_000_000;
    const matches = ctx.compounds
      .filter((c) => c.starting_price != null && c.starting_price <= millions * 1.1)
      .sort((a, b) => (b.investment_score ?? 0) - (a.investment_score ?? 0))
      .slice(0, 5);
    return (
      `**Recommendations for ~EGP ${millions.toLocaleString()} budget:**\n\n` +
      matches
        .map(
          (c, i) =>
            `${i + 1}. **${c.compound_name}** in ${c.areas?.area_name} — from EGP ${c.starting_price?.toLocaleString()}, match purpose to family/investment scores (${c.family_living_score}/${c.investment_score})`
        )
        .join("\n")
    );
  }

  if (q.includes("sheikh zayed") && q.includes("developer")) {
    const inArea = ctx.compounds.filter((c) =>
      c.areas?.area_name?.toLowerCase().includes("sheikh zayed")
    );
    const devIds = [...new Set(inArea.map((c) => c.developer_id))];
    const devs = ctx.developers
      .filter((d) => devIds.includes(d.developer_id))
      .sort((a, b) => (b.developer_reputation_score ?? 0) - (a.developer_reputation_score ?? 0));
    return (
      "**Strongest developers in Sheikh Zayed** (by reputation in-area):\n\n" +
      devs
        .map(
          (d, i) =>
            `${i + 1}. **${d.developer_name}** — reputation ${d.developer_reputation_score}, financial ${d.financial_strength_score}`
        )
        .join("\n")
    );
  }

  if (q.includes("compare") && q.includes(" vs ")) {
    const parts = question.split(/ vs /i);
    if (parts.length >= 2) {
      const a = parts[0].replace(/compare/gi, "").trim();
      const b = parts[1].trim();
      const ca = ctx.compounds.find((c) => c.compound_name.toLowerCase().includes(a.toLowerCase()));
      const cb = ctx.compounds.find((c) => c.compound_name.toLowerCase().includes(b.toLowerCase()));
      if (ca && cb) {
        return `**${ca.compound_name}** vs **${cb.compound_name}**:\n| Metric | ${ca.compound_name} | ${cb.compound_name} |\n|--------|---------|----------|\n| Starting price | EGP ${ca.starting_price?.toLocaleString() ?? "—"} | EGP ${cb.starting_price?.toLocaleString() ?? "—"} |\n| Investment | ${ca.investment_score ?? "—"} | ${cb.investment_score ?? "—"} |\n| Rental | ${ca.rental_score ?? "—"} | ${cb.rental_score ?? "—"} |\n| Risk | ${ca.risk_score ?? "—"} | ${cb.risk_score ?? "—"} |\n| Developer | ${ca.developers?.developer_name} | ${cb.developers?.developer_name} |`;
      }
    }
  }

  if (q.includes("weakness") || q.includes("swot")) {
    const name = ctx.compounds.find((c) => q.includes(c.compound_name.toLowerCase()));
    if (name) {
      return `For **${name.compound_name}**: check the SWOT section on the compound detail page. Key metrics: risk ${name.risk_score}, delivery ${name.project_status}. Always validate with latest source.`;
    }
  }

  if (q.includes("push this month") || q.includes("best projects")) {
    const recent = [...ctx.compounds]
      .filter((c) => c.launch_date)
      .sort((a, b) => (b.investment_score ?? 0) - (a.investment_score ?? 0))
      .slice(0, 5);
    return (
      "**Projects to prioritize this month** (high investment + active pipeline):\n\n" +
      recent
        .map(
          (c, i) =>
            `${i + 1}. **${c.compound_name}** — ${c.developers?.developer_name}, investment ${c.investment_score}, status ${c.project_status}`
        )
        .join("\n")
    );
  }

  return `I can help with:\n- Best compounds by area (e.g. New Cairo investment)\n- Client budget recommendations (e.g. 8M EGP)\n- Developer strength by area\n- Compound comparisons (A vs B)\n- Monthly push list\n\nYour question: "${question}"\n\nTry a more specific query, or connect OpenAI API for enhanced natural language.`;
}
