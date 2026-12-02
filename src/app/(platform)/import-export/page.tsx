import { ImportExportPanel } from "@/components/import-export/ImportExportPanel";

export default function ImportExportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Import / Export Center</h1>
        <p className="text-sm text-slate-400">
          CSV templates, validation, duplicate detection, CSV & Excel export
        </p>
      </div>
      <ImportExportPanel />
    </div>
  );
}
