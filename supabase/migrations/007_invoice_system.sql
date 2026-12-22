-- Migrasi 007: Sistem Invoice Profesional A5, Penomoran Otomatis Bulanan (HFR-ROMAN-YY-SEQ),
-- Pengaturan DP Custom per Reservasi (Default 20%), & Status Checklist Pengiriman ke Customer.
-- Jalankan query ini di Supabase SQL Editor.

alter table public.bookings
  add column if not exists dp_percent int not null default 20 check (dp_percent between 0 and 100);

update public.settings
set
  dp_percent = 20,
  bank_details = 'Bank MANDIRI · No. Rekening: 1050555097777 · a.n. PT. HILYA FATHIYAH RACHMAT GROUP'
where id = 'main';

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  source_type text not null default 'booking' check (source_type in ('booking', 'request')),
  source_code text not null unique,
  source_id text not null default '',
  invoice_number text not null unique,
  month_key text not null,
  seq_num int not null default 1,
  dp_percent int not null default 20 check (dp_percent between 0 and 100),
  forwarded boolean not null default false,
  forwarded_at timestamptz,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_invoices_month_seq on public.invoices (month_key, seq_num);
create index if not exists idx_invoices_source_code on public.invoices (source_code);

alter table public.invoices enable row level security;

drop policy if exists "invoices_admin_all" on public.invoices;
create policy "invoices_admin_all"
  on public.invoices
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant select, insert, update, delete on public.invoices to authenticated;
