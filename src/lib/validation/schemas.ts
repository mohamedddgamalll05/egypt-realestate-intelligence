import { z } from "zod";

export const clientMatchSchema = z.object({
  budget_min: z.number().positive("Budget minimum must be positive"),
  budget_max: z.number().positive("Budget maximum must be positive"),
  preferred_area_id: z.string().uuid().optional().or(z.literal("")),
  preferred_region_id: z.string().uuid().optional().or(z.literal("")),
  purpose: z.enum(["investment", "family", "luxury", "vacation", "resale"]),
  unit_type_preference: z.string().optional(),
  delivery_preference: z.enum(["ready", "under_construction", "any"]),
  risk_appetite: z.enum(["low", "medium", "high"]),
  developer_preference_id: z.string().uuid().optional().or(z.literal("")),
  cash_or_installment: z.enum(["cash", "installment", "either"]),
  rental_goal: z.boolean(),
}).refine((d) => d.budget_max >= d.budget_min, {
  message: "Maximum budget must be >= minimum budget",
  path: ["budget_max"],
});

export const pricingRecordSchema = z.object({
  compound_id: z.string().uuid(),
  unit_type_id: z.string().uuid().optional().nullable(),
  record_date: z.string().min(1),
  starting_price: z.coerce.number().optional().nullable(),
  average_price: z.coerce.number().optional().nullable(),
  price_per_sqm: z.coerce.number().optional().nullable(),
  source_url: z.string().url().optional().or(z.literal("")),
  confidence_score: z.coerce.number().min(0).max(100).optional(),
});

export const marketNewsSchema = z.object({
  date: z.string().min(1),
  headline: z.string().min(3),
  summary: z.string().optional(),
  news_type: z.string().optional(),
  impact_level: z.enum(["low", "medium", "high", "critical"]).optional(),
  source_url: z.string().url().optional().or(z.literal("")),
});

export const leadSchema = z.object({
  client_id: z.string().uuid().optional().nullable(),
  lead_status: z.enum(["new", "contacted", "qualified", "viewing", "negotiating", "won", "lost", "nurturing"]),
  source: z.string().optional(),
  follow_up_date: z.string().optional().nullable(),
  notes: z.string().optional(),
});

export type ClientMatchForm = z.infer<typeof clientMatchSchema>;
