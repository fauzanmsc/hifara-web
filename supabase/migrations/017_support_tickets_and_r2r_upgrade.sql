-- =============================================================
-- 017: Support Tickets & Chat + R2R Logo & Payment Stage Upgrade
-- =============================================================

-- 1. Logo Bisnis & Dokumen Legalitas + Identitas PIC/Owner pada tabel r2r_partners
alter table if exists public.r2r_partners
  add column if not exists logo_url text not null default '',
  add column if not exists pic_ktp_number text not null default '',
  add column if not exists pic_address text not null default '',
  add column if not exists pic_photo_url text not null default '',
  add column if not exists npwp_number text not null default '',
  add column if not exists npwp_url text not null default '',
  add column if not exists deed_number text not null default '',
  add column if not exists deed_url text not null default '';

-- 2. Tahap Pembayaran (DP / Pelunasan / Cicilan) pada r2r_payments
alter table if exists public.r2r_payments
  add column if not exists payment_type text not null default 'pelunasan'
  check (payment_type in ('dp', 'pelunasan', 'cicilan'));

-- 3. Tabel Support Tickets & Chat Tanya Jawab Admin <-> Mitra / Pelanggan
create table if not exists public.support_tickets (
  id text primary key,
  code text not null unique,
  user_id uuid not null references auth.users(id) on delete cascade,
  sender_role text not null default 'customer' check (sender_role in ('partner', 'customer')),
  sender_name text not null default '',
  sender_company text not null default '',
  sender_phone text not null default '',
  sender_email text not null default '',
  subject text not null default '',
  category text not null default 'Booking & Unit',
  priority text not null default 'normal' check (priority in ('normal', 'high')),
  booking_code text not null default '',
  status text not null default 'open' check (status in ('open', 'in_progress', 'resolved')),
  messages jsonb not null default '[]'::jsonb,
  last_message_at timestamptz not null default now(),
  last_sender_role text not null default 'user' check (last_sender_role in ('user', 'partner', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_support_tickets_user on public.support_tickets(user_id);
create index if not exists idx_support_tickets_status on public.support_tickets(status);
create index if not exists idx_support_tickets_last_msg on public.support_tickets(last_message_at desc);

alter table public.support_tickets enable row level security;

drop policy if exists "support_tickets_select_own_or_admin" on public.support_tickets;
create policy "support_tickets_select_own_or_admin"
  on public.support_tickets for select
  using (
    user_id = auth.uid()
    or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists "support_tickets_insert_own_or_admin" on public.support_tickets;
create policy "support_tickets_insert_own_or_admin"
  on public.support_tickets for insert
  with check (
    user_id = auth.uid()
    or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists "support_tickets_update_own_or_admin" on public.support_tickets;
create policy "support_tickets_update_own_or_admin"
  on public.support_tickets for update
  using (
    user_id = auth.uid()
    or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );
