# Panduan Implementasi HIFARA — GitHub, Vercel, Supabase

**Urutan:** ekstrak ZIP → database Supabase → upload GitHub → import Vercel → set URL Auth → buat akun admin → uji → aktifkan layanan. GitHub menyimpan source code; Vercel menjalankan aplikasi Next.js dan server actions; Supabase menyediakan database, autentikasi, dan berkas. GitHub Pages bukan hosting yang cocok untuk backend ini.

## A. Buat Supabase (database)

1. Masuk https://supabase.com/dashboard, buat proyek baru, pilih organisasi dan region terdekat yang tersedia. Simpan kata sandi database di password manager. Gunakan proyek uji terpisah dari produksi.
2. Buka SQL Editor → New query. Salin SELURUH isi `supabase/migrations/001_initial.sql`, lalu Run sekali pada proyek kosong. Migrasi membuat tabel, RLS, RPC, trigger, constraint dan bucket. Jangan jalankan ulang pada database yang sudah terisi; bila error, catat pesan SQL dan perbaiki sebelum melanjutkan. Jangan menonaktifkan RLS untuk mengatasi error.
3. Untuk uji/demo saja, jalankan `supabase/seed.sql` sebagai query kedua. Seed mengaktifkan booking dan tarif simulasi. Jangan mentransfer uang nyata.
4. Buka Project Settings / API Keys (atau tombol Connect) → salin Project URL dan Publishable key. Key `anon` lama dapat digunakan apabila proyek masih memakai legacy key. Jangan gunakan `service_role`, secret key, database password atau JWT secret di aplikasi.
5. Authentication → Providers / Email: aktifkan email dan konfirmasi email. Untuk uji awal gunakan akun email yang dapat Anda akses. Atur SMTP kustom sebelum mengundang pelanggan nyata; pengiriman email bawaan Supabase dapat dibatasi.
6. Authentication → MFA: pastikan metode TOTP diaktifkan. Admin memerlukan aplikasi autentikator.
7. Authentication → URL Configuration: sementara isi Site URL `http://localhost:3000`; tambah Redirect URL `http://localhost:3000/auth/confirm` dan `http://localhost:3000/auth/confirm**` agar parameter next bisa digunakan. Perbarui setelah domain Vercel tersedia.

## B. Upload source code ke GitHub

1. Ekstrak ZIP. Masuk ke folder `hifara-web` (folder yang langsung berisi package.json).
2. Buka https://github.com/new. Repository name `hifara-web`, disarankan private. Buat repository kosong (jangan tambah README atau license bila upload via Git).
3. Jalankan terminal:

```bash
cd hifara-web
git init
git add .
git commit -m "Initial HIFARA web application"
git branch -M main
git remote add origin https://github.com/USERNAME/hifara-web.git
git push -u origin main
```

Ganti USERNAME dengan nama akun/organisasi Anda. Alternatif: GitHub Desktop → Add Local Repository → Publish Repository. Pastikan `.github`, `.gitignore`, `.env.example` ikut terunggah. Jangan upload `.env.local` atau `node_modules`. Tidak perlu GitHub Pages.

4. Jika memiliki Node.js lokal, jalankan `npm install`, buat `.env.local` berdasarkan `.env.example`, isi URL dan key proyek uji, jalankan `npm test` dan `npm run build`. Commit `package-lock.json` setelah berhasil. Push ke GitHub. CI memeriksa build setiap push.

## C. Deploy di Vercel

1. Buka https://vercel.com/new, masuk dengan GitHub, berikan izin hanya untuk repository HIFARA yang diperlukan.
2. Import `hifara-web`. Framework Preset: Next.js. Root directory: `./` jika package.json ada di root repo. Build command: default `next build`. Node.js: 22.x. Install command default npm install (atau npm ci bila lockfile telah dibuat).
3. Isi Environment Variables (Production, Preview, Development sesuai lingkungan; gunakan database berbeda untuk preview jika ada):

| Nama | Nilai |
|---|---|
| NEXT_PUBLIC_SUPABASE_URL | https://PROJECT-REF.supabase.co |
| NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY | Publishable key dari Supabase |
| NEXT_PUBLIC_SITE_URL | URL Vercel final, mis. https://hifara-web.vercel.app |

Untuk deployment pertama, SITE_URL boleh dikosongkan; kode memakai VERCEL_URL sebagai fallback. Setelah Vercel memberi domain, isi domain yang sebenarnya (bukan contoh) dan Redeploy.

4. Klik Deploy, periksa build log. Jika gagal, baca error pertama (dependency/typecheck/konfigurasi), perbaiki dan push. Setelah berhasil, salin URL yang diberikan Vercel. Domain `hifara-web.vercel.app` hanya contoh, ketersediaannya tidak dijamin.
5. Di Supabase Authentication → URL Configuration, ganti Site URL menjadi domain Vercel aktual. Tambahkan `https://DOMAIN-AKTUAL.vercel.app/auth/confirm` dan `https://DOMAIN-AKTUAL.vercel.app/auth/confirm**`. Untuk preview tambahkan URL spesifik seperlunya. Jangan memakai wildcard global `**`.
6. Vercel → Settings → Environment Variables, pastikan NEXT_PUBLIC_SITE_URL sama dengan domain aktual. Redeploy setelah mengubah environment variables.
7. Vercel dapat menjalankan aplikasi bisnis, tetapi periksa paket dan ketentuan penggunaan sesuai penggunaan komersial; jangan berasumsi paket gratis cocok untuk rental komersial.

## D. Buat admin pertama (tanpa password default)

1. Buka website `/daftar` dengan email milik owner, kata sandi kuat, dan nomor kontak. Verifikasi melalui email; akun baru selalu pelanggan.
2. Supabase SQL Editor: jalankan query dengan email yang sudah diverifikasi. Ganti alamat contoh dengan email owner yang benar.

```sql
update public.profiles p
set role = 'admin'
from auth.users u
where p.id = u.id
  and lower(u.email) = lower('EMAIL_OWNER_ANDA')
  and u.email_confirmed_at is not null
returning p.id, p.name, p.role;
```

Pastikan tepat satu baris berubah. SQL Editor adalah kanal administratif tepercaya. Jangan berikan akses SQL kepada pelanggan.

3. Keluar dari akun lalu buka `/admin/masuk`. Login, daftarkan TOTP dengan aplikasi autentikator, dan masukkan kode enam digit. Semua RLS/RPC admin menuntut peran admin serta claim AAL2. Jika autentikator hilang, owner harus melakukan pemulihan via mekanisme resmi Supabase; jangan menghapus pemeriksaan MFA di kode.
4. Tambah pelanggan uji kedua melalui `/daftar`. Jangan gunakan admin untuk simulasi akun pelanggan; uji akun yang terpisah.

## E. Konfigurasi bisnis

1. Admin → Pengaturan: isi identitas kontak, rekening resmi, DP, waktu hold, buffer. Pada database produksi baru, biarkan Aktifkan reservasi tidak dicentang.
2. Admin → Media: unggah foto Hiace aktual, salin URL ke Armada atau Konten. Batas unggah 3 MB per file untuk mengurangi risiko batas request Vercel.
3. Admin → Armada: tambahkan setiap unit sebagai data terpisah, kapasitas, slug unik, foto, deskripsi. Aktifkan hanya unit yang disetujui.
4. Admin → Paket rental: tarif per 24 jam atau pilih Perlu penawaran. Admin → Layanan tambahan: harga per reservasi; ketersediaan kru tetap perlu ditinjau manual.
5. Admin → Pengemudi & kru: tambah sumber daya. Admin → Kalender: blokir jadwal servis dan kegiatan lain. Tambahkan konten publik dengan slug `tentang-kami`, `faq`, `syarat-ketentuan`, `kebijakan-privasi`, `kebijakan-pembatalan`; untuk galeri gunakan `galeri-nama-foto`.
6. Uji di database terpisah. Setelah UAT dan persetujuan owner, buat proyek produksi bersih tanpa seed, isi konfigurasi resmi, dan aktifkan reservasi. Jangan sekadar menimpa data demo dengan data asli.

## F. Skenario pengujian wajib sebelum publikasi

| Uji | Hasil yang diharapkan |
|---|---|
| Daftar, verifikasi email, masuk, reset password | Akun valid dapat masuk; tautan salah/kedaluwarsa ditolak |
| Admin login | Pelanggan ditolak; admin dengan MFA mendapat akses |
| Dua pelanggan, jadwal dan kendaraan identik | Hanya satu transaksi memperoleh slot aktif |
| Hold lewat batas waktu | Reservasi kedaluwarsa tidak dapat dibayar; slot dapat dipesan lagi |
| Blokir perawatan dan penugasan kru | Bentrok ditolak oleh database |
| Penawaran khusus | Admin memberi harga, pelanggan menerima, slot dikunci bila tersedia |
| DP manual | Bukti transfer masuk privat; admin verifikasi; status terkonfirmasi |
| Pembayaran ditolak | Status pembayaran ditolak; pelanggan dapat mengajukan ulang bila slot valid |
| Pembatalan, refund | Admin mencatat pembatalan; slot dilepas; refund tidak melebihi penerimaan |
| Isolasi data | Pelanggan A tidak dapat membaca detail, bukti, invoice, notifikasi pelanggan B meskipun tahu ID |
| Mobile 320/375/768 px, desktop | Form dapat dipakai, tidak ada konten halaman yang meluap; tabel dapat digulir internal |
| CMS dan katalog | Hanya konten terpublikasi dan armada aktif tampil di publik |
| Pemeriksaan laporan | Bandingkan jumlah transaksi dengan data asli; MVP membatasi 200 baris terbaru |

Dokumentasikan hasil, bukti, dan perbaikan. Pemeriksaan dalam ZIP hanya struktural; jangan menandai UAT lulus sebelum menjalankan semua langkah di atas. Uji rollback/backup, retensi data, akses storage, rate limiting dan beban sebelum produksi.

## G. Update berikutnya

Edit file lokal → `git add .` → `git commit -m "Perbarui HIFARA"` → `git push`. Vercel memicu deploy dari branch yang terhubung. Perubahan schema database harus dibuat sebagai migration baru; GitHub push tidak otomatis menjalankan SQL di Supabase. Jangan jalankan ulang migration awal. Perubahan environment memerlukan redeploy. Lakukan backup sebelum migrasi produksi.

## Referensi resmi

- https://vercel.com/docs/git/vercel-for-github
- https://vercel.com/docs/environment-variables
- https://supabase.com/docs/guides/getting-started/quickstarts/nextjs
- https://supabase.com/docs/guides/auth/redirect-urls
- https://supabase.com/docs/guides/auth/auth-mfa
