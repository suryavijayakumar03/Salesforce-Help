create extension if not exists "pgcrypto";

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_user_id text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references public.workspaces(id) on delete cascade,
  user_id text not null,
  role text not null default 'member' check (role in ('owner', 'admin', 'member')),
  created_at timestamptz not null default now(),
  unique (workspace_id, user_id)
);

create table if not exists public.profiles (
  user_id text primary key,
  plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  stripe_customer_id text,
  stripe_subscription_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.generations (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  workspace_id uuid references public.workspaces(id) on delete set null,
  generation_type text not null check (generation_type in ('release_notes', 'deployment_checklist', 'user_story', 'stakeholder_summary', 'sandbox_refresh_plan')),
  input text not null,
  output text not null,
  tokens_used integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  workspace_id uuid references public.workspaces(id) on delete set null,
  event_type text not null,
  quantity integer not null default 1,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists generations_user_created_idx on public.generations(user_id, created_at desc);
create index if not exists generations_workspace_created_idx on public.generations(workspace_id, created_at desc);
create index if not exists usage_events_user_created_idx on public.usage_events(user_id, created_at desc);

alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.profiles enable row level security;
alter table public.generations enable row level security;
alter table public.usage_events enable row level security;

-- The app uses the Supabase service role from server-only API routes.
-- If you add direct browser Supabase clients later, create Clerk JWT based RLS policies here.
