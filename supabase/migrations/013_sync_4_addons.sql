-- =========================================================
-- 013_sync_4_addons.sql
-- Sinkronisasi Database Layanan Tambahan (Hanya 4 Layanan Resmi)
-- 1. Fotografi Profesional
-- 2. Videografi Cinematik & Reels
-- 3. Aerial Drone 4K
-- 4. All-In Dokumentasi (Foto + Video + Drone)
-- =========================================================

ALTER TABLE public.addons
  ADD COLUMN IF NOT EXISTS image_url TEXT NOT NULL DEFAULT '';

INSERT INTO public.addons (id, name, description, price, active, image_url)
VALUES
  (
    '30000000-0000-4000-8000-000000000001',
    'Fotografi Profesional',
    'Fotografer profesional mendampingi perjalanan bisnis, gathering kantor, wedding convoy, maupun wisata Danau Toba & Berastagi.',
    1500000,
    true,
    '/images/addons/fotografi-profesional.jpg'
  ),
  (
    '30000000-0000-4000-8000-000000000002',
    'Videografi Cinematik & Reels',
    'Rekam momen terbaik rombongan atau acara korporat Anda menjadi film pendek berkelas sinematik dan konten Reels/TikTok siap tayang.',
    2000000,
    true,
    '/images/addons/videografi-cinematik-reels.jpg'
  ),
  (
    '30000000-0000-4000-8000-000000000003',
    'Aerial Drone 4K',
    'Pengambilan sudut pandang udara yang dramatis untuk wisata alam Danau Toba, Berastagi, konvoi armada VIP, hingga dokumentasi proyek lapangan.',
    1750000,
    true,
    '/images/addons/aerial-drone-4k.jpg'
  ),
  (
    '30000000-0000-4000-8000-000000000004',
    'All-In Dokumentasi (Foto + Video + Drone)',
    'Paket lengkap 1 tim kreatif (Fotografer + Videografer + Pilot Drone) untuk acara korporat, family trip VIP, atau dokumentasi wedding eksklusif.',
    4500000,
    true,
    '/images/addons/all-in-dokumentasi.jpg'
  )
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  active = EXCLUDED.active,
  image_url = EXCLUDED.image_url;

-- Hapus layanan tambahan lama di luar 4 layanan resmi
DELETE FROM public.addons
WHERE id NOT IN (
  '30000000-0000-4000-8000-000000000001',
  '30000000-0000-4000-8000-000000000002',
  '30000000-0000-4000-8000-000000000003',
  '30000000-0000-4000-8000-000000000004'
);
