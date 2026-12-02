export interface ImportValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  duplicates: string[];
  missingFields: string[];
  rowCount: number;
}

export function validateImportRows(
  rows: Record<string, string>[],
  requiredFields: string[],
  uniqueKey?: string
): ImportValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const duplicates: string[] = [];
  const missingFields: string[] = [];
  const seen = new Map<string, number>();

  if (rows.length === 0) {
    return {
      valid: false,
      errors: ["File contains no data rows"],
      warnings,
      duplicates,
      missingFields,
      rowCount: 0,
    };
  }

  const headers = Object.keys(rows[0]);
  for (const field of requiredFields) {
    if (!headers.some((h) => h.toLowerCase().replace(/\s/g, "_") === field.toLowerCase())) {
      missingFields.push(field);
    }
  }

  if (missingFields.length > 0) {
    errors.push(`Missing required columns: ${missingFields.join(", ")}`);
  }

  rows.forEach((row, idx) => {
    const line = idx + 2;
    for (const field of requiredFields) {
      const key = headers.find((h) => h.toLowerCase().replace(/\s/g, "_") === field.toLowerCase());
      const val = key ? row[key]?.trim() : "";
      if (!val) warnings.push(`Row ${line}: missing ${field}`);
    }

    if (!row.source_url?.trim()) {
      warnings.push(`Row ${line}: no source_url — data quality warning`);
    }

    if (uniqueKey) {
      const uk = headers.find((h) => h.toLowerCase().replace(/\s/g, "_") === uniqueKey.toLowerCase());
      const keyVal = uk ? row[uk]?.trim().toLowerCase() : "";
      if (keyVal) {
        if (seen.has(keyVal)) {
          duplicates.push(`Row ${line}: duplicate ${uniqueKey} "${keyVal}" (first at row ${seen.get(keyVal)})`);
        } else {
          seen.set(keyVal, line);
        }
      }
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    duplicates,
    missingFields,
    rowCount: rows.length,
  };
}

export const IMPORT_CONFIGS: Record<
  string,
  { requiredFields: string[]; uniqueKey?: string; table: string }
> = {
  developers_master: {
    table: "developers",
    requiredFields: ["developer_name"],
    uniqueKey: "developer_name",
  },
  areas_master: {
    table: "areas",
    requiredFields: ["area_name", "region_id"],
    uniqueKey: "area_name",
  },
  compounds_master: {
    table: "compounds",
    requiredFields: ["compound_name", "developer_id", "area_id", "region_id"],
    uniqueKey: "compound_name",
  },
  units_master: {
    table: "unit_types",
    requiredFields: ["compound_id", "unit_type"],
    uniqueKey: "unit_type",
  },
  pricing_master: {
    table: "pricing_history",
    requiredFields: ["compound_id", "record_date"],
  },
  amenities_master: {
    table: "amenities",
    requiredFields: ["amenity_name", "amenity_category"],
    uniqueKey: "amenity_name",
  },
  swot_master: {
    table: "swot_analysis",
    requiredFields: ["compound_id"],
    uniqueKey: "compound_id",
  },
  sales_master: {
    table: "sales_intelligence",
    requiredFields: ["compound_id"],
    uniqueKey: "compound_id",
  },
  competitors_master: {
    table: "competitors",
    requiredFields: ["compound_id", "competitor_compound_id"],
  },
  market_news: {
    table: "market_news",
    requiredFields: ["date", "headline"],
  },
};
