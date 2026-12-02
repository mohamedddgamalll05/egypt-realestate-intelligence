import Link from "next/link";
import { getAreas } from "@/lib/data/queries";
import { Card } from "@/components/ui/Card";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { formatCurrency, formatPercent } from "@/lib/utils";

export default async function AreasPage() {
  const areas = await getAreas();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Area Intelligence</h1>
        <p className="text-sm text-slate-400">{areas.length} areas across Egypt</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {areas.map((a) => (
          <Link key={a.area_id} href={`/areas/${a.area_id}`}>
            <Card className="hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-slate-900">{a.area_name}</h3>
                  <p className="text-sm text-slate-500">
                    {a.region_name ?? "Egypt"}
                    {a.sub_area ? ` · ${a.sub_area}` : ""}
                  </p>
                </div>
                <DataQualityBadge sourceUrl={a.source_url} lastVerified={a.last_verified_date} />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center text-sm">
                <div>
                  <p className="text-slate-500 text-xs">Avg / sqm</p>
                  <p className="font-semibold tabular-nums">
                    {formatCurrency(a.average_price_per_sqm)}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs">Growth</p>
                  <p className="font-semibold">{formatPercent(a.price_growth)}</p>
                </div>
                <div>
                  <p className="text-slate-500 text-xs">Investment</p>
                  <p className="font-semibold">{a.investment_score ?? "—"}</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
