"use client";

import { useState, useCallback } from "react";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { IMPORT_CONFIGS, validateImportRows, type ImportValidationResult } from "@/lib/import-export/validator";

const TEMPLATES = Object.keys(IMPORT_CONFIGS);

export function ImportExportPanel() {
  const [fileType, setFileType] = useState("compounds_master");
  const [validation, setValidation] = useState<ImportValidationResult | null>(null);
  const [rows, setRows] = useState<Record<string, string>[]>([]);

  const handleFile = useCallback(
    (file: File) => {
      const ext = file.name.split(".").pop()?.toLowerCase();
      const configKey = fileType.replace(".csv", "");
      const config = IMPORT_CONFIGS[configKey];
      if (!config) return;

      const finish = (data: Record<string, string>[]) => {
        setRows(data);
        setValidation(
          validateImportRows(data, config.requiredFields, config.uniqueKey)
        );
      };

      if (ext === "csv") {
        Papa.parse(file, {
          header: true,
          skipEmptyLines: true,
          complete: (r) => finish(r.data as Record<string, string>[]),
        });
      } else if (ext === "xlsx" || ext === "xls") {
        const reader = new FileReader();
        reader.onload = (e) => {
          const wb = XLSX.read(e.target?.result, { type: "binary" });
          const sheet = wb.Sheets[wb.SheetNames[0]];
          finish(XLSX.utils.sheet_to_json<Record<string, string>>(sheet));
        };
        reader.readAsBinaryString(file);
      }
    },
    [fileType]
  );

  function exportCsv() {
    if (rows.length === 0) return;
    const csv = Papa.unparse(rows);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileType}_export.csv`;
    a.click();
  }

  function exportExcel() {
    if (rows.length === 0) return;
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    XLSX.writeFile(wb, `${fileType}_export.xlsx`);
  }

  return (
    <div className="space-y-6">
      <Card title="Import CSV / Excel">
        <div className="flex flex-wrap gap-4">
          <select
            value={fileType}
            onChange={(e) => setFileType(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
          >
            {TEMPLATES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <input
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="text-sm"
          />
          <a
            href={`/templates/${fileType}.csv`}
            className="rounded-lg border border-[#c9a227] px-4 py-2 text-sm text-[#8a7019] hover:bg-[#c9a227]/10"
          >
            Download template
          </a>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Table: {IMPORT_CONFIGS[fileType]?.table}. Validates required fields, duplicates, and missing source_url.
        </p>
      </Card>

      {validation && (
        <Card title="Validation Results">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant={validation.valid ? "success" : "danger"}>
              {validation.valid ? "Valid" : "Invalid"}
            </Badge>
            <Badge>{validation.rowCount} rows</Badge>
            {validation.duplicates.length > 0 && (
              <Badge variant="warning">{validation.duplicates.length} duplicates</Badge>
            )}
            {validation.warnings.length > 0 && (
              <Badge variant="warning">{validation.warnings.length} warnings</Badge>
            )}
          </div>
          {validation.errors.length > 0 && (
            <ul className="text-sm text-red-600 list-disc pl-5">
              {validation.errors.map((e, i) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          )}
          {validation.warnings.slice(0, 10).map((w, i) => (
            <p key={i} className="text-xs text-amber-700">
              {w}
            </p>
          ))}
          {validation.valid && (
            <p className="mt-3 text-sm text-slate-600">
              Ready for Supabase import via Admin Panel or service role API.
            </p>
          )}
        </Card>
      )}

      <Card title="Export">
        <p className="text-sm text-slate-600 mb-3">
          Export loaded preview data (after import preview) to CSV or Excel.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={exportCsv}
            disabled={rows.length === 0}
            className="rounded-lg bg-[#0f1f38] px-4 py-2 text-sm text-white disabled:opacity-50"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={exportExcel}
            disabled={rows.length === 0}
            className="rounded-lg bg-[#c9a227] px-4 py-2 text-sm text-[#0f1f38] disabled:opacity-50"
          >
            Export Excel
          </button>
        </div>
      </Card>
    </div>
  );
}
