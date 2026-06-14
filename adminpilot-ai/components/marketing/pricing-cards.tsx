"use client";

import { toast } from "sonner";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  { name: "Free", price: "$0", summary: "5 generations monthly", features: ["Core AI generators", "Generation history", "Copy output"], cta: "Start free" },
  { name: "Pro", price: "$29", summary: "Unlimited generations", features: ["PDF export", "DOCX export", "Priority AI workflows"], cta: "Upgrade to Pro" },
  { name: "Team", price: "$99", summary: "Shared workspace support", features: ["Team workspace schema", "Centralized history", "Admin-ready billing"], cta: "Upgrade to Team" }
];

export function PricingCards() {
  async function checkout(plan: string) {
    if (plan === "Free") {
      window.location.href = "/login";
      return;
    }
    const response = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: plan.toLowerCase() })
    });
    const data = await response.json();
    if (!response.ok) {
      toast.error(data.error || "Unable to start checkout");
      return;
    }
    window.location.href = data.url;
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {plans.map((plan) => (
        <Card key={plan.name} className={plan.name === "Pro" ? "border-primary shadow-soft" : ""}>
          <CardHeader>
            <CardTitle>{plan.name}</CardTitle>
            <div className="text-3xl font-semibold">{plan.price}<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
            <p className="text-sm text-muted-foreground">{plan.summary}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full" variant={plan.name === "Free" ? "outline" : "default"} onClick={() => checkout(plan.name)}>{plan.cta}</Button>
            <div className="space-y-2">
              {plan.features.map((feature) => <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="h-4 w-4 text-emerald-500" /> {feature}</div>)}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
