import { notFound } from "next/navigation";
import Link from "next/link";
import { getCompoundById, getPricingHistory } from "@/lib/data/queries";
import { Card } from "@/components/ui/Card";
import { ScoreBar } from "@/components/ui/ScoreBar";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { PriceTrendChart } from "@/components/charts/DashboardCharts";
import { formatCurrency } from "@/lib/utils";

export default async function CompoundDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const compound = await getCompoundById(id);
  if (!compound) notFound();

  const pricing = await getPricingHistory(id);
  const chartData = pricing
    .slice()
    .reverse()
    .map((p: { record_date: string; average_price?: number }) => ({
      date: p.record_date,
      price: p.average_price ?? 0,
    }));

  return (
    <div className="space-y-6">
      <div>
        <Link href="/compounds" className="text-sm text-[#c9a227] hover:underline">
          ← Compounds
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-white">{compound.compound_name}</h1>
        <p className="text-slate-400">
          {compound.developers?.developer_name} · {compound.areas?.area_name}
        </p>
        <div className="mt-2">
          <DataQualityBadge
            sourceUrl={compound.source_url}
            lastVerified={compound.last_verified_date}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <p className="text-xs text-slate-500">Starting Price</p>
          <p className="text-lg font-bold">{formatCurrency(compound.starting_price)}</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-500">Price / sqm</p>
          <p className="text-lg font-bold">{formatCurrency(compound.price_per_sqm)}</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-500">Construction</p>
          <p className="text-lg font-bold">{compound.construction_progress ?? "—"}%</p>
        </Card>
        <Card>
          <p className="text-xs text-slate-500">Delivery</p>
          <p className="text-lg font-bold">{compound.delivery_date ?? "TBD"}</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Scores">
          <div className="space-y-3">
            <ScoreBar label="Investment" value={compound.investment_score} />
            <ScoreBar label="Rental" value={compound.rental_score} />
            <ScoreBar label="Resale" value={compound.resale_score} />
            <ScoreBar label="Family Living" value={compound.family_living_score} />
            <ScoreBar label="Risk (lower better)" value={compound.risk_score} />
          </div>
        </Card>
        <Card title="Price History">
          {chartData.length > 0 ? (
            <PriceTrendChart data={chartData} />
          ) : (
            <p className="text-sm text-slate-500">No pricing history — add records in Pricing Center</p>
          )}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="SWOT Analysis">
          <p className="text-sm text-slate-600">
            View full SWOT in database. Connect Supabase for live SWOT records per compound.
          </p>
        </Card>
        <Card title="Sales Intelligence">
          <p className="text-sm text-slate-600">
            Selling points, objections, and closing scripts stored per compound in sales_intelligence table.
          </p>
        </Card>
        <Card title="Competitor Comparison">
          <p className="text-sm text-slate-600">
            Linked competitors in competitors table — price, ROI, and location comparisons.
          </p>
        </Card>
      </div>
    </div>
  );
}
