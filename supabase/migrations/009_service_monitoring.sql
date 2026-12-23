-- =========================================================
-- 009_service_monitoring.sql
-- Monitoring Layanan & Penugasan Unit + Driver (Dispatch)
-- =========================================================

CREATE TABLE IF NOT EXISTS public.service_dispatches (
  booking_code TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'menunggu_penugasan'
    CHECK (status IN ('menunggu_penugasan', 'siap_jalan', 'penjemputan', 'berlangsung', 'selesai', 'dibatalkan')),
  units JSONB NOT NULL DEFAULT '[]'::jsonb,
  pickup_time TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_service_dispatches_status
  ON public.service_dispatches (status, updated_at DESC);

ALTER TABLE public.service_dispatches ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins manage service_dispatches" ON public.service_dispatches;
CREATE POLICY "Admins manage service_dispatches"
  ON public.service_dispatches
  FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Customers read own booking dispatches" ON public.service_dispatches;
CREATE POLICY "Customers read own booking dispatches"
  ON public.service_dispatches
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.bookings b
      WHERE b.code = service_dispatches.booking_code
        AND b.customer_id = auth.uid()
    )
  );
