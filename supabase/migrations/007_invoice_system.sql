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

-- Izinkan admin memperbarui DP custom pada reservasi
grant update(dp, dp_percent) on public.bookings to authenticated;
drop policy if exists "booking_admin_update" on public.bookings;
create policy "booking_admin_update"
  on public.bookings
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- RPC aman bagi admin untuk menghapus data reservasi beserta relasi (slot, assignment, payment, refund, invoice)
create or replace function public.admin_delete_booking(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text;
begin
  if not public.is_admin() then
    raise exception 'Akses ditolak';
  end if;

  select code into v_code from public.bookings where id = p_id;
  if v_code is null then
    raise exception 'Data reservasi tidak ditemukan';
  end if;

  delete from public.slots where booking_id = p_id;
  delete from public.assignments where booking_id = p_id;
  delete from public.payments where booking_id = p_id;
  delete from public.refunds where booking_id = p_id;
  delete from public.invoices where source_code = v_code;
  delete from public.content where slug = 'inv-' || lower(regexp_replace(v_code, '[^a-zA-Z0-9-_]', '', 'g'));
  delete from public.bookings where id = p_id;
end;
$$;

grant execute on function public.admin_delete_booking(uuid) to authenticated;
