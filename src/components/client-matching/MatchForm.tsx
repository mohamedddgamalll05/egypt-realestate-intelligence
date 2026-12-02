"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { clientMatchSchema, type ClientMatchForm } from "@/lib/validation/schemas";
import type { MatchResult } from "@/lib/types/database";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

export function MatchForm({
  areas,
  developers,
}: {
  areas: { area_id: string; area_name: string }[];
  developers: { developer_id: string; developer_name: string }[];
}) {
  const [results, setResults] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<ClientMatchForm>({
    resolver: zodResolver(clientMatchSchema),
    defaultValues: {
      budget_min: 5000000,
      budget_max: 10000000,
      purpose: "investment",
      risk_appetite: "medium",
      delivery_preference: "any",
      cash_or_installment: "either",
      rental_goal: false,
    },
  });

  async function onSubmit(data: ClientMatchForm) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error?.message ?? "Match failed");
      setResults(json.results ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to match");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card title="Client Criteria">
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="block text-sm">
            <span className="text-slate-600">Budget Min (EGP)</span>
            <input
              type="number"
              {...register("budget_min", { valueAsNumber: true })}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
            {errors.budget_min && (
              <p className="text-xs text-red-600">{errors.budget_min.message}</p>
            )}
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">Budget Max (EGP)</span>
            <input
              type="number"
              {...register("budget_max", { valueAsNumber: true })}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">Preferred Area</span>
            <select {...register("preferred_area_id")} className="mt-1 w-full rounded-lg border px-3 py-2">
              <option value="">Any area</option>
              {areas.map((a) => (
                <option key={a.area_id} value={a.area_id}>
                  {a.area_name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">Purpose</span>
            <select {...register("purpose")} className="mt-1 w-full rounded-lg border px-3 py-2">
              <option value="investment">Investment</option>
              <option value="family">Family</option>
              <option value="luxury">Luxury</option>
              <option value="vacation">Vacation</option>
              <option value="resale">Resale</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">Unit Type</span>
            <input
              {...register("unit_type_preference")}
              placeholder="e.g. 3BR apartment"
              className="mt-1 w-full rounded-lg border px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">Delivery</span>
            <select {...register("delivery_preference")} className="mt-1 w-full rounded-lg border px-3 py-2">
              <option value="any">Any</option>
              <option value="ready">Ready</option>
              <option value="under_construction">Under construction</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">Risk Appetite</span>
            <select {...register("risk_appetite")} className="mt-1 w-full rounded-lg border px-3 py-2">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">Developer Preference</span>
            <select {...register("developer_preference_id")} className="mt-1 w-full rounded-lg border px-3 py-2">
              <option value="">Any developer</option>
              {developers.map((d) => (
                <option key={d.developer_id} value={d.developer_id}>
                  {d.developer_name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm pt-6">
            <input type="checkbox" {...register("rental_goal")} />
            Rental income goal
          </label>
          <div className="sm:col-span-2 lg:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-[#c9a227] px-6 py-2.5 font-medium text-[#0f1f38] disabled:opacity-50"
            >
              {loading ? "Matching..." : "Find Top 10 Compounds"}
            </button>
          </div>
        </form>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      </Card>

      {results.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Recommendations</h2>
          {results.map((r, i) => (
            <Card key={r.compound_id}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-xs text-slate-500">#{i + 1}</span>
                  <Link
                    href={`/compounds/${r.compound_id}`}
                    className="ml-2 text-lg font-semibold text-[#0f1f38] hover:text-[#c9a227]"
                  >
                    {r.compound_name}
                  </Link>
                  <p className="text-sm text-slate-500">
                    {r.developer_name} · {r.area_name}
                  </p>
                </div>
                <Badge variant="gold">Match {r.match_score}%</Badge>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-5">
                <div>Investment: <strong>{r.investment_score}</strong></div>
                <div>Rental: <strong>{r.rental_score}</strong></div>
                <div>Resale: <strong>{r.resale_score}</strong></div>
                <div>Risk: <strong>{r.risk_score}</strong></div>
                <div>From: <strong>{formatCurrency(r.starting_price)}</strong></div>
              </div>
              <p className="mt-3 text-sm text-slate-700">
                <strong>Why:</strong> {r.reason_for_recommendation}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                <strong>Objections:</strong> {r.possible_objections}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
