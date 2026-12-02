import { getLeads } from "@/lib/data/queries";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default async function LeadsPage() {
  const leads = await getLeads();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Leads / CRM Center</h1>
        <p className="text-sm text-slate-400">Pipeline tracking for agents and managers</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr className="text-left text-slate-600">
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Follow-up</th>
              <th className="px-4 py-3">Notes</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((l: {
              lead_id: string;
              lead_status: string;
              source?: string;
              follow_up_date?: string;
              notes?: string;
              client_profiles?: { client_name?: string; budget_max?: number };
            }) => (
              <tr key={l.lead_id} className="border-t">
                <td className="px-4 py-3 font-medium">
                  {l.client_profiles?.client_name ?? "—"}
                </td>
                <td className="px-4 py-3">
                  <Badge variant="gold">{l.lead_status}</Badge>
                </td>
                <td className="px-4 py-3">{l.source ?? "—"}</td>
                <td className="px-4 py-3">{l.follow_up_date ?? "—"}</td>
                <td className="px-4 py-3 text-slate-600">{l.notes ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Card title="CRM Features">
        <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
          <li>Link leads to client_profiles</li>
          <li>Assign agents (assigned_agent UUID)</li>
          <li>Statuses: new → contacted → qualified → viewing → won/lost</li>
          <li>Role access: admin, manager, agent (see RLS policies)</li>
        </ul>
      </Card>
    </div>
  );
}
