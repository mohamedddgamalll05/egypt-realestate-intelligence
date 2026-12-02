import Link from "next/link";
import { getCompounds, getAreas, getDevelopers } from "@/lib/data/queries";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { formatCurrency } from "@/lib/utils";

export default async function CompoundsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; area_id?: string; developer_id?: string }>;
}) {
  const params = await searchParams;
  const [compounds, areas, developers] = await Promise.all([
    getCompounds({
      q: params.q,
      area_id: params.area_id,
      developer_id: params.developer_id,
    }),
    getAreas(),
    getDevelopers(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Compound Database</h1>
        <p className="text-sm text-slate-400">{compounds.length} projects</p>
      </div>

      <Card>
        <form className="flex flex-wrap gap-3">
          <input
            name="q"
            defaultValue={params.q}
            placeholder="Search compounds..."
            className="flex-1 min-w-[200px] rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
          <select
            name="area_id"
            defaultValue={params.area_id ?? ""}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="">All areas</option>
            {areas.map((a) => (
              <option key={a.area_id} value={a.area_id}>
                {a.area_name}
              </option>
            ))}
          </select>
          <select
            name="developer_id"
            defaultValue={params.developer_id ?? ""}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="">All developers</option>
            {developers.map((d) => (
              <option key={d.developer_id} value={d.developer_id}>
                {d.developer_name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded-lg bg-[#0f1f38] px-4 py-2 text-sm font-medium text-white"
          >
            Filter
          </button>
        </form>
      </Card>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr className="text-left text-slate-600">
              <th className="px-4 py-3">Compound</th>
              <th className="px-4 py-3">Developer</th>
              <th className="px-4 py-3">Area</th>
              <th className="px-4 py-3">From</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Quality</th>
            </tr>
          </thead>
          <tbody>
            {compounds.map((c) => (
              <tr key={c.compound_id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3">
                  <Link
                    href={`/compounds/${c.compound_id}`}
                    className="font-medium text-[#0f1f38] hover:text-[#c9a227]"
                  >
                    {c.compound_name}
                  </Link>
                </td>
                <td className="px-4 py-3">{c.developers?.developer_name}</td>
                <td className="px-4 py-3">{c.areas?.area_name}</td>
                <td className="px-4 py-3 tabular-nums">{formatCurrency(c.starting_price)}</td>
                <td className="px-4 py-3">
                  <Badge>{c.project_status ?? "—"}</Badge>
                </td>
                <td className="px-4 py-3">
                  <DataQualityBadge
                    sourceUrl={c.source_url}
                    lastVerified={c.last_verified_date}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
