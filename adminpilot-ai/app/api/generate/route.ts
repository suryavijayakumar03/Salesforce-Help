import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { z } from "zod";
import { generateEnterpriseOutput } from "@/lib/ai/openai";
import { createGeneration, getUsageSummary } from "@/lib/data";
import { canGenerate } from "@/lib/usage/quota";
import { rateLimit } from "@/lib/usage/rate-limit";

const schema = z.object({
  type: z.enum(["release_notes", "deployment_checklist", "user_story", "stakeholder_summary", "sandbox_refresh_plan"]),
  notes: z.string().min(20).max(12000)
});

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const limited = rateLimit(userId);
  if (!limited.allowed) return NextResponse.json({ error: "Rate limit exceeded. Try again in a minute." }, { status: 429 });

  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid request" }, { status: 400 });

  const usage = await getUsageSummary(userId);
  if (!canGenerate(usage)) {
    return NextResponse.json({ error: "Monthly generation quota reached. Upgrade to Pro or Team to continue." }, { status: 402 });
  }

  const result = await generateEnterpriseOutput(parsed.data.type, parsed.data.notes);
  const generation = await createGeneration({
    userId,
    type: parsed.data.type,
    notes: parsed.data.notes,
    output: result.output,
    tokensUsed: result.tokensUsed
  });

  return NextResponse.json({ generation });
}
