-- Nonaktifkan kewajiban MFA (aal2) untuk admin agar login email/password atau Google langsung dapat mengakses data admin.
-- Jalankan query ini di Supabase SQL Editor pada database yang sudah ada.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists(
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  )
$$;

create or replace function public.new_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles(id, name, phone)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'full_name', ''), 120),
    left(coalesce(new.raw_user_meta_data->>'phone', ''), 30)
  )
  on conflict (id) do nothing;
  return new;
end
$$;
