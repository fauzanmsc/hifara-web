-- =====================================================================
-- 008: Fleet 4-Unit Catalog Sync, Drivers Database, Driver Wages & Fuel
-- =====================================================================

-- 1. Ensure 4 canonical fleet catalog units exist and are active
insert into public.fleet (slug, name, capacity, active, description, image_url)
values
  (
    'hiace-premio',
    'Hiace Premio',
    12,
    true,
    'Toyota Hiace Premio dengan kabin semi-bonnet lega dan nyaman untuk rombongan eksekutif dan wisata Danau Toba.',
    '/images/hiace-premio-vip.jpg'
  ),
  (
    'alphard-vellfire',
    'Alphard / Vellfire',
    6,
    true,
    'Toyota Alphard & Vellfire kelas satu dengan kursi Ottoman kulit premium, kabin ultra-senyap, dan privasi penuh.',
    '/images/alphard-executive.jpg'
  ),
  (
    'innova-reborn-zenix',
    'Innova Reborn / Zenix',
    7,
    true,
    'Toyota Kijang Innova Reborn & Zenix Hybrid serbaguna yang tangguh dan nyaman untuk dinas, bandara, dan keluarga.',
    '/images/innova-reborn-zenix.jpg'
  ),
  (
    'mercedes-benz',
    'Mercedes-Benz',
    4,
    true,
    'Sedan mewah Mercedes-Benz Executive Class untuk tamu VVIP, pimpinan perusahaan, protokoler, dan wedding car.',
    '/images/mercedes-benz-vip.jpg'
  )
on conflict (slug) do update set
  name = excluded.name,
  capacity = excluded.capacity,
  active = true,
  image_url = excluded.image_url;

-- 2. Drivers Database (Database Driver + KTP + SIM + Reminder Masa Berlaku SIM)
create table if not exists public.drivers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null default '',
  address text not null default '',
  photo_url text not null default '',
  ktp_url text not null default '',
  sim_url text not null default '',
  sim_expires_at date,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.drivers enable row level security;

drop policy if exists drivers_admin_all on public.drivers;
create policy drivers_admin_all on public.drivers
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant select, insert, update, delete on public.drivers to authenticated;

-- 3. Driver Wages & Assignments (Kelola Upah Driver)
create table if not exists public.driver_wages (
  id uuid primary key default gen_random_uuid(),
  driver_id text not null,
  driver_name text not null,
  vehicle_name text not null,
  booking_code text not null default '',
  start_date date not null,
  end_date date not null,
  days integer not null default 1 check (days >= 1),
  rate_per_day bigint not null default 0 check (rate_per_day >= 0),
  total_amount bigint not null default 0 check (total_amount >= 0),
  payment_status text not null default 'belum_dibayar' check (payment_status in ('belum_dibayar', 'sudah_dibayar')),
  paid_at timestamptz,
  proof_url text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.driver_wages enable row level security;

drop policy if exists driver_wages_admin_all on public.driver_wages;
create policy driver_wages_admin_all on public.driver_wages
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant select, insert, update, delete on public.driver_wages to authenticated;

-- 4. Fuel Expenses (Kelola BBM -> Terbayar / Belum Selesai -> Upload Nota -> Selesai)
create table if not exists public.fuel_expenses (
  id uuid primary key default gen_random_uuid(),
  expense_date date not null,
  driver_id text not null default '',
  driver_name text not null,
  vehicle_name text not null,
  booking_code text not null default '',
  amount bigint not null default 0 check (amount >= 0),
  payment_status text not null default 'terbayar' check (payment_status in ('terbayar')),
  completion_status text not null default 'belum_selesai' check (completion_status in ('belum_selesai', 'selesai')),
  receipt_url text not null default '',
  receipt_uploaded_at timestamptz,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.fuel_expenses enable row level security;

drop policy if exists fuel_expenses_admin_all on public.fuel_expenses;
create policy fuel_expenses_admin_all on public.fuel_expenses
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant select, insert, update, delete on public.fuel_expenses to authenticated;
