import { SiteNav } from "@/components/marketing/site-nav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const sections = [
  ["1. Add notes", "Paste release scope, deployment steps, risks, owners, timelines, or sandbox refresh details."],
  ["2. Select a template", "Choose release notes, deployment checklist, user story, stakeholder update, or sandbox refresh plan."],
  ["3. Generate and refine", "AdminPilot sends a structured prompt to OpenAI and stores the formatted output in Supabase."],
  ["4. Export", "Pro and Team users can download PDF or DOCX files for audit packets and stakeholder distribution."]
];

export default function DocumentationPage() {
  return (
    <main>
      <SiteNav />
      <section className="mx-auto max-w-4xl px-4 py-16">
        <h1 className="text-4xl font-semibold tracking-normal">Documentation</h1>
        <p className="mt-4 text-muted-foreground">AdminPilot AI is organized around repeatable Salesforce administration deliverables.</p>
        <div className="mt-8 grid gap-4">
          {sections.map(([title, body]) => (
            <Card key={title}><CardHeader><CardTitle>{title}</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground">{body}</CardContent></Card>
          ))}
        </div>
      </section>
    </main>
  );
}
