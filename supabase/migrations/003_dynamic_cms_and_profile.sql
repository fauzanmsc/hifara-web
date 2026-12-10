-- Migrasi 003: Profil Avatar Admin/User, Pengaturan Sosial Media & Lokasi Medan, serta Konten Dinamis.
-- Jalankan query ini di Supabase SQL Editor.

alter table public.profiles
  add column if not exists avatar_url text not null default '';

alter table public.settings
  add column if not exists tiktok_url text not null default '',
  add column if not exists instagram_url text not null default '',
  add column if not exists facebook_url text not null default '',
  add column if not exists youtube_url text not null default '',
  add column if not exists map_lat double precision not null default 3.5952,
  add column if not exists map_lng double precision not null default 98.6722,
  add column if not exists hero_title text not null default '',
  add column if not exists hero_subtitle text not null default '';

grant update(name, phone, avatar_url) on public.profiles to authenticated;
