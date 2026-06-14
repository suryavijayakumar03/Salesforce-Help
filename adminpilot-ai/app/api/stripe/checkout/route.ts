import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getStripe } from "@/lib/stripe/client";
import { absoluteUrl } from "@/lib/utils";

const schema = z.object({
  plan: z.enum(["pro", "team"])
});

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid plan" }, { status: 400 });

  const stripe = getStripe();
  const price = parsed.data.plan === "team" ? process.env.NEXT_PUBLIC_STRIPE_TEAM_PRICE_ID : process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID;
  if (!stripe || !price) return NextResponse.json({ error: "Stripe is not configured" }, { status: 503 });

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price, quantity: 1 }],
    success_url: absoluteUrl("/dashboard?checkout=success"),
    cancel_url: absoluteUrl("/pricing?checkout=cancelled"),
    client_reference_id: userId,
    metadata: { userId, plan: parsed.data.plan }
  });

  return NextResponse.json({ url: session.url });
}
