import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { differenceInDays, parseISO, isValid } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number | null | undefined, currency = "EGP") {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number | null | undefined, decimals = 0) {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat("en-EG", { maximumFractionDigits: decimals }).format(value);
}

export function formatPercent(value: number | null | undefined, decimals = 1) {
  if (value == null || Number.isNaN(value)) return "—";
  const pct = value <= 1 ? value * 100 : value;
  return `${pct.toFixed(decimals)}%`;
}

export function isDataStale(lastVerified: string | null | undefined, days = 90): boolean {
  if (!lastVerified) return true;
  const d = parseISO(lastVerified);
  if (!isValid(d)) return true;
  return differenceInDays(new Date(), d) > days;
}

export function hasMissingSource(sourceUrl: string | null | undefined): boolean {
  return !sourceUrl || sourceUrl.trim() === "";
}
