-- DATA KATALOG & CMS DINAMIS HIFARA MEDAN (PT. Hilya Fatiyah Rachmat).
-- Jalankan setelah 001_initial.sql, 002_admin_no_mfa.sql, dan 003_dynamic_cms_and_profile.sql.

insert into public.fleet(slug, name, capacity, description, image_url, active) values
('toyota-alphard-hev-executive', 'Toyota Alphard HEV Executive Lounge', 6, 'Flagship VIP Chauffeur MPV Medan & Kualanamu dengan kursi Ottoman elektrik, kabin hybrid ultra-senyap, tirai privasi, dan pengemudi berseragam.', '/images/alphard-executive.jpg', true),
('toyota-hiace-premio-luxury-vip', 'Toyota Hiace Premio Luxury VIP (9 Seat)', 9, 'Kabin custom 9 kursi Captain Seat kulit premium, lantai kayu yacht-style, ambient LED, Smart TV & karaoke untuk rombongan Medan, Berastagi & Danau Toba.', '/images/hiace-premio-vip.jpg', true),
('toyota-alphard-pearl-vip', 'Toyota Alphard 2.5 G Pearl Edition', 6, 'Eksterior Pearl White elegan dengan pintu geser elektrik dan captain seat mewah. Favorit untuk wedding car Medan, keluarga premium, dan transfer Kualanamu.', '/images/alphard-pearl.jpg', true),
('toyota-hiace-premio-executive-12', 'Toyota Hiace Premio Executive (12 Seat)', 12, 'Armada rombongan 12 penumpang berdesain semi-bonnet senyap, AC ducting merata, dan bagasi luas untuk perjalanan bisnis, gathering kantor, maupun wisata Sumut.', '/images/hiace-executive.jpg', true)
on conflict (slug) do update set
  name = excluded.name,
  capacity = excluded.capacity,
  description = excluded.description,
  image_url = excluded.image_url,
  active = excluded.active;

insert into public.packages(slug, name, description, price, active, quote_only) values
('executive-full-day-chauffeur', 'Executive Full Day Medan', 'Sewa kendaraan premium per 24 jam lengkap dengan chauffeur berseragam untuk mobilitas harian, rapat lintas lokasi, dan agenda keluarga di Kota Medan.', 1850000, true, false),
('vip-airport-transfer', 'VIP Bandara Kualanamu (KNO)', 'Penjemputan dan pengantaran Bandara Internasional Kualanamu dengan flight tracking otomatis dan sambutan chauffeur profesional.', 1250000, true, false),
('luxury-wedding-event', 'Luxury Wedding Car Medan', 'Paket mobil pengantin Alphard bersih mengilap dengan chauffeur formal siap siaga penuh dan koordinasi langsung bersama Wedding Organizer.', 3800000, true, false),
('corporate-overland-charter', 'Overland Danau Toba & Korporat', 'Penawaran khusus untuk wisata Berastagi–Danau Toba–Samosir, perjalanan dinas multi-hari, konferensi, maupun kontrak perusahaan.', 0, true, true)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  price = excluded.price,
  active = excluded.active,
  quote_only = excluded.quote_only;

insert into public.addons(name, description, price, active) values
('Fotografi Perjalanan & Event', 'Dokumentasi 80–150 foto resolusi tinggi hasil color-grading sepanjang perjalanan atau acara di Medan & Sumut.', 750000, true),
('Videografi Sinematik & Reels', 'Video highlight 1–3 menit Full HD/4K dan format vertikal 9:16 siap unggah untuk corporate event atau wisata.', 1250000, true),
('Aerial Drone 4K Cinematography', 'Pengambilan gambar udara dramatis oleh pilot berpengalaman untuk Danau Toba, Berastagi & konvoi VIP.', 1000000, true),
('All-In Dokumentasi (Foto + Video + Drone)', 'Tim lengkap fotografer, videografer & pilot drone + same-day teaser 30 detik.', 2650000, true);

update public.settings
set
  phone = '6281242099798',
  email = 'concierge@hifara.id',
  address = 'Medan Kota, Sumatera Utara — Melayani Bandara Kualanamu (KNO), Berastagi, Danau Toba & Seluruh Sumut',
  booking_enabled = true,
  bank_details = 'PT. Hilya Fatiyah Rachmat (Medan) — Sesuaikan nomor rekening resmi perusahaan di menu Admin > Pengaturan Bisnis sebelum menerima transfer nyata.'
where id = 'main';

insert into public.content(slug, title, body, image_url, published) values
('tentang-kami', 'Tentang HIFARA Medan', 'PT. Hilya Fatiyah Rachmat (HIFARA) berbasis di Kota Medan menghadirkan standar baru layanan transportasi premium dan chauffeur profesional di Sumatera Utara. Dengan armada pilihan Toyota Alphard dan Toyota Hiace Premio yang terawat ketat di bengkel resmi, kami melayani transfer Bandara Kualanamu (KNO), perjalanan direksi, acara pernikahan, korporat, hingga wisata Berastagi & Danau Toba.', '/images/chauffeur-corporate.jpg', true),
('syarat-ketentuan', 'Syarat dan Ketentuan', '1. Seluruh armada HIFARA Medan disewakan bersama pengemudi profesional (chauffeur-driven).\n2. Tarif paket tetap dihitung per kelipatan 24 jam, ditambah layanan tambahan bila dipilih.\n3. Slot kendaraan dikunci setelah DP terverifikasi oleh tim admin HIFARA.\n4. Perubahan rute atau perpanjangan waktu harap dikoordinasikan melalui portal akun atau concierge WhatsApp.', null, true),
('kebijakan-privasi', 'Kebijakan Privasi', 'PT. Hilya Fatiyah Rachmat menjaga kerahasiaan data pribadi, rute perjalanan, dan bukti transaksi pelanggan. Bukti transfer disimpan privat dan hanya diakses pemilik transaksi serta admin.', null, true),
('kebijakan-pembatalan', 'Kebijakan Pembatalan', 'Permintaan pembatalan dapat diajukan melalui Portal Pelanggan (/akun). Tim operasional Medan akan meninjau jadwal serta memproses pelepasan slot atau pencatatan pengembalian dana sesuai ketentuan.', null, true),
('galeri-alphard-porte-cochere', 'Penjemputan VIP Hotel & Kualanamu', 'Armada Toyota Alphard HEV Executive Lounge siap menyambut tamu korporat dan direksi di Medan.', '/images/hero-alphard.jpg', true),
('galeri-kabin-alphard-ottoman', 'Kabin Ottoman Executive Lounge', 'Suasana kabin senyap berlapis kulit premium dan pencahayaan ambient champagne.', '/images/alphard-interior.jpg', true),
('galeri-hiace-premio-vip', 'Hiace Premio Luxury 9 Captain Seat', 'Kabin custom 9 kursi captain seat dengan lantai kayu mewah dan Smart TV untuk wisata Danau Toba.', '/images/hiace-interior.jpg', true),
('galeri-chauffeur-hospitality', 'Standar Hospitality Chauffeur HIFARA', 'Pengemudi HIFARA Medan melewati kurasi etika layanan, pemahaman rute Sumut, dan seragam formal.', '/images/chauffeur-corporate.jpg', true),
('faq-reservasi-medan', 'Bagaimana cara memesan Alphard atau Hiace Premio di HIFARA Medan?', 'Pilih tanggal mulai, selesai, dan jumlah penumpang pada menu Cek Jadwal atau halaman Reservasi. Sistem menampilkan armada tersedia secara real-time, lalu masuk untuk mengajukan booking dan mengunggah bukti DP.', null, true),
('faq-area-layanan', 'Area mana saja yang dilayani HIFARA dari Medan?', 'Kami melayani dalam kota Medan, Bandara Internasional Kualanamu (KNO), Binjai, Deli Serdang, Berastagi, Danau Toba, Parapat, Samosir, Tebing Tinggi, Pematangsiantar, dan seluruh Sumatera Utara.', null, true),
('testimoni-hendra', 'Ir. Hendra Wijaya | Direktur Operasional · Medan Kota', 'Penjemputan direksi kami dari Bandara Kualanamu ke hotel di Medan berjalan sangat mulus. Alphard Executive-nya sangat senyap, harum, dan chauffeur tiba 30 menit lebih awal.', '/images/avatar-client-1.jpg', true),
('testimoni-nadia', 'dr. Nadia Kusuma, Sp.A | Dokter Spesialis · Medan Johor', 'Keluarga besar kami menyewa Hiace Premio Luxury 9 Seat ke Berastagi dan Danau Toba. Orang tua sangat nyaman dengan captain seat dan hiburannya—serasa kelas bisnis.', '/images/avatar-client-2.jpg', true),
('testimoni-rizky', 'Rizky Pratama | Corporate Event Lead · Sumatera Utara', 'Tim kami memesan 2 unit Alphard dan 1 Hiace lengkap dengan dokumentasi drone untuk corporate gathering. Koordinasi admin Medan responsif dan tagihannya rapi.', '/images/avatar-client-3.jpg', true),
('mitra-kualanamu', 'Kualanamu Executive Transfer', 'Aviation Hospitality', null, true),
('mitra-medan-hotel', 'Medan Grand Hotel Network', '5-Star Hospitality', null, true),
('mitra-sumatera-energy', 'Sumatera Energy Corp', 'Corporate Mobility', null, true),
('mitra-toba-resort', 'Toba Heritage Resort', 'Luxury Tourism', null, true)
on conflict (slug) do update set
  title = excluded.title,
  body = excluded.body,
  image_url = excluded.image_url,
  published = excluded.published;
