import { getAreas, getDevelopers } from "@/lib/data/queries";
import { MatchForm } from "@/components/client-matching/MatchForm";

export default async function ClientMatchingPage() {
  const [areas, developers] = await Promise.all([getAreas(), getDevelopers()]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Client Matching Engine</h1>
        <p className="text-sm text-slate-400">
          Weighted algorithm: budget fit, purpose scores, area, risk, delivery
        </p>
      </div>
      <MatchForm areas={areas} developers={developers} />
    </div>
  );
}
