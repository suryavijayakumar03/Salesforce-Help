import { SiteNav } from "@/components/marketing/site-nav";
import { PricingCards } from "@/components/marketing/pricing-cards";

export default function PricingPage() {
  return (
    <main>
      <SiteNav />
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-10 max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-normal">Pricing that scales with your Salesforce operation</h1>
          <p className="mt-4 text-muted-foreground">Start free, upgrade for unlimited generations and export workflows, then add shared workspace support for teams.</p>
        </div>
        <PricingCards />
      </section>
    </main>
  );
}
