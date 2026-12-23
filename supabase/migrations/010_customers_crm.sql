-- =========================================================
-- 010_customers_crm.sql
-- Database Pelanggan & Mitra (Non-User, Company, Mitra R2R)
-- =========================================================

CREATE TABLE IF NOT EXISTS public.crm_customers (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  company_name TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Pribadi'
    CHECK (category IN ('Pribadi', 'Perusahaan', 'Mitra R2R')),
  phone TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_crm_customers_category
  ON public.crm_customers (category, updated_at DESC);

ALTER TABLE public.crm_customers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins manage crm_customers" ON public.crm_customers;
CREATE POLICY "Admins manage crm_customers"
  ON public.crm_customers
  FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());
