import { Mail } from "lucide-react";
import { SiteNav } from "@/components/marketing/site-nav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <main>
      <SiteNav />
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-semibold tracking-normal">Contact</h1>
        <Card className="mt-8">
          <CardHeader><CardTitle>Enterprise inquiries</CardTitle></CardHeader>
          <CardContent className="flex items-center gap-3 text-sm text-muted-foreground"><Mail className="h-4 w-4 text-primary" /> hello@adminpilot.ai</CardContent>
        </Card>
      </section>
    </main>
  );
}
