import { SiteNav } from "@/components/marketing/site-nav";

export default function PrivacyPage() {
  return (
    <main><SiteNav /><article className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-semibold tracking-normal">Privacy Policy</h1>
      <p className="mt-6 text-muted-foreground">AdminPilot AI stores account profile data, generation inputs, outputs, usage metadata, and billing identifiers required to operate the service. Authentication is handled by Clerk, data storage by Supabase, AI processing by OpenAI, and billing by Stripe.</p>
      <p className="mt-4 text-muted-foreground">Do not submit regulated production data unless your organization has reviewed and approved the configured vendor agreements, retention policies, and security controls.</p>
    </article></main>
  );
}
