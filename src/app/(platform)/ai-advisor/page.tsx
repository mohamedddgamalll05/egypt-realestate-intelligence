import { AdvisorChat } from "@/components/ai-advisor/AdvisorChat";

export default function AIAdvisorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">AI Real Estate Advisor</h1>
        <p className="text-sm text-slate-400">
          Answers grounded in developers, areas, and compounds — never invents prices without source
        </p>
      </div>
      <AdvisorChat />
    </div>
  );
}
