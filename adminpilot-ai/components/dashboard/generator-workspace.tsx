"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Copy, Download, FileText, Loader2, Sparkles } from "lucide-react";
import { GENERATION_LABELS } from "@/lib/ai/prompts";
import type { GenerationRecord, GenerationType, UsageSummary } from "@/types/app";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

const templates = Object.entries(GENERATION_LABELS) as Array<[GenerationType, string]>;

export function GeneratorWorkspace({ initialGenerations, usage }: { initialGenerations: GenerationRecord[]; usage: UsageSummary }) {
  const [type, setType] = useState<GenerationType>("release_notes");
  const [notes, setNotes] = useState("Release: Q3 Sales Cloud optimization. Changes: Opportunity stage validation, renewal approval Flow, permission set cleanup, two reports for leadership. Deploy Friday 8 PM. UAT by Sales Ops and RevOps. Rollback by metadata package.");
  const [generations, setGenerations] = useState(initialGenerations);
  const [active, setActive] = useState<GenerationRecord | null>(initialGenerations[0] || null);
  const [loading, setLoading] = useState(false);

  const usageLabel = useMemo(() => usage.quota === null ? `${usage.used} generated` : `${usage.used}/${usage.quota} monthly generations`, [usage]);

  async function generate() {
    setLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, notes })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Generation failed");
      setGenerations((current) => [data.generation, ...current]);
      setActive(data.generation);
      toast.success("Generation created");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function copyOutput() {
    if (!active) return;
    await navigator.clipboard.writeText(active.output);
    toast.success("Copied to clipboard");
  }

  async function exportFile(format: "pdf" | "docx") {
    if (!active) return;
    const response = await fetch(`/api/export/${format}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: GENERATION_LABELS[active.generation_type], content: active.output })
    });
    if (!response.ok) {
      toast.error("Export failed");
      return;
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `adminpilot-${active.generation_type}.${format}`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Card><CardHeader><CardDescription>Current plan</CardDescription><CardTitle className="capitalize">{usage.plan}</CardTitle></CardHeader></Card>
          <Card><CardHeader><CardDescription>Usage</CardDescription><CardTitle>{usageLabel}</CardTitle></CardHeader></Card>
          <Card><CardHeader><CardDescription>Exports</CardDescription><CardTitle>{usage.plan === "free" ? "Pro feature" : "Enabled"}</CardTitle></CardHeader></Card>
        </div>

        <Card id="templates">
          <CardHeader>
            <CardTitle>AI generator</CardTitle>
            <CardDescription>Paste operational notes, pick an artifact, and generate a polished Salesforce administration output.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {templates.map(([value, label]) => (
                <button key={value} onClick={() => setType(value)} className={`rounded-md border px-3 py-3 text-left text-sm transition-colors ${type === value ? "border-primary bg-primary/10 text-foreground" : "hover:bg-muted"}`}>
                  {label}
                </button>
              ))}
            </div>
            <Textarea value={notes} onChange={(event) => setNotes(event.target.value)} className="min-h-44" placeholder="Paste deployment notes, release scope, risks, owners, dates, or stakeholder context..." />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge>{notes.length} characters</Badge>
              <Button onClick={generate} disabled={loading || notes.trim().length < 20}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Generate
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between gap-3">
            <div>
              <CardTitle>{active ? GENERATION_LABELS[active.generation_type] : "Generated output"}</CardTitle>
              <CardDescription>{active ? new Date(active.created_at).toLocaleString() : "Your output will appear here."}</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={copyOutput} disabled={!active} title="Copy"><Copy className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon" onClick={() => exportFile("pdf")} disabled={!active || usage.plan === "free"} title="Export PDF"><Download className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon" onClick={() => exportFile("docx")} disabled={!active || usage.plan === "free"} title="Export DOCX"><FileText className="h-4 w-4" /></Button>
            </div>
          </CardHeader>
          <CardContent>
            <pre className="min-h-72 whitespace-pre-wrap rounded-md border bg-muted/40 p-4 text-sm leading-6 text-foreground">{active?.output || "No generation selected."}</pre>
          </CardContent>
        </Card>
      </div>

      <Card id="history" className="h-fit">
        <CardHeader>
          <CardTitle>Recent generations</CardTitle>
          <CardDescription>Stored in Supabase when configured.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {generations.map((generation) => (
            <button key={generation.id} onClick={() => setActive(generation)} className="w-full rounded-md border p-3 text-left transition-colors hover:bg-muted">
              <div className="text-sm font-medium">{GENERATION_LABELS[generation.generation_type]}</div>
              <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">{generation.input}</div>
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
