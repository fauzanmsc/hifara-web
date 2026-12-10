-- Migration 005: Admin User Management CRUD & Admin Master Protection
-- Run this in Supabase SQL Editor.

begin;

create extension if not exists pgcrypto with schema extensions;

-- 1. Add is_master flag to profiles and mark the earliest admin as Admin Master
alter table public.profiles
  add column if not exists is_master boolean not null default false;

do $$
begin
  if not exists (select 1 from public.profiles where is_master = true) then
    update public.profiles
    set is_master = true
    where id = (
      select id
      from public.profiles
      where role = 'admin'
      order by created_at asc
      limit 1
    );
  end if;
end $$;

-- 2. List all users with email from auth.users (Admin only)
create or replace function public.admin_list_users()
returns table (
  id uuid,
  email text,
  name text,
  phone text,
  role text,
  is_master boolean,
  avatar_url text,
  email_confirmed boolean,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = public, auth
as $$
begin
  if not public.is_admin() then
    raise exception 'Akses admin diperlukan';
  end if;

  return query
  select
    p.id,
    coalesce(u.email, '')::text as email,
    coalesce(p.name, '')::text as name,
    coalesce(p.phone, '')::text as phone,
    p.role::text,
    coalesce(p.is_master, false) as is_master,
    coalesce(to_jsonb(p)->>'avatar_url', '')::text as avatar_url,
    (u.email_confirmed_at is not null) as email_confirmed,
    p.created_at
  from public.profiles p
  left join auth.users u on u.id = p.id
  order by p.is_master desc, (p.role = 'admin') desc, p.created_at desc;
end;
$$;

-- 3. Create a new user directly from Admin Dashboard (auto-confirmed)
create or replace function public.admin_create_user(
  p_email text,
  p_password text,
  p_name text,
  p_phone text default '',
  p_role text default 'customer'
)
returns uuid
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  v_email text := lower(trim(coalesce(p_email, '')));
  v_name text := left(trim(coalesce(p_name, '')), 120);
  v_phone text := left(trim(coalesce(p_phone, '')), 30);
  v_role text := case when p_role = 'admin' then 'admin' else 'customer' end;
  v_uid uuid := gen_random_uuid();
  v_instance uuid;
begin
  if not public.is_admin() then
    raise exception 'Akses admin diperlukan';
  end if;

  if v_email = '' or position('@' in v_email) < 2 then
    raise exception 'Alamat email tidak valid';
  end if;

  if length(coalesce(p_password, '')) < 8 then
    raise exception 'Kata sandi minimal 8 karakter';
  end if;

  if v_name = '' then
    raise exception 'Nama lengkap wajib diisi';
  end if;

  if exists (select 1 from auth.users where lower(email) = v_email) then
    raise exception 'Email sudah terdaftar di sistem';
  end if;

  select coalesce(
    (select instance_id from auth.users limit 1),
    '00000000-0000-0000-0000-000000000000'::uuid
  ) into v_instance;

  insert into auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    confirmation_token,
    recovery_token,
    email_change_token_new,
    email_change,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at
  )
  values (
    v_instance,
    v_uid,
    'authenticated',
    'authenticated',
    v_email,
    extensions.crypt(p_password, extensions.gen_salt('bf')),
    now(),
    '',
    '',
    '',
    '',
    jsonb_build_object('provider', 'email', 'providers', array['email']),
    jsonb_build_object('name', v_name, 'phone', v_phone),
    now(),
    now()
  );

  insert into auth.identities (
    id,
    user_id,
    provider_id,
    identity_data,
    provider,
    last_sign_in_at,
    created_at,
    updated_at
  )
  values (
    gen_random_uuid(),
    v_uid,
    v_uid::text,
    jsonb_build_object(
      'sub', v_uid::text,
      'email', v_email,
      'email_verified', true,
      'phone_verified', false
    ),
    'email',
    now(),
    now(),
    now()
  );

  -- Trigger new_profile inserts profile row; ensure role, name, phone are synced
  insert into public.profiles (id, name, phone, role, is_master)
  values (v_uid, v_name, v_phone, v_role, false)
  on conflict (id) do update
    set name = excluded.name,
        phone = excluded.phone,
        role = excluded.role;

  return v_uid;
end;
$$;

-- 4. Update user details / role / optional password reset (Admin Master role locked)
create or replace function public.admin_update_user(
  p_id uuid,
  p_name text,
  p_phone text default '',
  p_role text default 'customer',
  p_password text default ''
)
returns void
language plpgsql
security definer
set search_path = public, auth, extensions
as $$
declare
  v_target public.profiles;
  v_role text := case when p_role = 'admin' then 'admin' else 'customer' end;
begin
  if not public.is_admin() then
    raise exception 'Akses admin diperlukan';
  end if;

  select * into v_target from public.profiles where id = p_id;
  if v_target.id is null then
    raise exception 'Pengguna tidak ditemukan';
  end if;

  if v_target.is_master and v_role <> 'admin' then
    raise exception 'Peran Admin Master tidak dapat diturunkan';
  end if;

  if p_id = auth.uid() and v_role <> 'admin' then
    raise exception 'Tidak dapat menurunkan hak akses akun Anda sendiri';
  end if;

  update public.profiles
  set
    name = left(trim(coalesce(p_name, '')), 120),
    phone = left(trim(coalesce(p_phone, '')), 30),
    role = case when is_master then 'admin' else v_role end
  where id = p_id;

  if length(trim(coalesce(p_password, ''))) > 0 then
    if length(trim(p_password)) < 8 then
      raise exception 'Kata sandi baru minimal 8 karakter';
    end if;
    update auth.users
    set encrypted_password = extensions.crypt(trim(p_password), extensions.gen_salt('bf')),
        updated_at = now()
    where id = p_id;
  end if;
end;
$$;

-- 5. Delete non-Master user (Admin Master strictly protected!)
create or replace function public.admin_delete_user(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_target public.profiles;
begin
  if not public.is_admin() then
    raise exception 'Akses admin diperlukan';
  end if;

  select * into v_target from public.profiles where id = p_id;
  if v_target.id is null then
    raise exception 'Pengguna tidak ditemukan';
  end if;

  if v_target.is_master then
    raise exception 'Akun Admin Master tidak dapat dihapus';
  end if;

  if p_id = auth.uid() then
    raise exception 'Tidak dapat menghapus akun yang sedang digunakan';
  end if;

  if exists (select 1 from public.bookings where customer_id = p_id)
     or exists (select 1 from public.payments where customer_id = p_id) then
    raise exception 'Pengguna masih memiliki riwayat reservasi atau pembayaran sehingga tidak dapat dihapus';
  end if;

  delete from public.notifications where customer_id = p_id;
  delete from public.inquiries where customer_id = p_id;
  delete from auth.users where id = p_id;
end;
$$;

grant execute on function public.admin_list_users() to authenticated;
grant execute on function public.admin_create_user(text, text, text, text, text) to authenticated;
grant execute on function public.admin_update_user(uuid, text, text, text, text) to authenticated;
grant execute on function public.admin_delete_user(uuid) to authenticated;

commit;
