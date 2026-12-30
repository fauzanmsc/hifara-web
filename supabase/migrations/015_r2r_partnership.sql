-- =========================================================
-- 015_r2r_partnership.sql
-- Kemitraan R2R (Rental to Rental):
--   HIFARA (Penyedia Unit) <-> Mitra R2R (Pemesan Unit)
--   (Customer akhir milik Mitra berada di luar ruang lingkup sistem)
-- =========================================================

-- 1. Tabel Mitra R2R (Pengajuan, Approval Admin & Profil Usaha)
CREATE TABLE IF NOT EXISTS public.r2r_partners (
  id TEXT PRIMARY KEY,
  user_id UUID UNIQUE NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  pic_name TEXT NOT NULL,
  pic_position TEXT NOT NULL DEFAULT 'Owner / PIC',
  pic_phone TEXT NOT NULL,
  pic_email TEXT NOT NULL DEFAULT '',
  ktp_url TEXT NOT NULL DEFAULT '',
  company_name TEXT NOT NULL,
  business_type TEXT NOT NULL DEFAULT 'CV'
    CHECK (business_type IN ('Perorangan', 'CV', 'PT', 'Usaha Rental')),
  office_address TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'approved', 'rejected', 'suspended')),
  payment_term_days INT NOT NULL DEFAULT 7 CHECK (payment_term_days >= 0 AND payment_term_days <= 90),
  approval_note TEXT NOT NULL DEFAULT '',
  approved_by UUID REFERENCES public.profiles(id),
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_r2r_partners_status
  ON public.r2r_partners (status, updated_at DESC);

-- 2. Penanda Ringan pada Tabel Bookings (Mitra R2R & Jatuh Tempo Pembayaran)
ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS partner_id TEXT REFERENCES public.r2r_partners(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS due_date DATE;

CREATE INDEX IF NOT EXISTS idx_bookings_partner_id
  ON public.bookings (partner_id, created_at DESC)
  WHERE partner_id IS NOT NULL;

-- 3. Tabel Pembayaran Tagihan Mitra R2R (Upload Bukti Wajib & Validasi Admin)
CREATE TABLE IF NOT EXISTS public.r2r_payments (
  id TEXT PRIMARY KEY,
  partner_id TEXT NOT NULL REFERENCES public.r2r_partners(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  booking_id UUID REFERENCES public.bookings(id) ON DELETE SET NULL,
  booking_code TEXT NOT NULL,
  amount BIGINT NOT NULL CHECK (amount > 0),
  proof_url TEXT NOT NULL CHECK (length(trim(proof_url)) > 0),
  payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
  note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'menunggu_validasi'
    CHECK (status IN ('menunggu_validasi', 'paid', 'ditolak')),
  validated_by UUID REFERENCES public.profiles(id),
  validated_at TIMESTAMPTZ,
  validation_note TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_r2r_payments_partner
  ON public.r2r_payments (partner_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_r2r_payments_status
  ON public.r2r_payments (status, created_at DESC);

-- 4. Row Level Security (RLS)
ALTER TABLE public.r2r_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.r2r_payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Partners read own r2r profile" ON public.r2r_partners;
CREATE POLICY "Partners read own r2r profile"
  ON public.r2r_partners
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "Users insert own r2r application" ON public.r2r_partners;
CREATE POLICY "Users insert own r2r application"
  ON public.r2r_partners
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid() AND status = 'pending');

DROP POLICY IF EXISTS "Partners update own pending or rejected application" ON public.r2r_partners;
CREATE POLICY "Partners update own pending or rejected application"
  ON public.r2r_partners
  FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid() AND status IN ('pending', 'rejected'))
  WITH CHECK (user_id = auth.uid() AND status = 'pending');

DROP POLICY IF EXISTS "Admins manage all r2r_partners" ON public.r2r_partners;
CREATE POLICY "Admins manage all r2r_partners"
  ON public.r2r_partners
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Partners read own r2r payments" ON public.r2r_payments;
CREATE POLICY "Partners read own r2r payments"
  ON public.r2r_payments
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "Approved partners submit r2r payments" ON public.r2r_payments;
CREATE POLICY "Approved partners submit r2r payments"
  ON public.r2r_payments
  FOR INSERT
  TO authenticated
  WITH CHECK (
    user_id = auth.uid()
    AND status = 'menunggu_validasi'
    AND EXISTS (
      SELECT 1 FROM public.r2r_partners p
      WHERE p.id = partner_id AND p.user_id = auth.uid() AND p.status = 'approved'
    )
  );

DROP POLICY IF EXISTS "Admins manage all r2r_payments" ON public.r2r_payments;
CREATE POLICY "Admins manage all r2r_payments"
  ON public.r2r_payments
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());
