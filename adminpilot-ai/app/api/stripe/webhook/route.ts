import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe/client";

export async function POST(request: Request) {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !webhookSecret) return NextResponse.json({ error: "Stripe webhook is not configured" }, { status: 503 });

  const body = await request.text();
  const signature = (await headers()).get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing signature" }, { status: 400 });

  const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  const supabase = getSupabaseAdmin();

  if (supabase && event.type === "checkout.session.completed") {
    const session = event.data.object;
    const userId = session.metadata?.userId || session.client_reference_id;
    const plan = session.metadata?.plan || "pro";
    if (userId) {
      await supabase.from("profiles").upsert({
        user_id: userId,
        plan,
        stripe_customer_id: String(session.customer || ""),
        stripe_subscription_id: String(session.subscription || "")
      });
    }
  }

  if (supabase && event.type === "customer.subscription.deleted") {
    const subscription = event.data.object;
    await supabase.from("profiles").update({ plan: "free" }).eq("stripe_subscription_id", subscription.id);
  }

  return NextResponse.json({ received: true });
}
