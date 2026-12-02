// Unit tests for the rule-based matching engine and the import validator.
// Run: npm test  (Node >= 22.6 built-in test runner with type stripping; no extra dependencies)
import { test } from "node:test";
import assert from "node:assert/strict";
import { matchCompounds } from "../src/lib/matching/engine.ts";
import { validateImportRows } from "../src/lib/import-export/validator.ts";

const base = {
  developer_id: "d1", region_id: "r1", area_id: "a1", project_status: "under_construction",
  investment_score: 50, rental_score: 50, resale_score: 50, family_living_score: 50,
  luxury_score: 50, vacation_score: 50, risk_score: 50,
};
const compound = (id: string, extra: Record<string, unknown> = {}) =>
  ({ ...base, compound_id: id, compound_name: id, starting_price: 5_000_000, ...extra }) as any;

const input = { budget_min: 4_000_000, budget_max: 6_000_000, purpose: "investment", risk_appetite: "medium" } as any;

test("in-budget compound outranks an over-budget twin", () => {
  const out = matchCompounds([compound("over", { starting_price: 12_000_000 }), compound("fits")], input);
  assert.equal(out[0].compound_id, "fits");
  assert.ok(out[0].match_score > out[1].match_score);
  assert.match(out[0].reason_for_recommendation, /budget/);
});

test("purpose weights matter: high family score wins for a family buyer", () => {
  const fam = compound("fam", { family_living_score: 95 });
  const inv = compound("inv", { investment_score: 95 });
  assert.equal(matchCompounds([inv, fam], { ...input, purpose: "family" })[0].compound_id, "fam");
  assert.equal(matchCompounds([fam, inv], input)[0].compound_id, "inv");
});

test("preferred area adds a bonus and a reason", () => {
  const out = matchCompounds([compound("x", { area_id: "a2" }), compound("y")], { ...input, preferred_area_id: "a1" });
  assert.equal(out[0].compound_id, "y");
  assert.match(out[0].reason_for_recommendation, /preferred area/);
});

test("returns at most 10 results, scores bounded 0-100, missing scores tolerated", () => {
  const many = Array.from({ length: 25 }, (_, i) => compound(`c${i}`, { investment_score: null, starting_price: null }));
  const out = matchCompounds(many, input);
  assert.equal(out.length, 10);
  for (const r of out) assert.ok(r.match_score >= 0 && r.match_score <= 100);
});

test("validator: empty file is invalid", () => {
  const r = validateImportRows([], ["compound_name"]);
  assert.equal(r.valid, false);
  assert.equal(r.rowCount, 0);
});

test("validator: missing required column is an error", () => {
  const r = validateImportRows([{ name: "A", source_url: "https://x" }], ["compound_name"]);
  assert.equal(r.valid, false);
  assert.deepEqual(r.missingFields, ["compound_name"]);
});

test("validator: duplicates, blank fields and missing sources are flagged", () => {
  const rows = [
    { compound_name: "Alpha", source_url: "https://a" },
    { compound_name: "alpha ", source_url: "" },
    { compound_name: "", source_url: "https://c" },
  ];
  const r = validateImportRows(rows, ["compound_name"], "compound_name");
  assert.equal(r.valid, true); // warnings and duplicates are reported but do not block the import
  assert.equal(r.duplicates.length, 1);
  assert.ok(r.warnings.some((w) => w.includes("Row 3") && w.includes("source_url")));
  assert.ok(r.warnings.some((w) => w.includes("Row 4: missing compound_name")));
});

test("validator: header matching ignores case and spaces", () => {
  const r = validateImportRows([{ "Compound Name": "A", source_url: "https://a" }], ["compound_name"]);
  assert.equal(r.valid, true);
});
