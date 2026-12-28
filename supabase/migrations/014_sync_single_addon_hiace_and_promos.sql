-- 014_sync_single_addon_hiace_and_promos.sql
-- 1. Update Hiace Premio capacity to 14 (supports 9 Seat & 14 Seat configurations)
UPDATE public.fleet
SET
  capacity = 14,
  description = 'Toyota Hiace Premio dengan pilihan konfigurasi 9 Seat VIP & 14 Seat yang lega dan nyaman untuk rombongan eksekutif, keluarga, maupun perjalanan wisata.'
WHERE lower(slug) = 'hiace-premio' OR lower(name) LIKE '%hiace premio%';

-- 1b. Update Mercedes-Benz catalog visual to flagship W223 S-Class best front-3/4 angle
UPDATE public.fleet
SET image_url = '/images/mercedes-benz-sclass.jpg'
WHERE lower(slug) = 'mercedes-benz' OR lower(name) LIKE '%mercedes%' OR lower(name) LIKE '%marcedes%';

-- 2. Consolidate addons to 1 unified service: Foto, Video, dan Drone
INSERT INTO public.addons (id, name, description, price, active)
VALUES (
  '30000000-0000-4000-8000-000000000001',
  'Foto, Video, dan Drone',
  'Satu layanan dokumentasi lengkap bersama tim kreatif profesional (Fotografer, Videografer Cinematik & Pilot Aerial Drone 4K) untuk mengabadikan perjalanan, acara bisnis, maupun wedding Anda.',
  4500000,
  true
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  active = EXCLUDED.active;

DELETE FROM public.addons
WHERE id <> '30000000-0000-4000-8000-000000000001';

-- 3. Seed 3 initial Promo Campaigns (1 active in Hero Highlight by default)
INSERT INTO public.content (slug, title, image_url, published, body)
VALUES
  (
    'promo-vip-exclusive',
    'Promo Spesial Perjalanan VIP & Corporate',
    '/images/promo/promo-vip-campaign.jpg',
    true,
    '{"badge":"PROMO TERSEDIA","discountLabel":"Hemat hingga 15%","subtitle":"Nikmati tarif spesial untuk pemesanan multi-hari Alphard / Vellfire, Mercedes-Benz, dan Hiace Premio lengkap dengan driver profesional.","description":"Rencanakan perjalanan bisnis, kunjungan tamu VIP, maupun liburan keluarga dengan standar kenyamanan kelas utama. Pesan minimal 2 hari pemakaian dan dapatkan potongan harga spesial serta prioritas pilihan unit terbaru.","promoCode":"HIFARAVIP15","validUntil":"2027-03-31","ctaLabel":"Klaim Promo via WA","waMessage":"Halo Admin HIFARA, saya ingin klaim *Promo Spesial Perjalanan VIP & Corporate (Kode: HIFARAVIP15)*. Mohon info detail ketersediaan unit dan tarif promonya.","terms":["Berlaku untuk pemesanan minimal 2 hari pemakaian unit kendaraan.","Tersedia untuk seluruh armada Alphard / Vellfire, Mercedes-Benz, Innova, dan Hiace Premio.","Reservasi dilakukan maksimal H-3 sebelum tanggal pemakaian.","Tidak dapat digabungkan dengan promo potongan harga lainnya."],"showInHero":true,"sortOrder":1}'
  ),
  (
    'promo-wedding-luxury',
    'Paket Luxury Wedding Car + Bonus Dekorasi Elegan',
    '/images/promo/promo-wedding-bundle.jpg',
    true,
    '{"badge":"EDISI WEDDING","discountLabel":"Free Basic Floral Decor","subtitle":"Tampil berkesan di hari istimewa dengan Mercedes-Benz atau Alphard / Vellfire berhiasan wedding car elegan & chauffeur berseragam formal.","description":"Khusus untuk momen pernikahan Anda, HIFARA menghadirkan penawaran spesial Luxury Wedding Car lengkap dengan bonus dekorasi bunga elegan, driver berjas rapi, serta opsi penambahan dokumentasi Foto, Video, dan Drone dalam satu paket praktis.","promoCode":"WEDDINGHIFARA","validUntil":"2027-06-30","ctaLabel":"Tanya Promo Wedding","waMessage":"Halo Admin HIFARA, saya tertarik dengan *Promo Luxury Wedding Car + Bonus Dekorasi (Kode: WEDDINGHIFARA)*. Mohon informasi jadwal dan penawarannya.","terms":["Berlaku untuk pemesanan unit Mercedes-Benz atau Alphard / Vellfire.","Sudah termasuk driver berseragam formal & koordinasi jadwal bersama tim WO.","Bonus dekorasi standar tersedia untuk konfirmasi DP minimal H-7 acara."],"showInHero":false,"sortOrder":2}'
  ),
  (
    'promo-wisata-eksklusif',
    'Promo Paket Wisata Eksklusif & Rombongan Hiace Premio',
    '/images/promo/promo-group-tour.jpg',
    true,
    '{"badge":"BEST VALUE TOUR","discountLabel":"Special Group Rate","subtitle":"Liburan keluarga besar, corporate outing, dan private tour makin hemat dengan armada Hiace Premio (9 Seat & 14 Seat) yang lega dan nyaman.","description":"Bepergian bersama keluarga maupun rombongan kantor kini lebih efisien dan menyenangkan. Dapatkan tarif khusus perjalanan wisata multi-hari dengan unit Hiace Premio bersih terawat, kabin luas, serta driver berpengalaman.","promoCode":"TOURHIFARA","validUntil":"2027-06-30","ctaLabel":"Ambil Promo Wisata","waMessage":"Halo Admin HIFARA, saya ingin menanyakan *Promo Paket Wisata Eksklusif Hiace Premio (Kode: TOURHIFARA)*. Mohon info ketersediaan dan estimasi biayanya.","terms":["Berlaku untuk paket wisata minimal 2 hari dengan armada Hiace Premio 9 Seat atau 14 Seat.","Tersedia opsi bundling dokumentasi Foto, Video, dan Drone dengan harga spesial.","Jadwal rute fleksibel menyesuaikan rencana perjalanan rombongan Anda."],"showInHero":false,"sortOrder":3}'
  )
ON CONFLICT (slug) DO NOTHING;
