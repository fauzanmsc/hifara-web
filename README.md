# HIFARA — Platform Rental dan Reservasi

PT. Hilya Fatiyah Rachmat. Source code MVP awal, mobile-first, Bahasa Indonesia. Repositori GitHub → Vercel → Supabase (PostgreSQL, Auth, Storage). **Belum merupakan rilis produksi teruji.**

## 1. Mulai cepat

Prasyarat: Node.js 22+, Git, akun GitHub, Vercel dan Supabase.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Tanpa database, halaman publik dapat dibuka sebagai mode persiapan, tetapi login dan reservasi tidak aktif. Untuk database, ikuti `docs/DEPLOYMENT.md` terlebih dahulu. Buka http://localhost:3000. Jangan commit `.env.local`.

```bash
npm test
npm run typecheck
npm run build
npm start
```

`npm test` berisi pemeriksaan struktur source dan SQL, bukan uji integrasi. `npm install` menghasilkan `package-lock.json`; commit file lock setelah instalasi sukses, lalu gunakan `npm ci` untuk CI berikutnya. Paket menggunakan rentang versi kompatibel agar mendapatkan patch dalam major yang dipilih; lakukan audit dependency sebelum publikasi.

## 2. Struktur

```
app/[[...path]]/page.tsx     Router halaman publik, pelanggan, pengelola
app/actions.ts              Server Actions (auth, reservasi, admin, pembayaran)
app/auth/confirm/route.ts   Callback verifikasi dan reset email
app/admin/mfa/              Enroll dan verifikasi TOTP pengelola
app/style.css               Design system responsive, Navy–Champagne
lib/db.ts                   Client Supabase SSR, auth guard, format data
lib/modules.ts              Konfigurasi formulir admin
proxy.ts                    Refresh sesi Supabase
supabase/migrations/        Tabel, RLS, RPC, storage, constraints
supabase/seed.sql           Data demo (jangan gunakan untuk produksi)
public/hiace.svg            Ilustrasi kendaraan sementara, bukan foto aktual
.github/workflows/ci.yml    Pemeriksaan build di GitHub
 tests/                     Pemeriksaan struktur
 docs/                      PRD, deployment, cakupan dan UAT
```

## 3. Akses dan fitur

- `/` website publik. `/reservasi` mencari jadwal dan mengajukan rental setelah login. `/akun` portal pelanggan, `/admin/masuk` login pengelola; MFA wajib sebelum admin dapat membaca/menulis data bisnis.
- Semua katalog, pembayaran, reservasi, penawaran, media, dan data dashboard menggunakan Supabase. Tidak ada akun default, nomor rekening asli, maupun tarif produksi.
- Harga tetap: pembulatan durasi ke atas per 24 jam + add-on per perjalanan. Paket khusus menggunakan penawaran admin. DP dan hold configurable. Jadwal kendaraan dibatasi exclusion constraint Postgres termasuk buffer. Kru dijadwalkan manual oleh admin; bentrok kru ditolak.
- Bukti transfer privat; admin hanya memverifikasi setelah memeriksa rekening. Refund dicatat setelah dana ditransfer di luar sistem.
- Konten publik dikelola melalui admin. Untuk galeri gunakan slug `galeri-...`; untuk halaman legal gunakan slug rute persis. Foto diunggah melalui Media, URL disalin ke Armada/Konten.

## 4. Dokumentasi

- `docs/DEPLOYMENT.md`: urutan GitHub, database, Vercel, akun admin, UAT.
- `docs/STATUS-IMPLEMENTASI.md`: fitur, batasan dan pekerjaan sebelum produksi.
- `docs/PRD.md`: spesifikasi produk yang diminta; tidak seluruh persyaratannya telah terimplementasi.

## 5. Keamanan

Jangan pernah memasukkan secret key atau service_role key dalam frontend, GitHub atau chat. Aplikasi ini hanya menggunakan publishable key bersama RLS. Aktifkan verifikasi email, konfigurasi SMTP dan MFA. Jangan memasukkan data pelanggan nyata ke database demo. Lakukan pengujian dua akun dan konkurensi sebelum mengaktifkan reservasi nyata.
