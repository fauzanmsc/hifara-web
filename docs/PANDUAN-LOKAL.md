# Panduan Menjalankan Website HIFARA di Server Lokal

Panduan ringkas untuk menginstal, mengonfigurasi, dan menjalankan proyek **HIFARA Web** (`Next.js 16 + Supabase`) di komputer lokal.

---

## 1. Prasyarat

Pastikan perangkat Anda sudah terpasang:
- **Node.js** versi `20.x` atau lebih baru (`node -v`)
- **npm** (`npm -v`)
- Proyek **Supabase** yang sudah aktif (opsional jika hanya ingin preview tampilan publik, namun wajib untuk fitur akun, penyimpanan permintaan booking, dan dashboard admin)

---

## 2. Masuk ke Folder Proyek & Install Dependensi

Buka **Terminal**, lalu jalankan:

```bash
cd /Users/c02gj1a9mlh/Documents/GITHUB/hifara-web
npm install
```

*(Jalankan `npm install` cukup sekali saat pertama kali clone atau ketika `package.json` berubah.)*

---

## 3. Konfigurasi Environment Variables (`.env.local`)

Buat file `.env.local` di root folder proyek (sejajar dengan `package.json`) dengan format berikut:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Opsional: fallback nomor WhatsApp Admin jika belum diisi di /admin/pengaturan (format 628xxx)
NEXT_PUBLIC_ADMIN_WHATSAPP=6281242099798

# Opsional: aktifkan Google Places API untuk autocomplete lokasi (server-side)
# Jika dikosongkan, sistem otomatis menggunakan OpenStreetMap Nominatim + daftar lokasi Medan/Sumut
GOOGLE_PLACES_API_KEY=
```

> **Catatan:** Jangan pernah meng-commit `.env.local` ke GitHub. Untuk deployment Vercel, masukkan variabel yang sama pada menu **Vercel → Project Settings → Environment Variables** (ubah `NEXT_PUBLIC_SITE_URL` ke domain produksi, mis. `https://hifara-web.vercel.app`).

---

## 4. Migrasi Database Supabase

Jika menggunakan database Supabase baru atau memperbarui skema, jalankan file SQL berikut secara berurutan di **Supabase Dashboard → SQL Editor → Run**:

1. `supabase/migrations/001_initial.sql` — Skema inti tabel, RLS, storage bucket, dan fungsi reservasi.
2. `supabase/migrations/002_admin_no_mfa.sql` — Akses admin tanpa MFA wajib (email/password & Google OAuth).
3. `supabase/migrations/003_dynamic_cms_and_profile.sql` — Foto profil admin, sosial media, koordinat peta, dan hero dinamis.
4. `supabase/migrations/004_guest_booking.sql` — Dukungan reservasi tamu tanpa login.
5. `supabase/migrations/005_admin_user_management.sql` — CRUD pengguna di `/admin/pengguna` & proteksi **Admin Master**.
6. `supabase/migrations/006_booking_requests.sql` — Tabel `booking_requests` untuk permintaan cek ketersediaan WhatsApp (tidak mengunci unit sebelum konfirmasi admin) serta pembatasan kolom harga bagi pengguna publik (`anon`).

---

## 5. Menjalankan Server Lokal

### Opsi A — Mode Development (Disarankan saat coding / edit tampilan)
Mendukung *hot reload* otomatis setiap kali file diubah:

```bash
npm run dev
```

Buka di browser: **http://localhost:3000**

### Opsi B — Mode Production Lokal (Lebih cepat, mirip hasil deploy Vercel)
Bangun bundle produksi terlebih dahulu, lalu jalankan server:

```bash
npm run build
npm run start
```

Buka di browser: **http://localhost:3000**

### Akses dari HP / Perangkat Lain di Wi-Fi yang Sama
Saat `npm run dev` atau `npm run start` berjalan, terminal akan menampilkan alamat jaringan lokal seperti:
```text
- Local:   http://localhost:3000
- Network: http://192.168.x.x:3000
```
Buka alamat `Network` tersebut di browser HP selama berada di jaringan Wi-Fi yang sama untuk menguji tampilan mobile.

### Menghentikan Server
Tekan **`Ctrl + C`** di jendela terminal tempat server berjalan.

---

## 6. Perintah Pengecekan & Validasi

Sebelum push ke GitHub atau deploy ke Vercel, pastikan kedua perintah berikut lulus tanpa error:

```bash
# Cek tipe TypeScript
npm run typecheck

# Cek production build Next.js
npm run build
```

---

## 7. Daftar Rute Penting untuk Diuji

### Halaman Publik
- `/` — Beranda (Hero, **Rencanakan Perjalanan Anda**, Katalog Armada, Paket, Layanan Tambahan, Testimoni, FAQ, Peta Medan)
- `/armada` — Katalog seluruh unit (**Chat untuk Info Harga** & **Booking Unit**)
- `/armada/[slug]` — Detail spesifikasi, fasilitas, Sudah Termasuk & Belum Termasuk
- `/booking` & `/booking/[slug]` — Halaman formulir Booking Unit & integrasi WhatsApp (contoh: `/booking/toyota-alphard-hev-executive`)
- `/paket-rental` — Daftar paket perjalanan (standar 12 jam/hari)
- `/dokumentasi` atau `/layanan-tambahan` — Layanan foto, video sinematik & drone 4K
- `/galeri`, `/perusahaan`, `/tentang-kami`, `/faq`, `/kontak`, `/syarat-ketentuan`

### Portal & Dashboard
- `/masuk` & `/daftar` — Login & registrasi pelanggan
- `/akun` — Dashboard Pelanggan
- `/admin/masuk` — Login khusus Pengelola
- `/admin` — Dashboard Utama Admin (KPI, grafik, filter bulan/periode, notifikasi)
- `/admin/reservasi` — Daftar **Permintaan Booking WhatsApp** & riwayat reservasi
- `/admin/pengguna` — CRUD Pengguna & proteksi **Admin Master**
- `/admin/pengaturan` — Nomor WhatsApp Admin, profil bisnis, dan aturan jadwal

---

## 8. Troubleshooting Umum

| Masalah | Penyebab Umum | Solusi |
| --- | --- | --- |
| `Port 3000 is in use` | Masih ada server Next.js lain berjalan di port 3000 | Hentikan terminal lama (`Ctrl + C`), atau jalankan `npx next dev -p 3001` |
| Error `Data tidak tersedia` | `.env.local` belum terisi atau koneksi internet ke Supabase terputus | Cek `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` di `.env.local`, lalu restart server |
| Modal booking muncul **"Satu Langkah Lagi!"** alih-alih tersimpan ke admin | Migrasi `006_booking_requests.sql` belum dijalankan di Supabase | Jalankan `supabase/migrations/006_booking_requests.sql` di Supabase SQL Editor |
| Error saat tambah/hapus user di `/admin/pengguna` | Migrasi `005_admin_user_management.sql` belum dijalankan | Jalankan `supabase/migrations/005_admin_user_management.sql` di Supabase SQL Editor |
| Perubahan `.env.local` tidak terbaca | Server tidak di-restart setelah ubah env | Hentikan server (`Ctrl + C`) lalu jalankan ulang `npm run dev` |
