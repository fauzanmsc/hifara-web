-- =========================================================
-- 012_cleanup_legacy_fleet.sql
-- Hapus 5 unit armada lama & sisakan hanya 4 unit terbaru:
-- 1. Hiace Premio (hiace-premio)
-- 2. Alphard / Vellfire (alphard-vellfire)
-- 3. Innova Reborn / Zenix (innova-reborn-zenix)
-- 4. Mercedes-Benz (mercedes-benz)
-- =========================================================

DO $$
DECLARE
  v_hiace_id uuid;
  v_alphard_id uuid;
BEGIN
  SELECT id INTO v_hiace_id FROM public.fleet WHERE slug = 'hiace-premio' LIMIT 1;
  SELECT id INTO v_alphard_id FROM public.fleet WHERE slug = 'alphard-vellfire' LIMIT 1;

  -- Remap historical bookings & slots referencing legacy Alphard units
  IF v_alphard_id IS NOT NULL THEN
    UPDATE public.bookings
    SET fleet_id = v_alphard_id
    WHERE fleet_id IN (
      SELECT id FROM public.fleet
      WHERE slug IN ('toyota-alphard-hev-executive', 'toyota-alphard-pearl-vip')
    );

    UPDATE public.slots
    SET fleet_id = v_alphard_id
    WHERE fleet_id IN (
      SELECT id FROM public.fleet
      WHERE slug IN ('toyota-alphard-hev-executive', 'toyota-alphard-pearl-vip')
    );
  END IF;

  -- Remap historical bookings & slots referencing legacy Hiace units
  IF v_hiace_id IS NOT NULL THEN
    UPDATE public.bookings
    SET fleet_id = v_hiace_id
    WHERE fleet_id IN (
      SELECT id FROM public.fleet
      WHERE slug IN ('toyota-hiace-premio-executive-12', 'toyota-hiace-premio-luxury-vip', 'hiace')
    );

    UPDATE public.slots
    SET fleet_id = v_hiace_id
    WHERE fleet_id IN (
      SELECT id FROM public.fleet
      WHERE slug IN ('toyota-hiace-premio-executive-12', 'toyota-hiace-premio-luxury-vip', 'hiace')
    );
  END IF;

  -- Delete the 5 legacy fleet records permanently
  DELETE FROM public.fleet
  WHERE slug IN (
    'toyota-hiace-premio-executive-12',
    'toyota-alphard-hev-executive',
    'toyota-hiace-premio-luxury-vip',
    'toyota-alphard-pearl-vip',
    'hiace'
  );
END $$;
