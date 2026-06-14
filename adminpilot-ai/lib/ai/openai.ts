import OpenAI from "openai";
import { buildPrompt } from "@/lib/ai/prompts";
import type { GenerationType } from "@/types/app";

const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function generateEnterpriseOutput(type: GenerationType, notes: string) {
  if (!client) {
    return {
      output: `# ${type.replaceAll("_", " ")}

## Executive Summary
AdminPilot AI is running without \`OPENAI_API_KEY\`, so this development preview shows the expected output shape.

## Draft Output
- Source notes captured: ${notes.slice(0, 180)}${notes.length > 180 ? "..." : ""}
- Add your OpenAI key to enable production generation.

## Next Actions
- Validate scope
- Confirm owners
- Export or copy once finalized`,
      tokensUsed: Math.ceil(notes.length / 4)
    };
  }

  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    temperature: 0.25,
    messages: [
      { role: "system", content: "You write clear, enterprise-grade Salesforce administration artifacts in markdown." },
      { role: "user", content: buildPrompt(type, notes) }
    ]
  });

  return {
    output: completion.choices[0]?.message.content || "No output generated.",
    tokensUsed: completion.usage?.total_tokens || Math.ceil(notes.length / 4)
  };
}
