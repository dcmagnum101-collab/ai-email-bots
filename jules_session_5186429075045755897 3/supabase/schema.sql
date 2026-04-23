-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- 1. Users Table (extends Supabase auth.users)
create table public.users (
  id uuid references auth.users not null primary key,
  email text not null,
  full_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for users
alter table public.users enable row level security;
create policy "Users can view their own profile." on public.users for select using (auth.uid() = id);
create policy "Users can update their own profile." on public.users for update using (auth.uid() = id);

-- 2. Email Connections Table
create table public.email_connections (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  email_address text not null,
  provider text not null, -- 'google', 'microsoft', 'nylas', 'custom'
  access_token text, -- Consider encrypting sensitive tokens
  refresh_token text,
  expires_at timestamp with time zone,
  status text default 'disconnected' check (status in ('connected', 'disconnected', 're-auth_required')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for email_connections
alter table public.email_connections enable row level security;
create policy "Users can view their own email connections." on public.email_connections for select using (auth.uid() = user_id);
create policy "Users can insert their own email connections." on public.email_connections for insert with check (auth.uid() = user_id);
create policy "Users can update their own email connections." on public.email_connections for update using (auth.uid() = user_id);
create policy "Users can delete their own email connections." on public.email_connections for delete using (auth.uid() = user_id);

-- 3. Bot Configurations Table
create table public.bot_configurations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  connection_id uuid references public.email_connections(id) on delete cascade not null,
  name text not null,
  system_prompt text not null,
  objective text,
  tone text,
  require_human_approval boolean default false,
  trigger_conditions jsonb default '{}'::jsonb, -- e.g., {"unread_only": true, "subject_contains": "support"}
  knowledge_base text, -- Could also be a reference to a dedicated knowledge base table or vector store
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for bot_configurations
alter table public.bot_configurations enable row level security;
create policy "Users can view their own bot configurations." on public.bot_configurations for select using (auth.uid() = user_id);
create policy "Users can insert their own bot configurations." on public.bot_configurations for insert with check (auth.uid() = user_id);
create policy "Users can update their own bot configurations." on public.bot_configurations for update using (auth.uid() = user_id);
create policy "Users can delete their own bot configurations." on public.bot_configurations for delete using (auth.uid() = user_id);

-- 4. Email Logs Table
create table public.email_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  bot_id uuid references public.bot_configurations(id) on delete set null,
  connection_id uuid references public.email_connections(id) on delete cascade not null,
  incoming_email_id text, -- ID from the provider (e.g., Gmail message ID)
  sender text not null,
  subject text,
  received_at timestamp with time zone not null,
  ai_response text,
  status text default 'pending' check (status in ('pending', 'approved', 'sent', 'failed', 'ignored')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for email_logs
alter table public.email_logs enable row level security;
create policy "Users can view their own email logs." on public.email_logs for select using (auth.uid() = user_id);
create policy "Users can update their own email logs." on public.email_logs for update using (auth.uid() = user_id);
-- Insert into logs could be done by backend process using service role, but allowing user for completeness
create policy "Users can insert their own email logs." on public.email_logs for insert with check (auth.uid() = user_id);

-- Functions & Triggers for updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger handle_users_updated_at
  before update on public.users
  for each row execute procedure public.handle_updated_at();

create trigger handle_email_connections_updated_at
  before update on public.email_connections
  for each row execute procedure public.handle_updated_at();

create trigger handle_bot_configurations_updated_at
  before update on public.bot_configurations
  for each row execute procedure public.handle_updated_at();
