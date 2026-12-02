import Link from "next/link";
import { getDevelopers } from "@/lib/data/queries";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { ScoreBar } from "@/components/ui/ScoreBar";

export default async function DevelopersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; tier?: string }>;
}) {
  const params = await searchParams;
  let developers = await getDevelopers(params.q);
  if (params.tier) {
    developers = developers.filter(
      (d) => d.market_category?.toLowerCase().includes(params.tier!.toLowerCase())
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Developer Intelligence</h1>
          <p className="text-sm text-slate-400">{developers.length} developers tracked</p>
        </div>
        <form className="flex gap-2">
          <input
            name="q"
            defaultValue={params.q}
            placeholder="Search developers..."
            className="rounded-lg border border-[#1e3a5f] bg-[#152a4a] px-4 py-2 text-sm text-white"
          />
          <select
            name="tier"
            defaultValue={params.tier ?? ""}
            className="rounded-lg border border-[#1e3a5f] bg-[#152a4a] px-3 py-2 text-sm text-white"
          >
            <option value="">All tiers</option>
            <option value="Tier 1">Tier 1</option>
            <option value="Tier 2">Tier 2</option>
          </select>
          <button
            type="submit"
            className="rounded-lg bg-[#c9a227] px-4 py-2 text-sm font-medium text-[#0f1f38]"
          >
            Filter
          </button>
        </form>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {developers.map((d) => (
          <Link key={d.developer_id} href={`/developers/${d.developer_id}`}>
            <Card className="h-full transition-shadow hover:shadow-md">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900">{d.developer_name}</h3>
                  {d.arabic_name && (
                    <p className="text-sm text-slate-500">{d.arabic_name}</p>
                  )}
                </div>
                {d.market_category && <Badge variant="gold">{d.market_category}</Badge>}
              </div>
              <div className="mt-4 space-y-2">
                <ScoreBar label="Reputation" value={d.developer_reputation_score} />
                <ScoreBar label="Investment" value={d.investment_score} />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <span>{d.total_projects ?? 0} projects</span>
                <DataQualityBadge
                  sourceUrl={d.source_url}
                  lastVerified={d.last_verified_date}
                />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
