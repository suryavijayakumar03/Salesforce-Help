import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { getCurrentPeriod, PLAN_QUOTAS } from "@/lib/usage/quota";
import type { GenerationRecord, GenerationType, Plan, UsageSummary } from "@/types/app";

const sampleGenerations: GenerationRecord[] = [
  {
    id: "sample-1",
    user_id: "demo",
    workspace_id: null,
    generation_type: "release_notes",
    input: "Spring release with Flow updates and permission set cleanup.",
    output: "## Executive Summary\nFlow automation and access model updates are ready for validation.",
    tokens_used: 642,
    created_at: new Date().toISOString()
  },
  {
    id: "sample-2",
    user_id: "demo",
    workspace_id: null,
    generation_type: "deployment_checklist",
    input: "Deploy case routing, validation rules, and account page layout changes.",
    output: "## Pre-deployment\n- Confirm profiles\n- Freeze configuration changes\n- Export metadata backup",
    tokens_used: 812,
    created_at: new Date(Date.now() - 86_400_000).toISOString()
  }
];

export async function getUserPlan(userId: string): Promise<Plan> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return "free";

  const { data } = await supabase.from("profiles").select("plan").eq("user_id", userId).maybeSingle();
  return (data?.plan as Plan | undefined) || "free";
}

export async function getUsageSummary(userId: string): Promise<UsageSummary> {
  const supabase = getSupabaseAdmin();
  const plan = await getUserPlan(userId);
  const { periodStart, periodEnd } = getCurrentPeriod();

  if (!supabase) {
    return { plan, used: 2, quota: PLAN_QUOTAS[plan], periodStart, periodEnd };
  }

  const { count } = await supabase
    .from("generations")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .gte("created_at", periodStart)
    .lt("created_at", periodEnd);

  return { plan, used: count || 0, quota: PLAN_QUOTAS[plan], periodStart, periodEnd };
}

export async function listGenerations(userId: string): Promise<GenerationRecord[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return sampleGenerations;

  const { data, error } = await supabase
    .from("generations")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) throw new Error(error.message);
  return (data || []) as GenerationRecord[];
}

export async function createGeneration(input: {
  userId: string;
  type: GenerationType;
  notes: string;
  output: string;
  tokensUsed: number;
}) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return {
      id: crypto.randomUUID(),
      user_id: input.userId,
      workspace_id: null,
      generation_type: input.type,
      input: input.notes,
      output: input.output,
      tokens_used: input.tokensUsed,
      created_at: new Date().toISOString()
    } satisfies GenerationRecord;
  }

  const { data, error } = await supabase
    .from("generations")
    .insert({
      user_id: input.userId,
      generation_type: input.type,
      input: input.notes,
      output: input.output,
      tokens_used: input.tokensUsed
    })
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data as GenerationRecord;
}
