import type { GenerationType } from "@/types/app";

export const GENERATION_LABELS: Record<GenerationType, string> = {
  release_notes: "Release Notes",
  deployment_checklist: "Deployment Checklist",
  user_story: "User Story",
  stakeholder_summary: "Stakeholder Summary",
  sandbox_refresh_plan: "Sandbox Refresh Plan"
};

export const PROMPT_TEMPLATES: Record<GenerationType, string> = {
  release_notes: `Create enterprise Salesforce release notes from the operational notes.

Return markdown with:
- Executive summary
- Scope by feature/workstream
- User-facing changes
- Admin/configuration changes
- Data/security considerations
- Risks and rollback notes
- Validation checklist

Use precise, release-manager language. Flag assumptions explicitly.`,
  deployment_checklist: `Create a Salesforce deployment checklist from the operational notes.

Return markdown grouped by:
- Pre-deployment readiness
- Metadata and dependency checks
- Data migration steps
- Deployment execution
- Smoke tests and UAT
- Rollback plan
- Owner/date/status table

Make every checklist item actionable and enterprise-audit friendly.`,
  user_story: `Convert the operational notes into Salesforce user stories.

Return markdown with:
- Epic summary
- User stories in "As a / I want / so that" format
- Acceptance criteria in Given/When/Then format
- Dependencies
- Out-of-scope notes
- QA test ideas

Keep stories implementation-ready for admins and developers.`,
  stakeholder_summary: `Create a concise stakeholder update from the Salesforce operational notes.

Return markdown with:
- Status headline
- Business impact
- Completed work
- Upcoming milestones
- Risks, decisions, and asks
- Plain-language timeline

Use executive tone without technical clutter.`,
  sandbox_refresh_plan: `Create a Salesforce sandbox refresh plan from the operational notes.

Return markdown with:
- Refresh objective
- Sandbox inventory and priority
- Pre-refresh backup checklist
- Refresh sequence
- Post-refresh validation
- Integration and user access tasks
- Communications plan
- Risk controls

Account for enterprise release calendars and data privacy.`
};

export function buildPrompt(type: GenerationType, notes: string) {
  return [
    "You are AdminPilot AI, an expert Salesforce administration copilot for enterprise teams.",
    "Produce polished, structured, factual output. Do not invent systems, dates, or owners; use placeholders when missing.",
    PROMPT_TEMPLATES[type],
    "Operational notes:",
    notes
  ].join("\n\n");
}
