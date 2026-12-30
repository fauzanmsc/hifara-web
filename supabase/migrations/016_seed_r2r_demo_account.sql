-- =========================================================
-- 016_seed_r2r_demo_account.sql
-- Seed Akun User Mitra R2R Siap Login (untuk Pengujian & Demo)
-- Jalankan setelah 015_r2r_partnership.sql di Supabase SQL Editor.
--
-- Akun 1 (Mitra Aktif - Langsung Akses Dashboard Khusus Mitra R2R):
--   Email    : mitra.r2r@hifara.id
--   Password : HifaraR2R2026!
--
-- Akun 2 (Calon Mitra - Menunggu Approval Admin di /admin/mitra-r2r):
--   Email    : calon.mitra@hifara.id
--   Password : HifaraR2R2026!
-- =========================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

DO $$
DECLARE
  v_instance UUID;
  v_uid_active UUID;
  v_uid_pending UUID;
  v_partner_active_id TEXT := 'r2r-seed-active-01';
  v_partner_pending_id TEXT := 'r2r-seed-pending-01';
  v_fleet_1 UUID;
  v_fleet_2 UUID;
  v_fleet_1_name TEXT;
  v_fleet_2_name TEXT;
  v_pkg_id UUID;
  v_pkg_name TEXT;
  v_booking_paid_id UUID;
BEGIN
  SELECT COALESCE(
    (SELECT instance_id FROM auth.users LIMIT 1),
    '00000000-0000-0000-0000-000000000000'::uuid
  ) INTO v_instance;

  -- =========================================================
  -- 1. AKUN MITRA R2R AKTIF: mitra.r2r@hifara.id
  -- =========================================================
  SELECT id INTO v_uid_active
  FROM auth.users
  WHERE lower(email) = 'mitra.r2r@hifara.id'
  LIMIT 1;

  IF v_uid_active IS NULL THEN
    v_uid_active := gen_random_uuid();
    INSERT INTO auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, confirmation_token, recovery_token,
      email_change_token_new, email_change,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at
    ) VALUES (
      v_instance,
      v_uid_active,
      'authenticated',
      'authenticated',
      'mitra.r2r@hifara.id',
      extensions.crypt('HifaraR2R2026!', extensions.gen_salt('bf')),
      now(), '', '', '', '',
      jsonb_build_object('provider', 'email', 'providers', ARRAY['email']),
      jsonb_build_object('name', 'Rizal Pratama', 'phone', '081260001122'),
      now(),
      now()
    );

    INSERT INTO auth.identities (
      id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at
    ) VALUES (
      gen_random_uuid(),
      v_uid_active,
      v_uid_active::text,
      jsonb_build_object(
        'sub', v_uid_active::text,
        'email', 'mitra.r2r@hifara.id',
        'email_verified', true,
        'phone_verified', false
      ),
      'email',
      now(),
      now(),
      now()
    );
  ELSE
    UPDATE auth.users
    SET encrypted_password = extensions.crypt('HifaraR2R2026!', extensions.gen_salt('bf')),
        email_confirmed_at = COALESCE(email_confirmed_at, now()),
        updated_at = now()
    WHERE id = v_uid_active;
  END IF;

  INSERT INTO public.profiles (id, name, phone, role)
  VALUES (v_uid_active, 'Rizal Pratama', '081260001122', 'customer')
  ON CONFLICT (id) DO UPDATE
    SET name = EXCLUDED.name,
        phone = EXCLUDED.phone,
        role = 'customer';

  INSERT INTO public.r2r_partners (
    id, user_id, pic_name, pic_position, pic_phone, pic_email,
    ktp_url, company_name, business_type, office_address, city, notes,
    status, payment_term_days, approval_note, approved_at, created_at, updated_at
  ) VALUES (
    v_partner_active_id,
    v_uid_active,
    'Rizal Pratama',
    'Owner / Operasional',
    '081260001122',
    'mitra.r2r@hifara.id',
    '/images/drivers/doc-ktp-sample.svg',
    'CV Nusantara Trans',
    'CV',
    'Jl. Gatot Subroto No. 88, Sei Sikambing',
    'Medan',
    'Mitra rental reguler untuk kebutuhan Alphard, Hiace Premio, dan Mercedes-Benz.',
    'approved',
    7,
    'Disetujui sebagai Mitra R2R aktif dengan termin pembayaran H+7.',
    now(),
    now(),
    now()
  )
  ON CONFLICT (user_id) DO UPDATE
    SET pic_name = EXCLUDED.pic_name,
        pic_phone = EXCLUDED.pic_phone,
        company_name = EXCLUDED.company_name,
        office_address = EXCLUDED.office_address,
        status = 'approved',
        payment_term_days = 7,
        updated_at = now()
  RETURNING id INTO v_partner_active_id;

  -- Sinkronkan ke CRM Database Pelanggan (Kategori Mitra R2R)
  IF to_regclass('public.crm_customers') IS NOT NULL THEN
    INSERT INTO public.crm_customers (
      id, full_name, company_name, category, phone, address, email, notes, created_at, updated_at
    ) VALUES (
      'crm-r2r-' || v_uid_active::text,
      'Rizal Pratama',
      'CV Nusantara Trans',
      'Mitra R2R',
      '081260001122',
      'Jl. Gatot Subroto No. 88, Sei Sikambing, Medan',
      'mitra.r2r@hifara.id',
      'Mitra R2R Aktif (CV) · Termin H+7',
      now(),
      now()
    )
    ON CONFLICT (id) DO UPDATE
      SET company_name = EXCLUDED.company_name,
          category = 'Mitra R2R',
          updated_at = now();
  END IF;

  -- =========================================================
  -- 2. AKUN CALON MITRA R2R (PENDING APPROVAL): calon.mitra@hifara.id
  -- =========================================================
  SELECT id INTO v_uid_pending
  FROM auth.users
  WHERE lower(email) = 'calon.mitra@hifara.id'
  LIMIT 1;

  IF v_uid_pending IS NULL THEN
    v_uid_pending := gen_random_uuid();
    INSERT INTO auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, confirmation_token, recovery_token,
      email_change_token_new, email_change,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at
    ) VALUES (
      v_instance,
      v_uid_pending,
      'authenticated',
      'authenticated',
      'calon.mitra@hifara.id',
      extensions.crypt('HifaraR2R2026!', extensions.gen_salt('bf')),
      now(), '', '', '', '',
      jsonb_build_object('provider', 'email', 'providers', ARRAY['email']),
      jsonb_build_object('name', 'Andi Saputra', 'phone', '081377889900'),
      now(),
      now()
    );

    INSERT INTO auth.identities (
      id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at
    ) VALUES (
      gen_random_uuid(),
      v_uid_pending,
      v_uid_pending::text,
      jsonb_build_object(
        'sub', v_uid_pending::text,
        'email', 'calon.mitra@hifara.id',
        'email_verified', true,
        'phone_verified', false
      ),
      'email',
      now(),
      now(),
      now()
    );
  ELSE
    UPDATE auth.users
    SET encrypted_password = extensions.crypt('HifaraR2R2026!', extensions.gen_salt('bf')),
        email_confirmed_at = COALESCE(email_confirmed_at, now()),
        updated_at = now()
    WHERE id = v_uid_pending;
  END IF;

  INSERT INTO public.profiles (id, name, phone, role)
  VALUES (v_uid_pending, 'Andi Saputra', '081377889900', 'customer')
  ON CONFLICT (id) DO UPDATE
    SET name = EXCLUDED.name,
        phone = EXCLUDED.phone,
        role = 'customer';

  INSERT INTO public.r2r_partners (
    id, user_id, pic_name, pic_position, pic_phone, pic_email,
    ktp_url, company_name, business_type, office_address, city, notes,
    status, payment_term_days, approval_note, created_at, updated_at
  ) VALUES (
    v_partner_pending_id,
    v_uid_pending,
    'Andi Saputra',
    'Direktur',
    '081377889900',
    'calon.mitra@hifara.id',
    '/images/drivers/doc-ktp-sample.svg',
    'PT Sumatera Executive Rent',
    'PT',
    'Jl. Ringroad Gagak Hitam No. 21, Medan Sunggal',
    'Medan',
    'Mengajukan kemitraan R2R untuk penyediaan unit tamu korporat dan wedding.',
    'pending',
    7,
    '',
    now(),
    now()
  )
  ON CONFLICT (user_id) DO NOTHING;

  -- =========================================================
  -- 3. CONTOH DATA TRANSAKSI & TAGIHAN R2R (Paid, Overdue, Pending)
  -- =========================================================
  SELECT id, name INTO v_fleet_1, v_fleet_1_name
  FROM public.fleet WHERE active = true ORDER BY created_at ASC LIMIT 1;

  SELECT id, name INTO v_fleet_2, v_fleet_2_name
  FROM public.fleet WHERE active = true ORDER BY created_at DESC LIMIT 1;

  SELECT id, name INTO v_pkg_id, v_pkg_name
  FROM public.packages WHERE active = true ORDER BY created_at ASC LIMIT 1;

  IF v_fleet_1 IS NOT NULL AND v_pkg_id IS NOT NULL THEN
    -- A) Transaksi 1: PAID (Lunas & Tervalidasi)
    INSERT INTO public.bookings (
      code, customer_id, partner_id, due_date,
      guest_name, guest_phone, guest_email,
      fleet_id, package_id, start_at, end_at,
      destination, pickup, passengers, notes,
      snapshot, total, dp, status
    ) VALUES (
      'HFR-R2R-DEMO1',
      v_uid_active,
      v_partner_active_id,
      (CURRENT_DATE - INTERVAL '5 days')::date,
      'Rizal Pratama',
      '6281260001122',
      'mitra.r2r@hifara.id',
      v_fleet_1,
      v_pkg_id,
      now() - INTERVAL '14 days',
      now() - INTERVAL '12 days',
      'Operasional Tamu Bisnis',
      'Jl. Gatot Subroto No. 88, Sei Sikambing',
      5,
      'Jenis Kebutuhan: Rental to Rental (R2R) | Nama Bisnis: CV Nusantara Trans | Booking R2R contoh lunas.',
      jsonb_build_object(
        'fleet', v_fleet_1_name,
        'package', v_pkg_name,
        'days', 2,
        'r2r_partner', true,
        'partner_id', v_partner_active_id,
        'partner_company', 'CV Nusantara Trans',
        'due_date', to_char(CURRENT_DATE - INTERVAL '5 days', 'YYYY-MM-DD'),
        'guest_name', 'Rizal Pratama',
        'guest_phone', '081260001122',
        'guest_email', 'mitra.r2r@hifara.id',
        'guest_address', 'Jl. Gatot Subroto No. 88, Sei Sikambing, Medan'
      ),
      3000000,
      900000,
      'selesai'
    )
    ON CONFLICT (code) DO NOTHING;

    SELECT id INTO v_booking_paid_id FROM public.bookings WHERE code = 'HFR-R2R-DEMO1' LIMIT 1;

    IF v_booking_paid_id IS NOT NULL THEN
      INSERT INTO public.r2r_payments (
        id, partner_id, user_id, booking_id, booking_code,
        amount, proof_url, payment_date, note,
        status, validated_at, validation_note
      ) VALUES (
        'r2rpay-seed-01',
        v_partner_active_id,
        v_uid_active,
        v_booking_paid_id,
        'HFR-R2R-DEMO1',
        3000000,
        '/images/drivers/doc-sim-sample.svg',
        (CURRENT_DATE - INTERVAL '6 days')::date,
        'Transfer pelunasan BCA a.n. CV Nusantara Trans',
        'paid',
        now() - INTERVAL '6 days',
        'Mutasi lunas diterima di rekening PT HIFARA GROUP.'
      )
      ON CONFLICT (id) DO NOTHING;
    END IF;

    -- B) Transaksi 2: OVERDUE (Melewati Jatuh Tempo - untuk uji Upload Bukti & Tagih WA)
    INSERT INTO public.bookings (
      code, customer_id, partner_id, due_date,
      guest_name, guest_phone, guest_email,
      fleet_id, package_id, start_at, end_at,
      destination, pickup, passengers, notes,
      snapshot, total, dp, status
    ) VALUES (
      'HFR-R2R-DEMO2',
      v_uid_active,
      v_partner_active_id,
      (CURRENT_DATE - INTERVAL '2 days')::date,
      'Rizal Pratama',
      '6281260001122',
      'mitra.r2r@hifara.id',
      COALESCE(v_fleet_2, v_fleet_1),
      v_pkg_id,
      now() - INTERVAL '1 day',
      now() + INTERVAL '1 day',
      'Bandara Kualanamu & City Tour',
      'Jl. Gatot Subroto No. 88, Sei Sikambing',
      6,
      'Jenis Kebutuhan: Rental to Rental (R2R) | Nama Bisnis: CV Nusantara Trans | Unit sedang aktif berjalan.',
      jsonb_build_object(
        'fleet', COALESCE(v_fleet_2_name, v_fleet_1_name),
        'package', v_pkg_name,
        'days', 2,
        'r2r_partner', true,
        'partner_id', v_partner_active_id,
        'partner_company', 'CV Nusantara Trans',
        'due_date', to_char(CURRENT_DATE - INTERVAL '2 days', 'YYYY-MM-DD'),
        'guest_name', 'Rizal Pratama',
        'guest_phone', '081260001122',
        'guest_email', 'mitra.r2r@hifara.id',
        'guest_address', 'Jl. Gatot Subroto No. 88, Sei Sikambing, Medan'
      ),
      2500000,
      750000,
      'berlangsung'
    )
    ON CONFLICT (code) DO NOTHING;

    -- C) Transaksi 3: PENDING (Terjadwal & Belum Jatuh Tempo)
    INSERT INTO public.bookings (
      code, customer_id, partner_id, due_date,
      guest_name, guest_phone, guest_email,
      fleet_id, package_id, start_at, end_at,
      destination, pickup, passengers, notes,
      snapshot, total, dp, status
    ) VALUES (
      'HFR-R2R-DEMO3',
      v_uid_active,
      v_partner_active_id,
      (CURRENT_DATE + INTERVAL '10 days')::date,
      'Rizal Pratama',
      '6281260001122',
      'mitra.r2r@hifara.id',
      v_fleet_1,
      v_pkg_id,
      now() + INTERVAL '3 days',
      now() + INTERVAL '4 days',
      'Agenda Korporat Luar Kota',
      'Jl. Gatot Subroto No. 88, Sei Sikambing',
      4,
      'Jenis Kebutuhan: Rental to Rental (R2R) | Nama Bisnis: CV Nusantara Trans | Jadwal mendatang.',
      jsonb_build_object(
        'fleet', v_fleet_1_name,
        'package', v_pkg_name,
        'days', 1,
        'r2r_partner', true,
        'partner_id', v_partner_active_id,
        'partner_company', 'CV Nusantara Trans',
        'due_date', to_char(CURRENT_DATE + INTERVAL '10 days', 'YYYY-MM-DD'),
        'guest_name', 'Rizal Pratama',
        'guest_phone', '081260001122',
        'guest_email', 'mitra.r2r@hifara.id',
        'guest_address', 'Jl. Gatot Subroto No. 88, Sei Sikambing, Medan'
      ),
      1800000,
      540000,
      'terkonfirmasi'
    )
    ON CONFLICT (code) DO NOTHING;
  END IF;
END $$;
