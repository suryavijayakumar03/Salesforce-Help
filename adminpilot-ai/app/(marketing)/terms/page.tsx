import { SiteNav } from "@/components/marketing/site-nav";

export default function TermsPage() {
  return (
    <main><SiteNav /><article className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-semibold tracking-normal">Terms of Service</h1>
      <p className="mt-6 text-muted-foreground">AdminPilot AI provides generated administrative drafts for review. Users remain responsible for validating release plans, deployment steps, business communications, and compliance requirements before use.</p>
      <p className="mt-4 text-muted-foreground">Subscription access, export features, and team workspaces are governed by the plan selected through Stripe checkout.</p>
    </article></main>
  );
}
