-- Migrasi 004: Dukungan Pemesanan Tamu (Tanpa Login) + Pelacakan Pesanan Tamu + Perbaikan string concat create_booking.
-- Jalankan query ini di Supabase SQL Editor.

alter table public.bookings
  alter column customer_id drop not null,
  add column if not exists guest_name text not null default '',
  add column if not exists guest_phone text not null default '',
  add column if not exists guest_email text not null default '';

-- Perbaiki operator penggabungan string pada create_booking ('||' bukan '+')
create or replace function public.create_booking(
  p_fleet uuid,
  p_package uuid,
  p_start timestamptz,
  p_end timestamptz,
  p_destination text,
  p_pickup text,
  p_passengers int,
  p_notes text,
  p_addons uuid[],
  p_customer uuid default null
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  f fleet;
  p packages;
  s settings;
  b bookings;
  extra bigint;
  days int;
  addons_json jsonb;
  uid uuid := auth.uid();
begin
  if uid is null or (p_customer is not null and not is_admin()) then
    raise exception 'Akses ditolak';
  end if;
  uid := coalesce(p_customer, uid);
  if not exists(select 1 from auth.users where id = uid and email_confirmed_at is not null) then
    raise exception 'Verifikasi email dahulu';
  end if;
  select * into s from settings where id = 'main';
  select * into f from fleet where id = p_fleet and active for update;
  select * into p from packages where id = p_package and active;
  if not s.booking_enabled
     or (not p.quote_only and length(trim(s.bank_details)) = 0)
     or f.id is null
     or p.id is null
     or p_start <= now()
     or p_end <= p_start
     or p_end > p_start + interval '30 days'
     or p_passengers not between 1 and f.capacity
     or length(trim(p_destination)) not between 1 and 300
     or length(trim(p_pickup)) not between 1 and 300
     or length(coalesce(p_notes, '')) > 2000 then
    raise exception 'Data perjalanan tidak valid atau pemesanan belum aktif';
  end if;
  if (select count(*) from addons where active and id = any(coalesce(p_addons, '{}'))) <> cardinality(coalesce(p_addons, '{}')) then
    raise exception 'Layanan tambahan tidak valid';
  end if;
  select coalesce(sum(price), 0), coalesce(jsonb_agg(jsonb_build_object('name', name, 'price', price)), '[]'::jsonb)
    into extra, addons_json
    from addons where active and id = any(coalesce(p_addons, '{}'));
  days := ceil(extract(epoch from (p_end - p_start)) / 86400);
  perform expire_holds();
  insert into bookings(
    customer_id, fleet_id, package_id, start_at, end_at, destination, pickup,
    passengers, notes, addon_ids, snapshot, total, dp, status, hold_until
  ) values (
    uid, f.id, p.id, p_start, p_end, trim(p_destination), trim(p_pickup),
    p_passengers, coalesce(p_notes, ''), coalesce(p_addons, '{}'),
    jsonb_build_object('fleet', f.name, 'package', p.name, 'rate', p.price, 'days', days, 'addons', addons_json, 'buffer_minutes', s.buffer_minutes),
    case when p.quote_only then 0 else p.price * days + extra end,
    case when p.quote_only then 0 else ceil((p.price * days + extra) * s.dp_percent / 100.0) end,
    case when p.quote_only then 'menunggu_penawaran' else 'menunggu_dp' end,
    case when p.quote_only then null else now() + make_interval(mins => s.hold_minutes) end
  ) returning * into b;
  if not p.quote_only then
    if b.total <= 0 then
      raise exception 'Tarif belum dikonfigurasi';
    end if;
    insert into slots(fleet_id, booking_id, period, kind, expires_at)
    values (f.id, b.id, tstzrange(p_start, p_end + make_interval(mins => s.buffer_minutes), '[)'), 'booking', b.hold_until);
  end if;
  insert into notifications(customer_id, message) values (uid, 'Reservasi ' || b.code || ' diterima.');
  return b.id;
exception
  when exclusion_violation then
    raise exception 'Jadwal kendaraan sudah terisi';
end
$$;

-- RPC Pemesanan Tamu Tanpa Login (wajib nama, WhatsApp, alamat jemput, tujuan, dan keterangan pemesanan)
create or replace function public.create_guest_booking(
  p_fleet uuid,
  p_package uuid,
  p_start timestamptz,
  p_end timestamptz,
  p_destination text,
  p_pickup text,
  p_passengers int,
  p_notes text,
  p_addons uuid[],
  p_guest_name text,
  p_guest_phone text,
  p_guest_email text default ''
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  f fleet;
  p packages;
  s settings;
  b bookings;
  extra bigint;
  days int;
  addons_json jsonb;
  clean_phone text;
begin
  clean_phone := regexp_replace(coalesce(p_guest_phone, ''), '[^0-9]', '', 'g');
  if left(clean_phone, 1) = '0' then
    clean_phone := '62' || substr(clean_phone, 2);
  end if;

  if length(trim(coalesce(p_guest_name, ''))) not between 2 and 120
     or length(clean_phone) not between 8 and 18
     or length(trim(coalesce(p_notes, ''))) not between 5 and 2000 then
    raise exception 'Lengkapi nama pemesan, WhatsApp aktif, dan keterangan pemesanan (minimal 5 karakter)';
  end if;

  select * into s from settings where id = 'main';
  select * into f from fleet where id = p_fleet and active for update;
  select * into p from packages where id = p_package and active;

  if not s.booking_enabled
     or (not p.quote_only and length(trim(s.bank_details)) = 0)
     or f.id is null
     or p.id is null
     or p_start <= now()
     or p_end <= p_start
     or p_end > p_start + interval '30 days'
     or p_passengers not between 1 and f.capacity
     or length(trim(p_destination)) not between 1 and 300
     or length(trim(p_pickup)) not between 1 and 300 then
    raise exception 'Data perjalanan tidak valid atau pemesanan belum aktif';
  end if;

  if (select count(*) from addons where active and id = any(coalesce(p_addons, '{}'))) <> cardinality(coalesce(p_addons, '{}')) then
    raise exception 'Layanan tambahan tidak valid';
  end if;

  select coalesce(sum(price), 0), coalesce(jsonb_agg(jsonb_build_object('name', name, 'price', price)), '[]'::jsonb)
    into extra, addons_json
    from addons where active and id = any(coalesce(p_addons, '{}'));

  days := ceil(extract(epoch from (p_end - p_start)) / 86400);
  perform expire_holds();

  insert into bookings(
    customer_id, guest_name, guest_phone, guest_email,
    fleet_id, package_id, start_at, end_at, destination, pickup,
    passengers, notes, addon_ids, snapshot, total, dp, status, hold_until
  ) values (
    null,
    left(trim(p_guest_name), 120),
    clean_phone,
    left(trim(coalesce(p_guest_email, '')), 160),
    f.id, p.id, p_start, p_end, trim(p_destination), trim(p_pickup),
    p_passengers, trim(p_notes), coalesce(p_addons, '{}'),
    jsonb_build_object(
      'fleet', f.name,
      'package', p.name,
      'rate', p.price,
      'days', days,
      'addons', addons_json,
      'buffer_minutes', s.buffer_minutes,
      'guest', true,
      'guest_name', left(trim(p_guest_name), 120),
      'guest_phone', clean_phone,
      'guest_email', left(trim(coalesce(p_guest_email, '')), 160)
    ),
    case when p.quote_only then 0 else p.price * days + extra end,
    case when p.quote_only then 0 else ceil((p.price * days + extra) * s.dp_percent / 100.0) end,
    case when p.quote_only then 'menunggu_penawaran' else 'menunggu_dp' end,
    case when p.quote_only then null else now() + make_interval(mins => s.hold_minutes) end
  ) returning * into b;

  if not p.quote_only then
    if b.total <= 0 then
      raise exception 'Tarif belum dikonfigurasi';
    end if;
    insert into slots(fleet_id, booking_id, period, kind, expires_at)
    values (f.id, b.id, tstzrange(p_start, p_end + make_interval(mins => s.buffer_minutes), '[)'), 'booking', b.hold_until);
  end if;

  return jsonb_build_object(
    'id', b.id,
    'code', b.code,
    'total', b.total,
    'dp', b.dp,
    'status', b.status,
    'hold_until', b.hold_until,
    'fleet', f.name,
    'package', p.name
  );
exception
  when exclusion_violation then
    raise exception 'Jadwal kendaraan sudah terisi';
end
$$;

-- RPC Lacak Pesanan Tamu (berdasarkan Kode Booking + No. WhatsApp)
create or replace function public.guest_booking_receipt(
  p_code text,
  p_phone text
) returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  b bookings;
  clean_phone text;
begin
  clean_phone := regexp_replace(coalesce(p_phone, ''), '[^0-9]', '', 'g');
  if left(clean_phone, 1) = '0' then
    clean_phone := '62' || substr(clean_phone, 2);
  end if;

  select * into b
  from public.bookings
  where upper(code) = upper(trim(coalesce(p_code, '')))
    and guest_phone = clean_phone
  limit 1;

  if b.id is null then
    return null;
  end if;

  return jsonb_build_object(
    'code', b.code,
    'status', b.status,
    'guest_name', b.guest_name,
    'guest_phone', b.guest_phone,
    'fleet', b.snapshot->>'fleet',
    'package', b.snapshot->>'package',
    'start_at', b.start_at,
    'end_at', b.end_at,
    'pickup', b.pickup,
    'destination', b.destination,
    'passengers', b.passengers,
    'notes', b.notes,
    'total', b.total,
    'dp', b.dp,
    'hold_until', b.hold_until
  );
end
$$;

-- Update change_booking & offer_booking agar aman saat customer_id null (pesanan tamu)
create or replace function public.offer_booking(p_id uuid, p_total bigint)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  b bookings;
begin
  if not is_admin() or p_total <= 0 then
    raise exception 'Penawaran tidak valid';
  end if;
  update bookings
    set total = p_total,
        dp = ceil(p_total * (select dp_percent from settings) / 100.0),
        snapshot = snapshot || jsonb_build_object('quoted_total', p_total),
        status = 'penawaran_tersedia'
    where id = p_id and status in ('menunggu_penawaran', 'penawaran_tersedia')
    returning * into b;
  if b.id is null then
    raise exception 'Status tidak sesuai';
  end if;
  if b.customer_id is not null then
    insert into notifications(customer_id, message) values (b.customer_id, 'Penawaran tersedia: ' || b.code);
  end if;
end
$$;

create or replace function public.change_booking(p_id uuid, p_status text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  b bookings;
begin
  if not is_admin() then
    raise exception 'Akses ditolak';
  end if;
  select * into b from bookings where id = p_id for update;
  if b.id is null or not (
    (p_status = 'dibatalkan' and b.status in ('menunggu_penawaran', 'penawaran_tersedia', 'menunggu_dp', 'menunggu_verifikasi', 'terkonfirmasi'))
    or (p_status = 'berlangsung' and b.status = 'terkonfirmasi')
    or (p_status = 'selesai' and b.status = 'berlangsung')
  ) then
    raise exception 'Perubahan status tidak diizinkan';
  end if;
  update bookings set status = p_status, cancel_requested = false where id = p_id;
  if p_status = 'dibatalkan' then
    update slots set active = false where booking_id = p_id;
    update assignments set active = false where booking_id = p_id;
    update payments set status = 'ditolak', note = 'Reservasi dibatalkan' where booking_id = p_id and status = 'menunggu';
  end if;
  if b.customer_id is not null then
    insert into notifications(customer_id, message) values (b.customer_id, 'Status ' || b.code || ': ' || replace(p_status, '_', ' '));
  end if;
end
$$;

grant execute on function public.create_guest_booking(uuid, uuid, timestamptz, timestamptz, text, text, int, text, uuid[], text, text, text) to anon, authenticated;
grant execute on function public.guest_booking_receipt(text, text) to anon, authenticated;
