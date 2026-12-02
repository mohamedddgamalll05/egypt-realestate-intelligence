import { notFound } from "next/navigation";
import Link from "next/link";
import { getDeveloperById, getCompounds } from "@/lib/data/queries";
import { Card } from "@/components/ui/Card";
import { ScoreBar } from "@/components/ui/ScoreBar";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { Badge } from "@/components/ui/Badge";

export default async function DeveloperDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const developer = await getDeveloperById(id);
  if (!developer) notFound();

  const portfolio = (await getCompounds({ developer_id: id })).filter(
    (c) => c.developer_id === id
  );

  const scores = [
    { label: "Reputation", value: developer.developer_reputation_score },
    { label: "Financial Strength", value: developer.financial_strength_score },
    { label: "Construction Quality", value: developer.construction_quality_score },
    { label: "Delivery Reliability", value: developer.delivery_reliability_score },
    { label: "Investment", value: developer.investment_score },
    { label: "Luxury", value: developer.luxury_score },
  ];

  return (
    <div className="space-y-6">
      <div>
        <Link href="/developers" className="text-sm text-[#c9a227] hover:underline">
          ← Developers
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-white">{developer.developer_name}</h1>
        <div className="mt-2 flex flex-wrap gap-2">
          {developer.market_category && (
            <Badge variant="gold">{developer.market_category}</Badge>
          )}
          <DataQualityBadge
            sourceUrl={developer.source_url}
            lastVerified={developer.last_verified_date}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Scores Dashboard" className="lg:col-span-1">
          <div className="space-y-3">
            {scores.map((s) => (
              <ScoreBar key={s.label} label={s.label} value={s.value} />
            ))}
          </div>
        </Card>
        <Card title="Company Profile" className="lg:col-span-2">
          <dl className="grid gap-3 sm:grid-cols-2 text-sm">
            <div>
              <dt className="text-slate-500">Headquarters</dt>
              <dd className="font-medium">{developer.headquarters ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Founded</dt>
              <dd className="font-medium">{developer.founded_year ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Total Projects</dt>
              <dd className="font-medium">{developer.total_projects ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Under Construction</dt>
              <dd className="font-medium">
                {developer.under_construction_projects ?? "—"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-slate-500">Segments</dt>
              <dd className="font-medium">
                {(developer.primary_segments ?? []).join(", ") || "—"}
              </dd>
            </div>
            {developer.source_url && (
              <div className="sm:col-span-2">
                <dt className="text-slate-500">Source</dt>
                <dd>
                  <a
                    href={developer.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#c9a227] hover:underline"
                  >
                    {developer.source_url}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </Card>
      </div>

      <Card title="Project Portfolio">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-slate-500">
                <th className="pb-3 pr-4">Compound</th>
                <th className="pb-3 pr-4">Area</th>
                <th className="pb-3 pr-4">Starting Price</th>
                <th className="pb-3">Investment</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((c) => (
                <tr key={c.compound_id} className="border-b border-slate-100">
                  <td className="py-3">
                    <Link
                      href={`/compounds/${c.compound_id}`}
                      className="font-medium text-[#0f1f38] hover:text-[#c9a227]"
                    >
                      {c.compound_name}
                    </Link>
                  </td>
                  <td className="py-3">{c.areas?.area_name ?? "—"}</td>
                  <td className="py-3 tabular-nums">
                    {c.starting_price
                      ? `EGP ${c.starting_price.toLocaleString()}`
                      : "—"}
                  </td>
                  <td className="py-3">{c.investment_score ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
