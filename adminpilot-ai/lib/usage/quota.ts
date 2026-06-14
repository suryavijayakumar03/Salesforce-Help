import type { Plan, UsageSummary } from "@/types/app";

export const PLAN_QUOTAS: Record<Plan, number | null> = {
  free: 5,
  pro: null,
  team: null
};

export function getCurrentPeriod() {
  const now = new Date();
  const periodStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const periodEnd = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
  return { periodStart: periodStart.toISOString(), periodEnd: periodEnd.toISOString() };
}

export function canGenerate(summary: UsageSummary) {
  return summary.quota === null || summary.used < summary.quota;
}
