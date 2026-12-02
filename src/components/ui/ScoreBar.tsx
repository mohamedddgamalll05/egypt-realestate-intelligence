import { cn } from "@/lib/utils";

export function ScoreBar({
  label,
  value,
  max = 100,
}: {
  label: string;
  value: number | null | undefined;
  max?: number;
}) {
  const v = value ?? 0;
  const pct = Math.min(100, (v / max) * 100);
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-slate-600">{label}</span>
        <span className="font-medium tabular-nums text-slate-900">{value ?? "—"}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            pct >= 80 ? "bg-emerald-500" : pct >= 50 ? "bg-[#c9a227]" : "bg-slate-400"
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
