import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const TABLES = [
  "regions", "areas", "developers", "compounds", "unit_types",
  "pricing_history", "payment_plans", "amenities", "compound_amenities",
  "construction_updates", "market_news", "swot_analysis", "sales_intelligence",
  "competitors", "investment_analysis", "rental_analysis", "resale_analysis",
  "client_profiles", "leads", "recommendations", "data_sources", "data_audit_logs",
];

const ROLES = [
  { role: "Admin", access: "Full CRUD on all tables, user roles, audit logs" },
  { role: "Manager", access: "Write market data, news, pricing; read CRM" },
  { role: "Agent", access: "CRM read/write, recommendations, read market data" },
  { role: "Viewer", access: "Read-only intelligence data" },
];

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
        <p className="text-sm text-slate-400">
          Full CRUD via Supabase Studio or extend with admin UI — RLS enforces roles
        </p>
      </div>

      <Card title="Role-Based Access">
        <div className="space-y-3">
          {ROLES.map((r) => (
            <div key={r.role} className="flex flex-wrap gap-2 items-start border-b border-slate-100 pb-3 last:border-0">
              <Badge variant="gold">{r.role}</Badge>
              <span className="text-sm text-slate-600">{r.access}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Database Tables (CRUD)">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {TABLES.map((t) => (
            <div
              key={t}
              className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-sm font-mono text-slate-700"
            >
              {t}
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Use Supabase Dashboard → Table Editor for production CRUD, or build row editors per table.
          Service role key required for bulk import bypassing RLS.
        </p>
      </Card>

      <Card title="Data Audit">
        <p className="text-sm text-slate-600">
          All changes can be logged to data_audit_logs (table_name, record_id, field_name, old/new values, updated_by).
          Enable triggers in a future migration for automatic auditing.
        </p>
      </Card>
    </div>
  );
}
