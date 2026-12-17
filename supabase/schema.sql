-- =====================================================================================
-- САБА platform — Supabase schema, Row Level Security and Storage setup
-- Run once in: Supabase Dashboard -> SQL Editor (safe to re-run; it is idempotent).
--
-- Security model
--   * anon / authenticated  : may only SELECT rows where published = true. No writes. Ever.
--   * service_role (server) : used ONLY by the Next.js server after the admin session is verified.
--                             It bypasses RLS, so all writes happen in that one trusted place.
--   * admin_sessions        : RLS enabled with NO policies => completely invisible to anon/authenticated.
-- =====================================================================================

create extension if not exists pgcrypto;

-- ---------- helpers -----------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------- news / daily activities -------------------------------------------------
create table if not exists public.news (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique
                     check (char_length(slug) between 1 and 120 and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  kind             text not null default 'news' check (kind in ('news', 'activity')),
  title            text not null check (char_length(title) between 3 and 160),
  excerpt          text check (excerpt is null or char_length(excerpt) <= 400),
  content          text not null check (char_length(content) between 10 and 20000),
  cover_image_path text check (cover_image_path is null or cover_image_path ~ '^news/[0-9a-f-]{36}\.webp$'),
  published        boolean not null default false,
  published_at     timestamptz not null default now(),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index if not exists news_public_idx on public.news (published, published_at desc);
drop trigger if exists news_set_updated_at on public.news;
create trigger news_set_updated_at before update on public.news
  for each row execute function public.set_updated_at();

-- ---------- erasmus projects --------------------------------------------------------
create table if not exists public.erasmus_projects (
  id                   uuid primary key default gen_random_uuid(),
  slug                 text not null unique
                         check (char_length(slug) between 1 and 120 and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title                text not null check (char_length(title) between 3 and 160),
  summary              text check (summary is null or char_length(summary) <= 400),
  description          text not null check (char_length(description) between 10 and 20000),
  status               text not null default 'completed' check (status in ('completed', 'visited')),
  country              text not null check (char_length(country) between 2 and 80),
  city                 text check (city is null or char_length(city) <= 80),
  partner_organization text check (partner_organization is null or char_length(partner_organization) <= 160),
  project_code         text check (project_code is null or char_length(project_code) between 3 and 60),
  start_date           date,
  end_date             date,
  participants_count   integer check (participants_count is null or participants_count between 0 and 10000),
  website_url          text check (website_url is null or (char_length(website_url) <= 300 and website_url ~ '^https://')),
  cover_image_path     text check (cover_image_path is null or cover_image_path ~ '^erasmus/[0-9a-f-]{36}\.webp$'),
  gallery_paths        text[] not null default '{}'
                         check (cardinality(gallery_paths) <= 6),
  published            boolean not null default false,
  published_at         timestamptz not null default now(),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  constraint erasmus_dates_ordered check (start_date is null or end_date is null or end_date >= start_date)
);

create index if not exists erasmus_public_idx on public.erasmus_projects (published, start_date desc);
drop trigger if exists erasmus_set_updated_at on public.erasmus_projects;
create trigger erasmus_set_updated_at before update on public.erasmus_projects
  for each row execute function public.set_updated_at();

-- ---------- admin sessions (server-side sessions; only the token HASH is stored) -----
create table if not exists public.admin_sessions (
  token_hash text primary key check (token_hash ~ '^[0-9a-f]{64}$'),
  role       text not null default 'admin' check (role = 'admin'),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  user_agent text
);
create index if not exists admin_sessions_expiry_idx on public.admin_sessions (expires_at);

-- ---------- Row Level Security ------------------------------------------------------
alter table public.news             enable row level security;
alter table public.erasmus_projects enable row level security;
alter table public.admin_sessions   enable row level security;

-- Start from zero privileges for the public API roles, then grant back SELECT only.
revoke all on public.news             from anon, authenticated;
revoke all on public.erasmus_projects from anon, authenticated;
revoke all on public.admin_sessions   from anon, authenticated;
grant select on public.news             to anon, authenticated;
grant select on public.erasmus_projects to anon, authenticated;

drop policy if exists "Public can read published news" on public.news;
create policy "Public can read published news"
  on public.news for select to anon, authenticated
  using (published = true);

drop policy if exists "Public can read published erasmus projects" on public.erasmus_projects;
create policy "Public can read published erasmus projects"
  on public.erasmus_projects for select to anon, authenticated
  using (published = true);

-- Intentionally NO insert / update / delete policies on any table, and NO policies at all on
-- admin_sessions: with RLS enabled that means "deny". Only service_role (server) can write.

-- ---------- Storage bucket ----------------------------------------------------------
-- Public bucket: images are served through public URLs on the website.
-- Limits are enforced by Storage itself in addition to the server-side validation.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('school-media', 'school-media', true, 4194304, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- No storage.objects policies are created on purpose:
--   * reading via public URL works for public buckets without a policy,
--   * listing / uploading / updating / deleting through the API is therefore denied to anon and
--     authenticated, and only the server (service_role) can upload or delete.
