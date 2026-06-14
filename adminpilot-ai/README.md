# AdminPilot AI

AI-powered Salesforce administration assistant for enterprise teams. Built with Next.js 15 App Router, TypeScript, TailwindCSS, shadcn-style components, Clerk, Supabase, OpenAI, Stripe, and Vercel-friendly API routes.

## Features

- Clerk authentication with Google and email/password
- Premium SaaS landing page, pricing, docs, legal, contact, settings, and dashboard
- Five AI templates: release notes, deployment checklists, user stories, stakeholder updates, sandbox refresh plans
- Supabase PostgreSQL schema for profiles, workspaces, members, generations, and usage events
- Usage quota support: Free 5 monthly generations, Pro/Team unlimited
- Secure API routes for generation, history, PDF export, DOCX export, Stripe checkout, and Stripe webhooks
- Copy/export actions, toast notifications, loading states, responsive dashboard sidebar, and dark mode provider

## Setup

```bash
cd adminpilot-ai
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/login
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/login
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PRO_PRICE_ID=
NEXT_PUBLIC_STRIPE_TEAM_PRICE_ID=
```

Enable Google and email/password in the Clerk dashboard.

## Database

Run `supabase/schema.sql` in your Supabase SQL editor. Optional sample rows are in `supabase/sample-data.sql`.

The app uses the Supabase service role key only from server-side API routes. Keep `SUPABASE_SERVICE_ROLE_KEY` out of browser code.

## Stripe

Create two recurring prices in Stripe:

- Pro: unlimited generations and exports
- Team: shared workspace support

Add the price IDs to `.env.local`. Configure a webhook endpoint:

```text
POST https://your-domain.com/api/stripe/webhook
```

Subscribe to:

- `checkout.session.completed`
- `customer.subscription.deleted`

## AI Workflow

1. User enters Salesforce operational notes.
2. User selects a generation type.
3. `/api/generate` validates auth, rate limit, and quota.
4. The server builds a structured prompt and calls OpenAI.
5. Output and token usage are stored in Supabase.
6. User can copy, export PDF, or export DOCX according to plan.

## Vercel Deployment

1. Push this directory to GitHub or deploy the repo from Vercel.
2. Set the environment variables in Vercel Project Settings.
3. Add the production URL to Clerk allowed redirects.
4. Add the production webhook URL to Stripe.
5. Deploy.

## Production Notes

- Add direct Supabase RLS policies if you introduce browser-side Supabase reads.
- Replace the in-memory rate limiter with Redis or Upstash for multi-region deployments.
- Add Clerk organization sync if Team workspace invitations should mirror Clerk organizations.
- Review vendor data-processing agreements before storing sensitive Salesforce production data.
