import { isDataStale, hasMissingSource } from "@/lib/utils";
import { Badge } from "./Badge";

export function DataQualityBadge({
  sourceUrl,
  lastVerified,
}: {
  sourceUrl?: string | null;
  lastVerified?: string | null;
}) {
  const warnings: string[] = [];
  if (hasMissingSource(sourceUrl)) warnings.push("No source");
  if (isDataStale(lastVerified)) warnings.push("Outdated (>90d)");

  if (warnings.length === 0) {
    return <Badge variant="success">Verified</Badge>;
  }
  return (
    <div className="flex flex-wrap gap-1">
      {warnings.map((w) => (
        <Badge key={w} variant="warning">
          {w}
        </Badge>
      ))}
    </div>
  );
}
