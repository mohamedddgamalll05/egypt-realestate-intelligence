import { notFound } from "next/navigation";
import Link from "next/link";
import { getAreaById, getCompounds } from "@/lib/data/queries";
import { Card } from "@/components/ui/Card";
import { ScoreBar } from "@/components/ui/ScoreBar";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { formatCurrency, formatPercent } from "@/lib/utils";

export default async function AreaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const area = await getAreaById(id);
  if (!area) notFound();

  const compounds = (await getCompounds({ area_id: id })).filter((c) => c.area_id === id);

  return (
    <div className="space-y-6">
      <div>
        <Link href="/areas" className="text-sm text-[#c9a227] hover:underline">
          ← Areas
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-white">{area.area_name}</h1>
        <DataQualityBadge sourceUrl={area.source_url} lastVerified={area.last_verified_date} />
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <p className="text-xs text-slate-500">Avg Price / sqm</p>
          <p className="text-xl font-bold">{formatCurrency(area.average_price_per_sqm)}</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-500">Price Growth</p>
          <p className="text-xl font-bold">{formatPercent(area.price_growth)}</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-500">Rental Demand</p>
          <p className="text-xl font-bold">{area.rental_demand_score ?? "—"}</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-500">Risk Score</p>
          <p className="text-xl font-bold">{area.risk_score ?? "—"}</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Investment & Demand Scores">
          <div className="space-y-3">
            <ScoreBar label="Investment" value={area.investment_score} />
            <ScoreBar label="Rental Demand" value={area.rental_demand_score} />
            <ScoreBar label="Resale Demand" value={area.resale_demand_score} />
            <ScoreBar label="Infrastructure" value={area.infrastructure_score} />
            <ScoreBar label="Future Development" value={area.future_development_score} />
          </div>
        </Card>
        <Card title="Infrastructure">
          <ul className="space-y-2 text-sm text-slate-700">
            <li>Monorail: {area.monorail_access ? "Yes" : "No"}</li>
            <li>Metro: {area.metro_access ? "Yes" : "No"}</li>
            <li>{area.transportation_access ?? "Transport data pending source verification"}</li>
          </ul>
        </Card>
      </div>

      <Card title="Top Compounds in Area">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left text-slate-500">
              <th className="pb-2">Compound</th>
              <th className="pb-2">Developer</th>
              <th className="pb-2">From</th>
            </tr>
          </thead>
          <tbody>
            {compounds.map((c) => (
              <tr key={c.compound_id} className="border-b border-slate-100">
                <td className="py-2">
                  <Link href={`/compounds/${c.compound_id}`} className="text-[#c9a227] font-medium">
                    {c.compound_name}
                  </Link>
                </td>
                <td>{c.developers?.developer_name}</td>
                <td>{formatCurrency(c.starting_price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
