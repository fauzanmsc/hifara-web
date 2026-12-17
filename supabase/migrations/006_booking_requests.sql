-- Migration 006: WhatsApp Booking Requests & 12-Hour Standard
-- Safe, additive migration preserving all historical bookings and admin pricing.
-- Run in Supabase SQL Editor.

begin;

-- 1. Create booking_requests table matching Section 08 specification.
--    New requests DO NOT insert into slots (never lock vehicle availability before admin confirmation).
--    Does NOT require passenger count or duration package.
create table if not exists public.booking_requests (
  booking_id uuid primary key default gen_random_uuid(),
  code text unique not null default ('HFR-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  vehicle_id uuid references public.fleet(id) on delete set null,
  vehicle_slug text not null default '',
  vehicle_name text not null,
  customer_name text not null,
  customer_phone text not null,
  customer_email text not null default '',
  pickup_location text not null,
  destination text not null,
  start_date date not null,
  end_date date not null check (end_date >= start_date),
  start_time text not null,
  end_time text not null,
  additional_services jsonb not null default '[]'::jsonb,
  customer_notes text not null default '',
  status text not null default 'Permintaan Baru'
    check (status in (
      'Permintaan Baru',
      'Sedang Diproses',
      'Menunggu Konfirmasi',
      'Dikonfirmasi',
      'Selesai',
      'Dibatalkan'
    )),
  created_at timestamptz not null default now()
);

-- Audit trigger for booking_requests
drop trigger if exists audit_change on public.booking_requests;
create trigger audit_change
  after insert or update or delete on public.booking_requests
  for each row execute function public.log_change();

-- Strict RLS: only authorized admins can view/update/delete customer requests
alter table public.booking_requests enable row level security;

revoke all on table public.booking_requests from anon, authenticated;
grant select, update, delete on table public.booking_requests to authenticated;

drop policy if exists booking_requests_admin on public.booking_requests;
create policy booking_requests_admin
  on public.booking_requests
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 2. Public SECURITY DEFINER RPC to submit a booking inquiry request safely
--    without exposing any customer PII or internal prices.
create or replace function public.submit_booking_request(
  p_vehicle_id uuid default null,
  p_vehicle_slug text default '',
  p_vehicle_name text default '',
  p_customer_name text default '',
  p_customer_phone text default '',
  p_customer_email text default '',
  p_pickup_location text default '',
  p_destination text default '',
  p_start_date date default null,
  p_end_date date default null,
  p_start_time text default '08:00',
  p_end_time text default '20:00',
  p_additional_services jsonb default '[]'::jsonb,
  p_customer_notes text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text := left(trim(coalesce(p_customer_name, '')), 120);
  v_phone text := left(trim(coalesce(p_customer_phone, '')), 30);
  v_email text := left(trim(coalesce(p_customer_email, '')), 160);
  v_pickup text := left(trim(coalesce(p_pickup_location, '')), 300);
  v_dest text := left(trim(coalesce(p_destination, '')), 300);
  v_unit text := left(trim(coalesce(p_vehicle_name, '')), 160);
  v_slug text := left(trim(coalesce(p_vehicle_slug, '')), 160);
  v_notes text := left(trim(coalesce(p_customer_notes, '')), 2000);
  v_today date := (now() at time zone 'Asia/Jakarta')::date;
  v_start_ts timestamp;
  v_end_ts timestamp;
  v_row public.booking_requests;
  v_vid uuid := null;
begin
  if length(v_name) < 2 then
    raise exception 'Nama lengkap wajib diisi';
  end if;

  if regexp_replace(v_phone, '[^0-9]', '', 'g') !~ '^(62|0)8[0-9]{7,12}$' then
    raise exception 'Format nomor WhatsApp tidak valid';
  end if;

  if v_email <> '' and v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$' then
    raise exception 'Format alamat email tidak valid';
  end if;

  if v_unit = '' then
    raise exception 'Unit kendaraan wajib dipilih';
  end if;

  if v_pickup = '' or v_dest = '' then
    raise exception 'Lokasi penjemputan dan tujuan wajib diisi';
  end if;

  if p_start_date is null or p_end_date is null then
    raise exception 'Tanggal mulai dan selesai wajib diisi';
  end if;

  if p_start_date < v_today then
    raise exception 'Tanggal mulai tidak boleh sebelum hari ini';
  end if;

  if p_end_date < p_start_date then
    raise exception 'Tanggal selesai harus sama atau setelah tanggal mulai';
  end if;

  if p_start_time !~ '^\d{2}:\d{2}$' or p_end_time !~ '^\d{2}:\d{2}$' then
    raise exception 'Format jam mulai atau selesai tidak valid';
  end if;

  v_start_ts := (p_start_date::text || ' ' || p_start_time)::timestamp;
  v_end_ts := (p_end_date::text || ' ' || p_end_time)::timestamp;
  if v_end_ts <= v_start_ts then
    raise exception 'Waktu selesai harus setelah waktu mulai';
  end if;

  if p_vehicle_id is not null and exists (select 1 from public.fleet where id = p_vehicle_id) then
    v_vid := p_vehicle_id;
  end if;

  insert into public.booking_requests (
    vehicle_id,
    vehicle_slug,
    vehicle_name,
    customer_name,
    customer_phone,
    customer_email,
    pickup_location,
    destination,
    start_date,
    end_date,
    start_time,
    end_time,
    additional_services,
    customer_notes,
    status
  )
  values (
    v_vid,
    v_slug,
    v_unit,
    v_name,
    v_phone,
    v_email,
    v_pickup,
    v_dest,
    p_start_date,
    p_end_date,
    p_start_time,
    p_end_time,
    coalesce(p_additional_services, '[]'::jsonb),
    v_notes,
    'Permintaan Baru'
  )
  returning * into v_row;

  return jsonb_build_object(
    'booking_id', v_row.booking_id,
    'code', v_row.code,
    'status', v_row.status,
    'created_at', v_row.created_at
  );
end;
$$;

grant execute on function public.submit_booking_request(
  uuid, text, text, text, text, text, text, text, date, date, text, text, jsonb, text
) to anon, authenticated;

-- 3. Restrict direct anonymous reads of internal pricing columns on packages & addons
--    while keeping public catalog names/descriptions readable and admin full access intact.
revoke select on public.packages from anon;
grant select (id, slug, name, description, active, quote_only, created_at) on public.packages to anon;

revoke select on public.addons from anon;
grant select (id, name, description, active, created_at) on public.addons to anon;

commit;
