-- =========================================================
-- S. JOURNAL — SUPABASE REALTIME ARTICLES & PROFILE SETUP
-- Jalankan script ini 1x di Supabase Dashboard -> SQL Editor
-- =========================================================

-- 1. Tabel penyimpan daftar artikel, esai, dan dokumen
create table if not exists public.articles (
  id text primary key,
  title text not null,
  category text not null default 'Umum',
  date text not null default '',
  tags jsonb not null default '[]'::jsonb,
  cover_url text not null default '',
  video_url text not null default '',
  link_url text not null default '',
  link_label text not null default '',
  excerpt text not null default '',
  content text not null default '',
  featured boolean not null default false,
  views bigint not null default 0,
  updated_at timestamptz not null default now()
);

-- 2. Tabel penyimpan profil penulis (single row id = 'main')
create table if not exists public.site_profile (
  id text primary key default 'main',
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Aktifkan Row Level Security (RLS)
alter table public.articles enable row level security;
alter table public.site_profile enable row level security;

-- Kebijakan akses publik untuk membaca & menulis (pengeditan di website dijaga kata sandi penulis)
drop policy if exists "Public can read articles" on public.articles;
create policy "Public can read articles"
  on public.articles
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can write articles" on public.articles;
create policy "Public can write articles"
  on public.articles
  for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Public can read site profile" on public.site_profile;
create policy "Public can read site profile"
  on public.site_profile
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can write site profile" on public.site_profile;
create policy "Public can write site profile"
  on public.site_profile
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- 4. Aktifkan Supabase Realtime agar perubahan tampil otomatis di semua perangkat
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'articles'
  ) then
    alter publication supabase_realtime add table public.articles;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'site_profile'
  ) then
    alter publication supabase_realtime add table public.site_profile;
  end if;
end $$;
