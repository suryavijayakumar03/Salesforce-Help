export type GenerationType = "release_notes" | "deployment_checklist" | "user_story" | "stakeholder_summary" | "sandbox_refresh_plan";

export type Plan = "free" | "pro" | "team";

export type GenerationRecord = {
  id: string;
  user_id: string;
  workspace_id: string | null;
  generation_type: GenerationType;
  input: string;
  output: string;
  tokens_used: number;
  created_at: string;
};

export type UsageSummary = {
  plan: Plan;
  used: number;
  quota: number | null;
  periodStart: string;
  periodEnd: string;
};

export type Lead = {
  id: string;
  firstName?: string | null;
  lastName: string;
  company: string;
  email?: string | null;
  phone?: string | null;
  leadSource?: string | null;
  status?: string | null;
  industry?: string | null;
  address?: string | null;
  convertedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
};
