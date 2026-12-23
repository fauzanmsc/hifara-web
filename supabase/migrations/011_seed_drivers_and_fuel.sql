-- =========================================================
-- 011_seed_drivers_and_fuel.sql
-- Seed 5 Data Driver HIFARA + 3 Data Kelola BBM + Lampiran
-- =========================================================

INSERT INTO public.drivers (id, full_name, phone, address, photo_url, ktp_url, sim_url, sim_expires_at, notes)
VALUES
  ('10000000-0000-4000-8000-000000000001', 'Budi Santoso', '0812-6101-4421', 'Jl. Karya Wisata No. 24, Medan Johor', '/images/drivers/driver-1.jpg', '/images/drivers/doc-ktp-sample.svg', '/images/drivers/doc-sim-sample.svg', '2028-08-14', 'Spesialis VVIP Alphard / Vellfire & Protokoler Bandara KNO'),
  ('10000000-0000-4000-8000-000000000002', 'Hendra Wijaya', '0813-7022-8815', 'Jl. Ringroad Gagak Hitam Blok C-12, Medan Sunggal', '/images/drivers/driver-2.jpg', '/images/drivers/doc-ktp-sample.svg', '/images/drivers/doc-sim-sample.svg', '2027-11-20', 'Spesialis Hiace Premio rombongan korporat & wisata Danau Toba'),
  ('10000000-0000-4000-8000-000000000003', 'Dedi Kurniawan', '0852-9710-3349', 'Jl. Sisingamangaraja Km 6,5 No. 18, Medan Amplas', '/images/drivers/driver-3.jpg', '/images/drivers/doc-ktp-sample.svg', '/images/drivers/doc-sim-sample.svg', '2027-01-12', 'Spesialis Innova Reborn / Zenix & perjalanan dinas luar kota'),
  ('10000000-0000-4000-8000-000000000004', 'Rizky Pratama', '0811-6450-9102', 'Jl. Setia Budi Pasar II No. 9, Medan Selayang', '/images/drivers/driver-4.jpg', '/images/drivers/doc-ktp-sample.svg', '/images/drivers/doc-sim-sample.svg', '2028-04-05', 'Spesialis Mercedes-Benz VIP, direksi & wedding car'),
  ('10000000-0000-4000-8000-000000000005', 'Agus Salim Harahap', '0821-6844-5520', 'Jl. Marelan Raya Pasar III No. 41, Medan Marelan', '/images/drivers/driver-5.jpg', '/images/drivers/doc-ktp-sample.svg', '/images/drivers/doc-sim-sample.svg', '2026-11-30', 'Spesialis Hiace Premio & rute Berastagi / Samosir')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.fuel_expenses (id, expense_date, driver_id, driver_name, vehicle_name, booking_code, amount, payment_status, completion_status, receipt_url, receipt_uploaded_at, notes)
VALUES
  ('20000000-0000-4000-8000-000000000001', '2026-12-22', '10000000-0000-4000-8000-000000000001', 'Budi Santoso', 'Alphard / Vellfire', 'HFR-XII-26-001', 450000, 'terbayar', 'selesai', '/images/receipts/nota-bbm-1.svg', '2026-12-22T09:10:00+07:00', 'SPBU 14.201.104 Jl. Sudirman Medan · Pertamax Turbo 30L (BK 1688 HF)'),
  ('20000000-0000-4000-8000-000000000002', '2026-12-21', '10000000-0000-4000-8000-000000000002', 'Hendra Wijaya', 'Hiace Premio', 'HFR-XII-26-002', 650000, 'terbayar', 'selesai', '/images/receipts/nota-bbm-2.svg', '2026-12-21T12:00:00+07:00', 'SPBU 14.206.188 Rest Area Tol Tebing Tinggi · Pertamina Dex 43,3L (Trip Danau Toba)'),
  ('20000000-0000-4000-8000-000000000003', '2026-12-20', '10000000-0000-4000-8000-000000000003', 'Dedi Kurniawan', 'Innova Reborn / Zenix', 'HFR-B02331DC', 350000, 'terbayar', 'selesai', '/images/receipts/nota-bbm-3.svg', '2026-12-20T16:40:00+07:00', 'SPBU 14.205.132 Arteri Bandara Kualanamu · Dexlite 25L (Antar-Jemput KNO)')
ON CONFLICT (id) DO NOTHING;

-- Bersihkan fallback slug lama jika sempat terbuat sebelum UUID diperbaiki
DELETE FROM public.content
WHERE slug LIKE 'ops-driver-drv-seed-%'
   OR slug LIKE 'ops-fuel-fuel-seed-%';
