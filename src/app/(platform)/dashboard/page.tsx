import { Card, StatCard } from "@/components/ui/Card";
import {
  AreaPriceChart,
  DeveloperShareChart,
  PriceTrendChart,
} from "@/components/charts/DashboardCharts";
import {
  getExecutiveDashboard,
  getDeveloperMarketShare,
  getAreaPriceComparison,
  getCompounds,
} from "@/lib/data/queries";
import { CHART_AREA_PRICES } from "@/lib/data/demo";
import { formatCurrency, formatNumber } from "@/lib/utils";
import Link from "next/link";

export default async function DashboardPage() {
  const [stats, devShare, areaPrices, compounds] = await Promise.all([
    getExecutiveDashboard(),
    getDeveloperMarketShare(),
    getAreaPriceComparison(),
    getCompounds(),
  ]);

  const topRoi = [...compounds].sort(
    (a, b) => (b.investment_score ?? 0) - (a.investment_score ?? 0)
  )[0];
  const topRental = [...compounds].sort(
    (a, b) => (b.rental_score ?? 0) - (a.rental_score ?? 0)
  )[0];
  const newest = [...compounds].sort((a, b) =>
    (b.launch_date ?? "").localeCompare(a.launch_date ?? "")
  )[0];

  const areaChartData =
    areaPrices.length > 0
      ? areaPrices.map((a: { area_name: string; average_price_per_sqm?: number }) => ({
          name: a.area_name,
          price: a.average_price_per_sqm ?? 0,
        }))
      : CHART_AREA_PRICES;

  const devChartData = devShare.map(
    (d: { developer_name: string; compound_count?: number; projects?: number }) => ({
      name: d.developer_name,
      projects: d.compound_count ?? d.projects ?? 0,
    })
  );

  const priceTrend = [
    { date: "2024 Q1", price: 38000 },
    { date: "2024 Q3", price: 41000 },
    { date: "2025 Q1", price: 43000 },
    { date: "2025 Q3", price: 45000 },
    { date: "2026 Q1", price: stats.avg_price_per_sqm ?? 47000 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Executive Dashboard</h1>
        <p className="mt-1 text-sm text-slate-400">
          Egyptian market overview — developers, areas, compounds, and KPIs
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
        <StatCard label="Developers" value={formatNumber(stats.total_developers)} accent />
        <StatCard label="Areas" value={formatNumber(stats.total_areas)} />
        <StatCard label="Compounds" value={formatNumber(stats.total_compounds)} />
        <StatCard label="Unit Types" value={formatNumber(stats.total_unit_types)} />
        <StatCard
          label="Avg Price / sqm"
          value={formatCurrency(stats.avg_price_per_sqm ?? 0)}
          hint="Market-wide average"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Most Expensive Area" className="lg:col-span-1">
          <p className="text-xl font-semibold text-[#0f1f38]">
            {stats.most_expensive_area ?? "—"}
          </p>
        </Card>
        <Card title="Most Affordable Area">
          <p className="text-xl font-semibold text-[#0f1f38]">
            {stats.most_affordable_area ?? "—"}
          </p>
        </Card>
        <Card title="Highest Investment Compound">
          <Link
            href={`/compounds/${topRoi?.compound_id}`}
            className="text-xl font-semibold text-[#c9a227] hover:underline"
          >
            {topRoi?.compound_name ?? "—"}
          </Link>
          <p className="mt-1 text-sm text-slate-500">
            Score: {topRoi?.investment_score ?? "—"}
          </p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Area Price Comparison" subtitle="Average EGP per sqm">
          <AreaPriceChart data={areaChartData} />
        </Card>
        <Card title="Developer Market Share" subtitle="By compound count">
          <DeveloperShareChart data={devChartData} />
        </Card>
        <Card title="Price Growth Trends" subtitle="Market index (illustrative)">
          <PriceTrendChart data={priceTrend} />
        </Card>
        <Card title="Market Highlights">
          <ul className="space-y-3 text-sm text-slate-700">
            <li>
              <span className="font-medium">Highest rental yield:</span>{" "}
              <Link href={`/compounds/${topRental?.compound_id}`} className="text-[#c9a227]">
                {topRental?.compound_name}
              </Link>
            </li>
            <li>
              <span className="font-medium">Newest launch:</span> {newest?.compound_name}
            </li>
            <li>
              <span className="font-medium">Fastest growing area:</span> New Cairo (+12%)
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
