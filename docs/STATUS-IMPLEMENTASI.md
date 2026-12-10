# Status implementasi terhadap PRD v2.0

## Baseline source code (belum diuji runtime)

| Area | Cakupan |
|---|---|
| Publik | Seluruh rute utama PRD: beranda, profil, armada dan detail, paket dan detail, dokumentasi, perusahaan, galeri, FAQ, kontak, legal, reservasi, tracking melalui login, daftar/masuk/reset/verifikasi |
| Pelanggan | Ringkasan, reservasi dan detail, penawaran, pembayaran, notifikasi, profil, bantuan, dokumen cetak |
| Admin | Ringkasan, reservasi/detail dan input offline untuk akun yang telah terdaftar, agenda, armada, kru, perawatan, paket, tambahan, pelanggan, penawaran, pembayaran, invoice cetak, refund tercatat, laporan sederhana, CMS, media, pengaturan, pengguna baca-saja, audit |
| Database | PostgreSQL schema, grants, RLS, RPC transaksional, exclusion constraints, expiry hold saat operasi, audit, bucket bukti privat dan media publik |
| Auth | Supabase email/password, verifikasi, reset, SSR cookies, pelanggan/admin, TOTP admin wajib dengan AAL2 |
| Deployment | Next.js + CSS kustom, GitHub Actions, Vercel, env example, seed terpisah, panduan |

## Penyederhanaan dan pekerjaan berikutnya (bukan fitur yang telah selesai)

- UI menggunakan CSS custom tanpa Tailwind/shadcn/Recharts; tipografi sistem, grafik progress sederhana. Foto Hiace aktual, logo, konten legal, harga, kebijakan, identitas dan rekening belum tersedia. Ilustrasi SVG bukan foto nyata. Sidebar responsif menggunakan menu buka-tutup; bottom navigation, wizard multi-langkah penuh (estimator biaya dasar sudah tersedia), kalender visual bulanan, galeri lightbox dan skeleton belum lengkap.
- Hanya dua peran: pelanggan dan admin dengan MFA. Pembagian admin operasional/keuangan/konten, persetujuan owner, undangan dan pengelolaan peran dari UI belum tersedia. Admin pertama ditetapkan melalui SQL. Perlu mekanisme pemulihan MFA serta audit keamanan independen.
- Mesin harga tetap menggunakan kelipatan 24 jam + add-on dan penawaran manual; belum ada tax, diskon, overtime, tarif hari libur, zona, biaya tambahan dinamis atau snapshot kebijakan lengkap. Add-on dan kru tidak otomatis dipesan bersama armada, kru ditugaskan manual setelah konfirmasi. Reschedule diterima sebagai tiket bantuan, belum ada workflow pengubahan jadwal atomik. Paket khusus tetap perlu memilih unit; belum ada multi-armada dalam satu transaksi. Input offline membutuhkan akun pelanggan yang sudah terverifikasi. Waitlist belum tersedia.
- Hold expired dibersihkan saat operasi reservasi/blokir; UI membaca tanggal kedaluwarsa. Tidak ada scheduler latar belakang; status menunggu verifikasi tidak kedaluwarsa otomatis. Pengelola wajib memproses pembayaran pending atau membatalkan secara manual. Waktu perjalanan, penugasan, dan status tidak otomatis disinkronkan dengan GPS.
- Pembayaran transfer saja; invoice adalah halaman cetak ringkasan (belum nomor invoice legal terpisah, PDF generator, kuitansi terpisah, refund transfer otomatis, payment gateway). Notifikasi transaksi dalam aplikasi, email hanya autentikasi. Pesan email transaksi/WhatsApp API dan balasan tiket belum dibuat. Form kontak/B2B membutuhkan login, bukan lead anonim.
- Dashboard mengolah maksimal 200 baris terbaru per tabel; bukan laporan finansial lengkap dan tidak cocok untuk volume lebih tinggi. Perlu agregasi SQL, pagination/filter server, utilisasi per jam, laporan ekspor CSV, definisi tanggal penerimaan/refund dan rekonsiliasi. Dokumen kendaraan sensitif, riwayat servis rinci, odometer, pengaturan retensi, ekspor/penghapusan data dan persetujuan legal versi spesifik belum dibuat.
- Perlindungan produksi tambahan diperlukan: rate limiting, CAPTCHA, pembatasan upload dan pembersihan orphan files, pemeriksaan malware/signature file, audit dependency dan kebijakan akses, monitoring, backup, privacy review, pengujian keamanan dan concurrency database nyata. Media publik tidak untuk dokumen sensitif. Tidak ada data/kredensial riil dalam source.
- Pemeriksaan syntax/transpilasi TypeScript dan empat tes struktur dilakukan tanpa dependency aplikasi. Instalasi paket, typecheck lengkap, build Next.js, eksekusi SQL, uji end-to-end, pengujian viewport dan deployment Vercel belum dijalankan. Proyek ini merupakan starter fungsional berbasis database dengan kode implementasi, bukan aplikasi siap produksi yang telah lolos UAT. Perlu akun GitHub/Vercel/Supabase, konfigurasi, build dan UAT sebelum digunakan untuk transaksi nyata.

## Urutan hardening setelah deploy uji

1. Jalankan build, SQL migration, uji autentikasi & RLS, uji reservasi bersamaan dan pembayaran.
2. Audit persyaratan bisnis resmi, lengkapi legal, harga, kontak, foto dan rekening.
3. Lengkapi fitur PRD yang belum ada dan implementasikan pengujian integrasi/E2E.
4. Lakukan uji performa, security review, backup dan UAT owner; aktifkan produksi hanya setelah semua blocker selesai.
