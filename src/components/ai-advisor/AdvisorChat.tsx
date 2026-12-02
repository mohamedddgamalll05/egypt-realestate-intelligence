"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";

const SUGGESTIONS = [
  "What are the best compounds in New Cairo for investment?",
  "What should I recommend for a client with 8M budget?",
  "Which developer is strongest in Sheikh Zayed?",
  "Compare Uptown Cairo vs VYE SODIC",
  "What are the best projects to push this month?",
];

export function AdvisorChat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function ask(q: string) {
    setQuestion(q);
    setLoading(true);
    setAnswer(null);
    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      setAnswer(data.answer ?? data.error ?? "No response");
    } catch {
      setAnswer("Failed to reach advisor. Check connection.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <Card title="Ask the AI Real Estate Advisor" subtitle="Powered by your intelligence database">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={3}
          placeholder="Ask about compounds, developers, areas, client budgets..."
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={() => ask(question)}
          disabled={loading || !question.trim()}
          className="mt-3 rounded-lg bg-[#0f1f38] px-5 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Ask Advisor"}
        </button>
        <div className="mt-4 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => ask(s)}
              className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 hover:border-[#c9a227] hover:text-[#8a7019]"
            >
              {s}
            </button>
          ))}
        </div>
      </Card>

      {answer && (
        <Card title="Response">
          <div className="prose prose-sm max-w-none whitespace-pre-wrap text-slate-700">
            {answer}
          </div>
        </Card>
      )}
    </div>
  );
}
