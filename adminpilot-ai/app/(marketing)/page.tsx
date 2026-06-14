import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Layers, Lock, Sparkles } from "lucide-react";
import { SiteNav } from "@/components/marketing/site-nav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  ["Release Notes", "Turn admin notes into structured, audit-ready release communications."],
  ["Deployment Checklists", "Generate cutover steps, validation tasks, rollback plans, and owners."],
  ["User Stories", "Create agile-ready Salesforce stories with acceptance criteria."],
  ["Stakeholder Updates", "Summarize risk, progress, and decisions for business leaders."],
  ["Sandbox Planning", "Coordinate refreshes, backups, access, integrations, and communications."],
  ["History and Exports", "Store generations and export polished PDF or DOCX deliverables."]
];

export default function LandingPage() {
  return (
    <main>
      <SiteNav />
      <section className="enterprise-grid border-b">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl content-center gap-10 px-4 py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border bg-background px-3 py-1 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-primary" /> Salesforce operations, ready for leadership.
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-normal md:text-7xl">AdminPilot AI</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              The AI-powered administration assistant for enterprise Salesforce teams that need clean release notes, checklists, user stories, updates, and sandbox plans in minutes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="default"><Link href="/login">Start free <ArrowRight className="h-4 w-4" /></Link></Button>
              <Button asChild variant="outline"><Link href="#demo">View workflow</Link></Button>
            </div>
          </div>
          <div id="demo" className="flex items-center">
            <div className="w-full rounded-lg border bg-card shadow-soft">
              <div className="border-b p-4 text-sm font-medium">Operational notes to executive-ready output</div>
              <div className="grid gap-4 p-4">
                <div className="rounded-md border bg-muted/60 p-4 text-sm text-muted-foreground">Flow changes for renewal approvals, profile cleanup, production deploy Friday 8 PM, rollback by package version, UAT with Sales Ops.</div>
                <div className="rounded-md border p-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-medium"><FileText className="h-4 w-4 text-primary" /> Deployment Checklist</div>
                  {["Pre-deployment metadata backup", "Freeze admin configuration changes", "Validate Sales Ops UAT scripts", "Confirm rollback package and owner"].map((item) => (
                    <div key={item} className="flex items-center gap-2 py-1 text-sm text-muted-foreground"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> {item}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-normal">Built for enterprise admin rhythm</h2>
          <p className="mt-3 text-muted-foreground">Every workflow is tuned for Salesforce change management, stakeholder communication, and controlled production releases.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, body]) => (
            <Card key={title}>
              <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
              <CardContent className="text-sm leading-6 text-muted-foreground">{body}</CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section className="border-y bg-muted/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-3">
          {["SOC-ready architecture", "Quota-aware AI usage", "Secure billing hooks"].map((item, index) => (
            <div key={item} className="flex gap-3"><div className="mt-1">{index === 0 ? <Lock className="h-5 w-5 text-primary" /> : <Layers className="h-5 w-5 text-primary" />}</div><p className="text-sm text-muted-foreground"><span className="font-medium text-foreground">{item}.</span> Designed with Clerk auth, Supabase storage, Stripe subscriptions, and API route boundaries.</p></div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-4 lg:grid-cols-3">
          {["Free", "Pro", "Team"].map((plan) => (
            <Card key={plan} className={plan === "Pro" ? "border-primary shadow-soft" : ""}>
              <CardHeader><CardTitle>{plan}</CardTitle></CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground">
                <p>{plan === "Free" ? "5 generations monthly." : plan === "Pro" ? "Unlimited generations and export features." : "Shared workspace support for teams."}</p>
                <Button asChild className="w-full" variant={plan === "Free" ? "outline" : "default"}><Link href="/pricing">Choose {plan}</Link></Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section className="border-y bg-muted/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-normal">Trusted by teams that live in change windows</h2>
            <p className="mt-4 text-muted-foreground">“AdminPilot turns messy admin notes into artifacts our release council can actually approve.”</p>
            <p className="mt-2 text-sm text-muted-foreground">Director of Business Systems, B2B SaaS</p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold tracking-normal">FAQ</h2>
            <div className="mt-4 space-y-4 text-sm text-muted-foreground">
              <p><span className="font-medium text-foreground">Can we export documents?</span> Yes, Pro and Team plans include PDF and DOCX export routes.</p>
              <p><span className="font-medium text-foreground">Where is data stored?</span> Generation history and usage records are stored in Supabase PostgreSQL.</p>
              <p><span className="font-medium text-foreground">Does it support teams?</span> The Team plan includes workspace-ready schema for shared generation history.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="border-t">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-2">
          <div><h2 className="text-3xl font-semibold tracking-normal">Ready to run a cleaner Salesforce operation?</h2><p className="mt-3 text-muted-foreground">Start with five free generations and upgrade when export-heavy workflows become part of your release cadence.</p></div>
          <div className="flex items-center md:justify-end"><Button asChild><Link href="/login">Launch AdminPilot AI</Link></Button></div>
        </div>
      </section>
    </main>
  );
}
