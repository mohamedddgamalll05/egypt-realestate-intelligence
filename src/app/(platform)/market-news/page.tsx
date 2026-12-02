import { getMarketNews } from "@/lib/data/queries";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const impactVariant: Record<string, "default" | "warning" | "danger" | "info"> = {
  low: "default",
  medium: "warning",
  high: "danger",
  critical: "danger",
};

export default async function MarketNewsPage({
  searchParams,
}: {
  searchParams: Promise<{ impact?: string }>;
}) {
  const params = await searchParams;
  let news = await getMarketNews();
  if (params.impact) {
    news = news.filter((n) => n.impact_level === params.impact);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Market News</h1>
          <p className="text-sm text-slate-400">Launches, pricing, construction, infrastructure</p>
        </div>
        <form className="flex gap-2">
          <select
            name="impact"
            defaultValue={params.impact ?? ""}
            className="rounded-lg border border-[#1e3a5f] bg-[#152a4a] px-3 py-2 text-sm text-white"
          >
            <option value="">All impact levels</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
          <button type="submit" className="rounded-lg bg-[#c9a227] px-4 py-2 text-sm font-medium text-[#0f1f38]">
            Filter
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {news.map((n) => (
          <Card key={n.news_id}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs text-slate-500">{n.date}</p>
                <h3 className="font-semibold text-slate-900">{n.headline}</h3>
                {n.summary && <p className="mt-2 text-sm text-slate-600">{n.summary}</p>}
              </div>
              <div className="flex gap-2">
                {n.news_type && <Badge>{n.news_type}</Badge>}
                {n.impact_level && (
                  <Badge variant={impactVariant[n.impact_level] ?? "default"}>
                    {n.impact_level}
                  </Badge>
                )}
              </div>
            </div>
            {n.source_url && (
              <a
                href={n.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs text-[#c9a227] hover:underline"
              >
                View source
              </a>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
