create extension if not exists pgcrypto;

create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  content text,
  url text,
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  aliases text[] not null default '{}',
  is_popular boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.page_tags (
  page_id uuid not null references public.pages(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (page_id, tag_id)
);

create index if not exists page_tags_page_id_idx on public.page_tags(page_id);
create index if not exists page_tags_tag_id_idx on public.page_tags(tag_id);
create index if not exists tags_is_popular_idx on public.tags(is_popular);

alter table public.pages enable row level security;
alter table public.tags enable row level security;
alter table public.page_tags enable row level security;

drop policy if exists "Public pages are readable" on public.pages;
drop policy if exists "Public tags are readable" on public.tags;
drop policy if exists "Public page_tags are readable" on public.page_tags;

create policy "Public pages are readable"
on public.pages for select
to anon, authenticated
using (true);

create policy "Public tags are readable"
on public.tags for select
to anon, authenticated
using (true);

create policy "Public page_tags are readable"
on public.page_tags for select
to anon, authenticated
using (true);
