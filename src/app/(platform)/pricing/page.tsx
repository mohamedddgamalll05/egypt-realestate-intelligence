import { getPricingHistory, getCompounds } from "@/lib/data/queries";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";

export default async function PricingPage() {
  const [records, compounds] = await Promise.all([
    getPricingHistory(),
    getCompounds(),
  ]);

  const compoundMap = Object.fromEntries(
    compounds.map((c) => [c.compound_id, c.compound_name])
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Pricing History</h1>
        <p className="text-sm text-slate-400">
          Track historical prices with source URL and confidence scores
        </p>
      </div>

      <Card title="Add Price Record" subtitle="Use Admin Panel or Supabase for bulk inserts">
        <p className="text-sm text-slate-600">
          Required: compound_id, record_date, source_url. Optional: unit_type_id, confidence_score (0–100).
        </p>
      </Card>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr className="text-left text-slate-600">
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Compound</th>
              <th className="px-4 py-3">Avg Price</th>
              <th className="px-4 py-3">EGP/sqm</th>
              <th className="px-4 py-3">Confidence</th>
              <th className="px-4 py-3">Source</th>
            </tr>
          </thead>
          <tbody>
            {records.map((p: {
              pricing_id: string;
              record_date: string;
              compound_id: string;
              average_price?: number;
              price_per_sqm?: number;
              confidence_score?: number;
              source_url?: string;
            }) => (
              <tr key={p.pricing_id} className="border-t">
                <td className="px-4 py-3">{p.record_date}</td>
                <td className="px-4 py-3">{compoundMap[p.compound_id] ?? p.compound_id}</td>
                <td className="px-4 py-3">{formatCurrency(p.average_price)}</td>
                <td className="px-4 py-3">{formatCurrency(p.price_per_sqm)}</td>
                <td className="px-4 py-3">
                  {p.confidence_score != null ? (
                    <Badge variant={p.confidence_score >= 90 ? "success" : "warning"}>
                      {p.confidence_score}%
                    </Badge>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="px-4 py-3">
                  {p.source_url ? (
                    <a href={p.source_url} className="text-[#c9a227] hover:underline text-xs">
                      Source
                    </a>
                  ) : (
                    <Badge variant="warning">No source</Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
