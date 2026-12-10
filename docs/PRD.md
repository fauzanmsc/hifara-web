# PRD WEBSITE HIFARA

## Platform Reservasi Rental Kendaraan & Manajemen Perjalanan

**PT. Hilya Fatiyah Rachmat**  
**Versi:** 2.0 — Spesifikasi implementasi MVP  
**Tanggal:** 10 Desember 2026  
**Status:** Siap dijadikan acuan pengembangan; kebijakan bisnis dan konten resmi menunggu persetujuan pemilik.  
**Target:** Aplikasi web full-stack, responsif, mobile-first, dengan repositori GitHub.  
**Bahasa:** Bahasa Indonesia pada seluruh antarmuka pengguna.  
**Sumber:** Website Development Brief & PRD HIFARA v1.0 yang diberikan pengguna, dikembangkan menjadi spesifikasi teknis dan fungsional.

---

## 1. Instruksi utama untuk pengembang / AI coding agent

Bangun aplikasi web HIFARA yang benar-benar berfungsi, bukan sekadar landing page, desain statis atau prototipe dashboard. Website menjadi satu sistem terintegrasi untuk pemasaran layanan Hiace Premio, reservasi, pengelolaan rental, transaksi dan operasional perusahaan. Semua modul menggunakan database yang sama dengan kontrol akses berdasarkan peran.

Hasil pengembangan harus berupa repositori GitHub yang dapat dijalankan secara lokal, diuji, dan di-deploy. Implementasikan autentikasi, database, penyimpanan berkas, validasi server, transaksi reservasi, dashboard pelanggan, dashboard admin, CMS, data demo terpisah, serta dokumentasi instalasi. Jangan membuat tombol atau formulir yang tidak berfungsi, statistik palsu di produksi, pembayaran fiktif yang dianggap lunas, atau mengandalkan localStorage sebagai database utama.

Gunakan Bahasa Indonesia yang natural untuk navigasi, judul, tombol, formulir, notifikasi, pesan kesalahan, status, email, dokumen transaksi, halaman legal, dan metadata SEO. Nama merek, nama pustaka, nama variabel, API dan identifier teknis dapat tetap dalam bahasa aslinya. Seluruh nilai uang menggunakan Rupiah (IDR), tanggal menggunakan format Indonesia, dan tampilan waktu menggunakan WIB (Asia/Jakarta). Simpan timestamp secara konsisten sebagai UTC di database.

### 1.1 Keputusan desain produk

- Model bisnis: rental transportasi premium dengan armada Toyota Hiace Premio; sistem harus mendukung banyak unit sejak awal.
- Model reservasi: hibrida. Paket dengan tarif terkonfigurasi bisa langsung diajukan; perjalanan khusus dan kebutuhan perusahaan memerlukan penawaran admin.
- Pengunjung bebas melihat layanan, menghitung estimasi, memeriksa ketersediaan dan berkonsultasi tanpa akun. Login atau pendaftaran diperlukan sebelum mengirim reservasi final agar setiap pelanggan memiliki riwayat dan dashboard pribadi. Ini menggantikan rekomendasi guest booking pada brief awal. Pengisian sementara boleh diteruskan setelah login, tanpa menyimpan data sensitif di penyimpanan browser.
- Pembayaran MVP: transfer bank resmi dan verifikasi manual oleh admin yang berwenang. Payment gateway dan WhatsApp API otomatis masuk fase lanjutan.
- Harga, DP, buffer, durasi hold, paket, wilayah, aturan pembatalan, rekening dan konten resmi harus dapat dikonfigurasi. Jangan menganggap angka simulasi pada brief sebagai kebijakan resmi.
- Default katalog demo berisi rental dengan pengemudi. Kebijakan wajib pengemudi / opsi lepas kunci harus dikonfirmasi sebelum produksi; tidak menyediakan alur lepas kunci sampai disetujui.

## 2. Tujuan bisnis dan indikator keberhasilan

| Tujuan | Indikator / cara mengukur |
|---|---|
| Membangun kredibilitas HIFARA | Halaman profil, armada, layanan, kontak dan legal yang disetujui terpublikasi |
| Meningkatkan konversi reservasi | Jumlah reservasi yang diajukan / sesi pengunjung unik (bila analitik diaktifkan) |
| Mengurangi proses manual | Proporsi reservasi online terhadap seluruh reservasi |
| Mencegah bentrok jadwal | Nol reservasi aktif yang memakai sumber daya sama pada rentang waktu bertabrakan |
| Mengoptimalkan armada | Jam penggunaan yang dikonfirmasi / jam kapasitas operasional tersedia |
| Mengembangkan layanan tambahan | Persentase reservasi terkonfirmasi dengan minimal satu layanan tambahan |
| Menjaga kualitas layanan | Waktu respons pengajuan, tingkat penyelesaian perjalanan, dan ulasan pelanggan terverifikasi |
| Memberikan visibilitas bisnis | Dashboard menampilkan nilai transaksi, penerimaan, tagihan dan jadwal dari database |

Target pertumbuhan bisnis ditetapkan setelah data aktual tersedia. Data awal tidak boleh dianggap sebagai performa nyata perusahaan.

### 2.1 Sasaran pelanggan

Pelanggan individu dan keluarga; perusahaan dan instansi; komunitas, penyelenggara acara, wedding organizer dan travel organizer; pelanggan perjalanan yang juga memerlukan dokumentasi foto, video atau drone.

## 3. Lingkup pengembangan dan prioritas

| Modul | MVP (wajib berfungsi) | Fase lanjutan |
|---|---|---|
| Website publik | Beranda, profil, armada, paket, dokumentasi, perusahaan, galeri, FAQ, kontak, legal | Artikel dan landing page destinasi lanjutan |
| Akun | Daftar, masuk, verifikasi email, lupa kata sandi, profil, keluar | Login sosial dan OTP WhatsApp |
| Reservasi | Kalender, estimator, reservasi, penawaran khusus, hold, status, pembatalan terkontrol | Waitlist otomatis, kontrak berulang otomatis |
| Dashboard pelanggan | Perjalanan, pembayaran, bukti transfer, invoice, riwayat, notifikasi, bantuan | Program loyalitas, ulasan publik dengan moderasi |
| Dashboard admin | Ringkasan, reservasi, armada, jadwal, pengemudi, kru, pelanggan, transaksi, CMS, pengaturan, audit | Portal pengemudi, analitik lanjutan, akuntansi eksternal |
| Pembayaran | Transfer, DP, pelunasan, verifikasi, kuitansi, refund tercatat | QRIS/VA melalui payment gateway dan webhook |
| Notifikasi | Dalam aplikasi dan email transaksional yang dapat dikonfigurasi; tautan WhatsApp manual | WhatsApp Business API otomatis |

Di luar lingkup MVP: pelacakan GPS langsung, aplikasi native Android/iOS, marketplace kendaraan pihak ketiga, akuntansi penuh, penetapan tarif otomatis berbasis AI, serta pemrosesan pembayaran tanpa penyedia resmi. Layanan dokumentasi mandiri hanya diaktifkan setelah persetujuan owner; jika belum, tawarkan melalui permintaan penawaran.

## 4. Peran pengguna dan hak akses

Gunakan RBAC di server dan database; menyembunyikan menu saja bukan pengamanan. Setiap akun pelanggan hanya boleh membaca dan mengubah data miliknya sesuai status transaksi.

| Fitur | Pengunjung | Pelanggan | Operasional | Keuangan | Pengelola konten | Pemilik / Super Admin |
|---|---|---|---|---|---|---|
| Katalog publik | Lihat | Lihat | Lihat | Lihat | Lihat | Lihat |
| Cek jadwal dan estimasi | Ya | Ya | Ya | Ya | Ya | Ya |
| Reservasi pelanggan | Tidak | Milik sendiri | Kelola | Lihat seperlunya | Tidak | Kelola |
| Armada, kru, kalender | Tidak | Informasi reservasi sendiri | Kelola | Lihat seperlunya | Tidak | Kelola |
| Bukti transfer | Tidak | Unggah / lihat milik sendiri | Status saja | Verifikasi | Tidak | Kelola |
| Invoice, refund, laporan | Tidak | Milik sendiri | Status/tagihan seperlunya | Kelola | Tidak | Kelola |
| Data pelanggan | Tidak | Profil sendiri | Sesuai kebutuhan | Sesuai transaksi | Tidak | Kelola |
| CMS dan media publik | Tidak | Tidak | Tidak | Tidak | Kelola | Kelola |
| Tarif, rekening, kebijakan | Tidak | Lihat informasi publik | Lihat | Lihat | Tidak | Kelola |
| Akun admin, izin, audit | Tidak | Tidak | Tidak | Tidak | Tidak | Kelola |

Pemilik dapat memberikan beberapa peran admin kepada satu akun. Pendaftaran publik selalu menghasilkan peran pelanggan; tidak ada opsi mendaftar sebagai admin. Akun admin dibuat melalui undangan pemilik. Akun admin produksi wajib menggunakan MFA. Pengemudi dan kru bisa dicatat sebagai sumber daya operasional tanpa memiliki akun tersendiri pada MVP.

## 5. Sitemap dan navigasi

### 5.1 Website publik

| Halaman | Rute | Fungsi |
|---|---|---|
| Beranda | `/` | Pemasaran dan pencarian jadwal cepat |
| Tentang Kami | `/tentang-kami` | Profil perusahaan dan kredibilitas |
| Armada | `/armada` | Katalog armada aktif |
| Detail Armada | `/armada/[slug]` | Spesifikasi, fasilitas, foto, CTA |
| Paket Rental | `/paket-rental` | Katalog dan filter paket |
| Detail Paket | `/paket-rental/[slug]` | Tarif, cakupan, ketentuan, CTA |
| Layanan Dokumentasi | `/dokumentasi` | Fotografi, videografi, drone |
| Layanan Perusahaan | `/perusahaan` | Penawaran dan formulir B2B |
| Galeri | `/galeri` | Portofolio dan foto perjalanan |
| Reservasi | `/reservasi` | Wizard pencarian dan booking |
| Lacak Reservasi | `/lacak-reservasi` | Arahkan login dan buka reservasi milik akun |
| Pertanyaan Umum | `/faq` | FAQ yang dikelola admin |
| Hubungi Kami | `/kontak` | Formulir, WhatsApp, informasi kontak |
| Legal | `/syarat-ketentuan`, `/kebijakan-privasi`, `/kebijakan-pembatalan` | Kebijakan yang telah disetujui |
| Autentikasi | `/masuk`, `/daftar`, `/lupa-kata-sandi`, `/atur-ulang-kata-sandi`, `/verifikasi-email` | Pengelolaan akses akun |

Navigasi desktop: Beranda, Armada, Paket Rental, Layanan (Dokumentasi dan Perusahaan), Tentang Kami, Masuk/Akun Saya, serta CTA **Pesan Sekarang**. Menu mobile menggunakan drawer; tautan legal, galeri, FAQ dan kontak tersedia di footer/menu tambahan.

### 5.2 Portal pelanggan

`/akun` (ringkasan), `/akun/reservasi`, `/akun/reservasi/[kode]`, `/akun/penawaran`, `/akun/pembayaran`, `/akun/notifikasi`, `/akun/profil`, `/akun/bantuan`.

### 5.3 Portal admin

`/admin/masuk`, `/admin` (ringkasan bisnis), `/admin/reservasi`, `/admin/reservasi/[id]`, `/admin/kalender`, `/admin/armada`, `/admin/armada/[id]`, `/admin/pengemudi-kru`, `/admin/perawatan`, `/admin/paket`, `/admin/layanan-tambahan`, `/admin/pelanggan`, `/admin/penawaran`, `/admin/pembayaran`, `/admin/invoice`, `/admin/refund`, `/admin/laporan`, `/admin/konten`, `/admin/media`, `/admin/pengaturan`, `/admin/pengguna`, `/admin/audit`.

Rute tidak berizin menampilkan halaman akses ditolak atau redirect login; jangan mengungkap keberadaan transaksi pelanggan lain. Link detail pelanggan menggunakan kode untuk kenyamanan, bukan sebagai autentikasi.

## 6. Spesifikasi visual dan pengalaman pengguna

### 6.1 Identitas visual

Arah visual: premium transportation, modern, profesional, elegan dan meyakinkan. Gabungkan fotografi kendaraan berukuran besar, tipografi tegas, kartu modular/bento grid, ruang putih cukup, detail warna champagne dan interaksi ringan. Hindari efek visual berlebihan, template generik yang kaku, teks panjang di hero, serta gambar yang tidak merepresentasikan armada sebenarnya.

| Token | Warna | Penggunaan |
|---|---|---|
| `primary` | `#0B1628` | Navy utama, header, CTA utama, sidebar |
| `dark` | `#101820` | Bagian gelap, footer, teks |
| `accent` | `#C6A568` | Champagne, garis aksen, ikon, elemen premium |
| `surface` | `#F5F4F0` | Latar hangat dan section alternatif |
| `muted` | `#64748B` | Teks sekunder pada latar yang memenuhi kontras |
| `card` | `#FFFFFF` | Kartu, form, dashboard |

Warna status: hijau untuk berhasil/tersedia, amber untuk menunggu, merah untuk ditolak/gagal, biru untuk perjalanan aktif; selalu tampilkan label teks, bukan warna saja. Warna champagne bukan teks kecil pada latar putih bila kontras tidak memadai. Palet ini mengikuti usulan brief; konfirmasi logo dan brand identity sebelum produksi.

Tipografi rekomendasi: Plus Jakarta Sans untuk headline, Inter atau font sistem untuk isi. Gunakan font lokal atau self-hosted, heading responsif, body 14–16 px minimum sesuai konteks, judul hero sekitar 34–64 px bergantung layar. Radius kartu 12–20 px, bayangan halus, spacing konsisten 4/8 px, ikon garis konsisten. Foto armada asli harus diunggah owner; gunakan placeholder jelas di demo, jangan memakai URL gambar internal dari dokumen sumber sebagai aset produksi.

### 6.2 Mobile-first — persyaratan wajib

| Lebar viewport | Website publik | Dashboard |
|---|---|---|
| 320–479 px | Satu kolom, drawer, CTA bawah, form bertahap | Kartu vertikal, bottom navigation pelanggan, drawer admin |
| 480–767 px | Satu/dua kolom sesuai konten, kalender kompak | Ringkasan 1–2 kolom, data tabel sebagai kartu |
| 768–1023 px | Grid 2 kolom, navigasi ringkas | Grid 2–3 kolom, sidebar dapat dilipat |
| ≥1024 px | Grid 12 kolom, hero lebar, maksimal konten ±1280 px | Sidebar persisten, grafik dan tabel desktop |

- Tidak ada horizontal scroll pada halaman utama di 320 px. Kalender/tabel kompleks boleh memiliki scroll internal yang jelas atau alternatif agenda/kartu.
- Target sentuh minimal 44 × 44 px. Form mobile font minimal 16 px, label permanen, keyboard sesuai input, autocomplete dan error dekat field.
- CTA sticky “Pesan Sekarang” tidak menutup konten, notifikasi, keyboard atau bottom navigation; perhitungkan safe area. Tombol WhatsApp tidak bertumpuk dengan CTA.
- Wizard reservasi menggunakan stepper kompak. Ringkasan biaya bisa diperluas pada mobile dan persisten di desktop.
- Admin harus bisa menerima reservasi, mengubah jadwal, memverifikasi transfer, dan memblokir armada dari smartphone tanpa membutuhkan desktop.
- Gunakan skeleton/loading, empty state, error state, success state, dialog konfirmasi, toast yang dapat diakses, fokus keyboard, dan reduced motion. Target aksesibilitas WCAG 2.2 AA; uji kontras, label form, fokus dan navigasi keyboard.
- Semua halaman memiliki hierarki visual, padding konsisten, serta teks yang mudah dibaca pada perangkat kecil.

### 6.3 Struktur beranda

1. Header premium dengan logo, menu, masuk dan tombol “Pesan Sekarang”.
2. Hero: headline **“Perjalanan Nyaman, Layanan Lebih Berkelas”** (usulan copy), subjudul transportasi HIFARA dan foto Hiace Premio. CTA “Cek Ketersediaan” serta “Lihat Armada”.
3. Pencarian cepat: tanggal/jam mulai, tanggal/jam selesai, tujuan, jumlah penumpang dan tombol cek jadwal.
4. Armada unggulan: foto, fasilitas, kapasitas, harga mulai jika disetujui, detail.
5. Paket perjalanan: kartu rental harian, antar-jemput, perjalanan dinas, wisata dan perjalanan khusus, hanya yang aktif.
6. Keunggulan layanan: kenyamanan, pengelolaan perjalanan, layanan profesional; jangan menampilkan klaim sertifikasi atau jumlah pelanggan yang belum terverifikasi.
7. Layanan dokumentasi: foto, video dan drone sebagai tambahan perjalanan.
8. Cara memesan: pilih jadwal, masuk, ajukan reservasi, konfirmasi dan bayar, siap berangkat.
9. Layanan perusahaan dan CTA minta penawaran.
10. Galeri, ulasan terverifikasi bila tersedia, FAQ, CTA akhir dan footer.

### 6.4 Halaman layanan dan profil

- Tentang Kami: identitas PT, sejarah, visi-misi, komitmen, legalitas yang boleh dipublikasi, kontak resmi.
- Armada: galeri gambar, jenis/tahun kendaraan, kapasitas penumpang/bagasi, fasilitas, kondisi/perawatan yang disetujui, cek tanggal. Jangan tampilkan nomor polisi, dokumen kendaraan atau identitas pengemudi di katalog publik.
- Paket Rental: jenis layanan, filter durasi dan kebutuhan, harga mulai atau “Minta Penawaran”, fasilitas, termasuk/tidak termasuk, overtime, wilayah dan ketentuan. Semua berasal dari CMS/database.
- Dokumentasi: kategori fotografi, videografi, drone; hasil yang diberikan, estimasi waktu penyerahan, harga atau penawaran, cakupan, batasan cuaca/izin/area dan ketersediaan kru/peralatan.
- Perusahaan: formulir nama perusahaan, PIC, email/telepon, kebutuhan armada, jadwal, itinerary, jumlah penumpang, kebutuhan invoice dan catatan; masuk untuk menyetujui penawaran/booking. Permintaan tidak otomatis memblokir kendaraan.
- Galeri: foto/video publik yang memiliki izin penggunaan, filter kategori dan lightbox aksesibel.
- FAQ, kontak, legal: konten melalui CMS. Form kontak menghasilkan tiket/lead di admin, dengan anti-spam; link WhatsApp hanya nomor resmi yang dikonfigurasi.

## 7. Autentikasi dan akun pelanggan

**FR-AUTH-01** Pendaftaran dengan nama, email, nomor WhatsApp, kata sandi dan persetujuan syarat serta privasi versi aktif. Validasi email dan normalisasi telepon. Email unik; verifikasi email wajib sebelum mengirim reservasi. Jangan mengumpulkan KTP atau data sensitif kecuali kebutuhan dan kebijakan telah disetujui.

**FR-AUTH-02** Masuk menggunakan email/kata sandi melalui penyedia autentikasi. Sesi aman, refresh sesi sesuai mekanisme penyedia, logout, lupa kata sandi dengan link terbatas waktu. Respons reset tidak boleh mengungkap apakah email terdaftar. Berikan pesan kesalahan dalam Bahasa Indonesia.

**FR-AUTH-03** Setelah login, pelanggan kembali ke tahap reservasi semula atau dashboard. Gunakan draft server untuk akun yang sudah masuk; sebelum login simpan hanya pilihan jadwal/paket non-sensitif dengan TTL dan validasi ulang. Jangan mengizinkan open redirect.

**FR-AUTH-04** Admin menggunakan pintu masuk tersendiri dengan pengecekan peran dan MFA. Pelanggan tidak dapat mengakses `/admin`. Akun admin tidak boleh dibuat dengan kredensial bawaan di produksi.

**FR-AUTH-05** Profil pelanggan: ubah nama, WhatsApp, data penagihan opsional, ubah kata sandi melalui mekanisme aman, preferensi komunikasi, permintaan penghapusan data sesuai retensi transaksi. Perubahan email memerlukan verifikasi kembali.

## 8. Sistem reservasi online

### 8.1 Alur pelanggan

```mermaid
flowchart TD
  A[Pengunjung memilih jadwal] --> B[Cek ketersediaan dan estimasi]
  B --> C[Pilih armada, paket dan layanan tambahan]
  C --> D[Masuk atau daftar dan verifikasi email]
  D --> E[Isi detail perjalanan dan tinjau biaya]
  E --> F{Tarif pasti dan sumber daya tersedia?}
  F -->|Ya| G[Buat reservasi dan tahan slot sementara]
  F -->|Perlu penawaran| H[Ajukan permintaan ke admin]
  H --> I[Admin kirim penawaran]
  I --> J[Pelanggan setuju dan server cek ulang jadwal]
  J --> G
  G --> K[Transfer DP atau pembayaran penuh]
  K --> L[Unggah bukti transfer]
  L --> M[Admin verifikasi pembayaran]
  M -->|Sesuai| N[Reservasi terkonfirmasi]
  M -->|Tidak sesuai| O[Perbaiki pembayaran sebelum tenggat]
  N --> P[Perjalanan berlangsung]
  P --> Q[Perjalanan selesai dan riwayat tersimpan]
```

Jika jadwal tidak tersedia, tawarkan pilihan unit/tanggal alternatif berdasarkan perhitungan server atau konsultasi admin. Tidak ada jaminan slot sebelum reservasi benar-benar memperoleh hold. Pengajuan penawaran khusus tidak mengunci armada hingga penawaran diterima dan seluruh sumber daya berhasil dialokasikan.

### 8.2 Wizard reservasi

| Tahap | Data / interaksi | Validasi |
|---|---|---|
| 1. Jadwal | Mulai dan selesai (tanggal/jam), lokasi jemput, tujuan, penumpang | Mulai tidak lewat, selesai lebih besar dari mulai, kapasitas memadai |
| 2. Armada dan paket | Unit/tipe, paket aktif, jumlah unit bila didukung | Cek interval, buffer, ketersediaan unit dan konfigurasi paket |
| 3. Layanan tambahan | Foto, video, drone dan opsi lain aktif | Cek kompatibilitas, jumlah, ketersediaan kru/peralatan |
| 4. Detail pelanggan | Login, nama, WhatsApp, email, alamat jemput lengkap, itinerary, catatan, data penagihan bila diperlukan | Wajib sesuai tipe paket, batas panjang, email terverifikasi |
| 5. Tinjau dan ajukan | Rincian harga, DP, sisa, termasuk/tidak termasuk, kebijakan, persetujuan | Kalkulasi ulang server, versi kebijakan, idempotency key |
| 6. Pembayaran | Kode, tenggat, instruksi transfer, unggah bukti | Validasi slot, jumlah dan berkas; verifikasi admin |

Tombol kembali tidak menghapus isian valid; perubahan jadwal/paket memicu kalkulasi ulang. Bila harga berubah, tampilkan perubahan dan minta persetujuan ulang sebelum membuat reservasi. Kode reservasi unik contoh `HFR-202612-0001`, dibangkitkan secara aman oleh database; kode tidak boleh memberi akses publik ke detail.

### 8.3 Ketersediaan, kalender dan pencegahan double booking

**FR-BOOK-01** Ketersediaan berdasarkan unit, waktu mulai/selesai, buffer sebelum/sesudah, dan sumber daya yang diwajibkan paket. Gunakan rentang setengah terbuka `[mulai, selesai)` sehingga interval bersebelahan hanya diperbolehkan jika buffer mengizinkan. Jadwal perawatan, blok manual, hold aktif dan reservasi terkonfirmasi menjadi penghalang.

**FR-BOOK-02** Pencarian publik mengembalikan unit/slot yang bisa ditawarkan tanpa nama, alamat atau detail pemesan. Hasil pencarian bersifat informatif sampai transaksi penguncian berhasil.

**FR-BOOK-03** Penguncian slot atomik di PostgreSQL melalui fungsi transaksi/RPC server. Model `resources` menyatukan unit kendaraan, pengemudi, kru, dan peralatan yang harus dialokasikan. `resource_allocations` menyimpan rentang efektif termasuk buffer. Terapkan exclusion constraint GiST untuk sumber daya dan rentang yang bertabrakan pada status aktif (`held`, `confirmed`, `in_use`, `blocked`) dengan `btree_gist`. Dalam transaksi, kunci baris resource menurut urutan ID konsisten, bersihkan hold kedaluwarsa yang relevan, periksa ulang, lalu tulis reservasi, harga snapshot, seluruh alokasi dan audit. Jika satu alokasi gagal, rollback semua. Jangan mengandalkan pengecekan frontend atau query SELECT biasa.

**FR-BOOK-04** Hold mempunyai `expires_at` di server. Nilai durasi dapat diatur owner; default demo 60 menit. Worker terjadwal melepaskan hold kedaluwarsa dan mengubah status sesuai aturan. Proses pencarian/pembuatan juga memperhitungkan waktu kedaluwarsa secara server-side agar kegagalan scheduler tidak menyebabkan slot tidak dapat dipakai. Operasi pelepasan/pembayaran memakai transaksi dan locking yang sama.

**FR-BOOK-05** Bukti pembayaran yang berhasil disubmit sebelum tenggat dapat memperpanjang hold menjadi periode verifikasi terbatas (demo 24 jam, konfigurasi owner). Hanya bukti pertama yang berhak atas perpanjangan otomatis; unggahan ulang tidak memperpanjang tanpa persetujuan admin. Setelah tenggat verifikasi, slot boleh dilepas menurut kebijakan; bukti/transfer tidak otomatis hangus. Admin wajib menangani pembayaran terlambat melalui alokasi ulang yang aman atau refund. Jangan mengonfirmasi reservasi yang telah kehilangan slot secara otomatis.

**FR-BOOK-06** Booking dari WhatsApp/offline dimasukkan admin dengan sumber transaksi, pelanggan, jadwal dan harga snapshot; aturan konflik sama. Untuk pelanggan belum berakun, buat data kontak terpisah dan tautkan akun hanya melalui verifikasi kepemilikan; tidak membuat kata sandi atas nama pelanggan.

**FR-BOOK-07** Perubahan jadwal, unit atau kru diproses atomik; alokasi lama tidak dilepas permanen jika alokasi baru gagal. Admin mencatat alasan dan pelanggan mendapat pemberitahuan. Blok perawatan yang bertabrakan dengan reservasi aktif ditolak sampai ada penyelesaian jadwal.

**FR-BOOK-08** Reservasi standar boleh dikonfirmasi setelah DP/pembayaran minimum terverifikasi dan semua persyaratan terpenuhi. Kebutuhan khusus memerlukan persetujuan harga oleh pelanggan. Paket yang membutuhkan kru tanpa sumber daya terdaftar tidak boleh langsung dikonfirmasi.

### 8.4 Harga dinamis dan penawaran

Harga dihitung di server. Tidak ada tarif resmi hard-coded di frontend. Konfigurasi tarif mencakup per hari/per jam/per perjalanan, durasi minimum, tarif area/rute, akhir pekan/musim, biaya pengemudi, BBM, tol, parkir, overtime, layanan tambahan, diskon, pajak jika berlaku, serta biaya yang sudah termasuk paket. Biaya yang belum bisa dihitung harus ditandai “Memerlukan penawaran”, bukan nol secara diam-diam.

**Total = Tarif rental + biaya tambahan + layanan tambahan − diskon + pajak yang berlaku.**

Aturan kalkulasi: jumlah IDR disimpan sebagai integer rupiah (bigint), persentase dalam basis point atau numeric presisi tetap; gunakan pembulatan rupiah yang konsisten. Satuan durasi dan pembulatan hari/jam merupakan konfigurasi tarif. Diskon tidak membuat subtotal negatif. DP dihitung dari basis yang ditentukan konfigurasi; nominal DP tidak melebihi total. Pelunasan = total tagihan dikurangi pembayaran terverifikasi, memperhitungkan penyesuaian dan refund yang sah. Jangan gunakan bilangan floating-point untuk uang.

Simpan snapshot setiap komponen harga, durasi, kuantitas, pajak, persentase DP, versi aturan tarif dan kebijakan. Harga reservasi lama tidak berubah ketika katalog diperbarui. Perubahan biaya setelah persetujuan harus menghasilkan revisi/penyesuaian yang tercatat dan, jika menambah kewajiban pelanggan, membutuhkan persetujuan pelanggan. Penawaran admin memiliki nomor, masa berlaku, rincian, versi dan status; saat diterima, server memeriksa ulang jadwal dan menciptakan reservasi satu kali secara atomik.

### 8.5 Status dan transisi

Pisahkan status reservasi, pembayaran, dan operasional; jangan campur menjadi satu kolom.

| Status reservasi (kode internal) | Label Indonesia | Transisi yang diizinkan |
|---|---|---|
| `requested` | Menunggu Penawaran | `quoted`, `rejected`, `cancelled` |
| `quoted` | Penawaran Tersedia | `awaiting_payment`, `expired`, `cancelled`, `rejected` |
| `awaiting_payment` | Menunggu Pembayaran | `payment_review`, `confirmed` (pembayaran minimum nol yang sah), `expired`, `cancelled` |
| `payment_review` | Verifikasi Pembayaran | `confirmed`, `awaiting_payment`, `expired`, `cancelled` |
| `confirmed` | Terkonfirmasi | `in_progress`, `cancelled` melalui prosedur |
| `in_progress` | Sedang Berlangsung | `completed`; insiden ditangani lewat catatan operasional |
| `completed` | Selesai | Terminal; koreksi finance melalui penyesuaian terpisah |
| `expired` | Kedaluwarsa | Terminal; buat reservasi/alokasi baru jika disetujui |
| `rejected` | Ditolak | Terminal |
| `cancelled` | Dibatalkan | Terminal; refund dikelola terpisah |

Status pembayaran (agregat invoice): Belum Dibayar, Menunggu Verifikasi, DP Diterima, Dibayar Sebagian, Lunas, Pengembalian Diproses, Dikembalikan Sebagian, Dikembalikan Penuh. Status bukti transfer individual: Diajukan, Terverifikasi, Ditolak. Status operasional: Belum Dijadwalkan, Terjadwal, Siap Berangkat, Dalam Perjalanan, Selesai, Dibatalkan. Turunkan status agregat dari transaksi terverifikasi dan refund, bukan edit teks bebas. Jika DP diterima, status reservasi dapat Terkonfirmasi walaupun pembayaran belum Lunas. Semua transisi divalidasi di server dan direkam dalam audit.

## 9. Dashboard pelanggan

### 9.1 Halaman ringkasan

Tampilan personal, ringan dan berorientasi tindakan. Header “Halo, [Nama]”, status perjalanan terdekat, kartu jumlah reservasi aktif, pembayaran tertunda dan perjalanan selesai. Jika ada reservasi aktif, tampilkan kode, nama paket, tanggal, foto armada, status, total, sisa tagihan dan CTA relevan. Jika belum ada, tampilkan ajakan “Rencanakan Perjalanan Pertama Anda”.

Navigasi desktop sidebar/atas; mobile bottom navigation maksimum lima item: Beranda, Reservasi, Pembayaran, Notifikasi, Akun. Menu tambahan tersedia melalui Akun. Tombol pesan baru tetap mudah ditemukan.

| Menu | Fitur yang wajib berfungsi |
|---|---|
| Ringkasan | Reservasi terdekat, status, tenggat pembayaran, tindakan berikutnya, notifikasi |
| Reservasi Saya | Daftar aktif/riwayat, filter status, cari kode, detail dan pemesanan ulang dengan harga/jadwal baru |
| Detail Reservasi | Timeline status, itinerary, unit, paket, tambahan, rincian biaya, syarat snapshot, kontak bantuan |
| Penawaran | Lihat rincian dan masa berlaku, setujui atau tolak; tidak otomatis terkonfirmasi |
| Pembayaran | Tagihan, DP, pelunasan, instruksi, unggah bukti, status dan riwayat |
| Dokumen | Unduh invoice dan kuitansi resmi transaksi sendiri melalui akses terotorisasi |
| Notifikasi | Daftar pemberitahuan, tanda sudah dibaca, arahkan ke detail yang benar |
| Profil | Data akun, penagihan opsional, keamanan, privasi, keluar |
| Bantuan | Permintaan perubahan jadwal/pembatalan, kontak resmi, riwayat tiket |

Pelanggan hanya boleh melihat nama/kontak pengemudi pada perjalanan sendiri jika penugasan telah dipublikasikan untuk kebutuhan operasional. Tidak boleh mengubah tarif, pembayaran terverifikasi, alokasi kendaraan atau status perjalanan melalui browser. Permintaan perubahan/pembatalan dikirim sebagai tiket, bukan langsung mengubah jadwal yang sudah terkonfirmasi. Reservasi belum dibayar dapat dibatalkan sendiri bila aturan mengizinkan; alokasi dilepas atomik.

## 10. Dashboard admin / manajemen HIFARA

### 10.1 Ringkasan bisnis

Gunakan desain bento grid modern. Sidebar dikelompokkan: Ringkasan; Reservasi & Operasional; Armada & Kru; Penjualan & Keuangan; Website & Pengaturan. Header: periode, pencarian, notifikasi, profil. Mobile: drawer, kartu prioritas dan agenda hari ini.

| Komponen | Definisi metrik / sumber data |
|---|---|
| Nilai reservasi terkonfirmasi | Total harga snapshot reservasi terkonfirmasi, berlangsung dan selesai, berdasarkan tanggal konfirmasi; bukan pendapatan akuntansi |
| Penerimaan kas bersih | Transfer terverifikasi berdasarkan tanggal penerimaan dikurangi refund yang telah diselesaikan pada periode |
| Total reservasi | Jumlah reservasi unik berdasarkan tanggal pengajuan, seluruh kanal |
| Reservasi terkonfirmasi | Jumlah yang memperoleh konfirmasi dalam periode berdasarkan timestamp konfirmasi |
| Utilisasi armada | Total durasi alokasi perjalanan confirmed/in_use/completed (tanpa buffer), dibagi jam kapasitas terjadwal unit aktif setelah blok perawatan; potong interval ke periode, tampilkan N/A jika penyebut nol |
| Tagihan belum lunas | Saldo invoice aktif dan dapat ditagih per akhir periode, setelah pembayaran/refund dan penyesuaian; bukan hanya transaksi yang dibuat pada periode |
| Menunggu tindakan | Jumlah reservasi/penawaran/bukti transfer yang membutuhkan respons, saat ini |
| Keberangkatan hari ini | Perjalanan dengan tanggal mulai hari ini dalam WIB |

Filter hari, minggu, bulan, tahun dan rentang kustom; tampilkan label basis tanggal untuk setiap grafik/metrik. Grafik tren reservasi dan penerimaan, distribusi status, agenda unit, daftar transaksi terbaru, daftar verifikasi pembayaran, dan peringatan konflik/perawatan/tenggat. Delta terhadap periode sebelumnya hanya jika data pembanding tersedia. Semua bersumber dari database; empty state jika tidak ada data. Filter, pencarian, pagination dan ekspor CSV mengikuti hak akses.

### 10.2 Modul operasional dan administrasi

| ID | Modul | Fungsi minimum |
|---|---|---|
| ADM-01 | Reservasi | Daftar/filter, detail, buat offline, kirim penawaran, konfirmasi sesuai aturan, reschedule, pembatalan, catatan, audit |
| ADM-02 | Kalender | Hari/minggu/bulan dan agenda mobile; filter unit, pengemudi, kru; buat blok; lihat konflik; warna + label status |
| ADM-03 | Armada | CRUD unit/tipe, foto, kapasitas, fasilitas, kode internal, nomor polisi privat, tahun, status aktif, dokumen privat, riwayat rental |
| ADM-04 | Pengemudi & kru | Profil, kontak internal, keahlian, jadwal, status, penugasan, sumber daya/peralatan dokumentasi |
| ADM-05 | Perawatan | Jadwal servis, odometer opsional, biaya, catatan, blok kalender, peringatan tanggal dokumen/servis |
| ADM-06 | Paket & tarif | CRUD paket, layanan tambahan, aturan harga, DP, buffer, cakupan, publikasi dan versi tarif |
| ADM-07 | Pelanggan | Daftar, kontak, riwayat, pelanggan perusahaan, catatan internal, ekspor berizin; data minimum |
| ADM-08 | Penawaran & permintaan | Lead B2B/khusus, versi quotation, masa berlaku, kirim, status diterima/ditolak, konversi reservasi |
| ADM-09 | Pembayaran | Antrian bukti, rincian, verifikasi/tolak dengan alasan, catat pembayaran offline, riwayat, audit |
| ADM-10 | Invoice & refund | Buat invoice dari snapshot, kuitansi, penyesuaian, status, pengembalian dengan alasan dan bukti |
| ADM-11 | Laporan | Reservasi, penerimaan, outstanding, utilisasi, layanan tambahan; filter dan ekspor CSV |
| ADM-12 | CMS | Konten beranda, profil, paket/armada publik, galeri, FAQ, kontak, legal, SEO; draft, preview, publikasi |
| ADM-13 | Media | Unggah/kompres gambar, alt text, kategori, hapus hanya jika tidak dipakai atau dengan penggantian |
| ADM-14 | Pengaturan | Identitas perusahaan, rekening, tarif/pajak, DP, hold, jam layanan, buffer, notifikasi, kebijakan |
| ADM-15 | Pengguna & audit | Undangan admin, peran, MFA, nonaktifkan akun, log perubahan, filter dan detail audit |

Status armada operasional: Tersedia, Direservasi, Dalam Perjalanan, Perawatan, Tidak Aktif. Hitung status menurut jadwal pada waktu yang dipilih; admin dapat menetapkan aktif/nonaktif atau membuat blok, tidak menimpa status turunan dengan pilihan manual. Data kendaraan yang memiliki riwayat transaksi diarsipkan, bukan dihapus permanen. Jadwal pengemudi/kru menggunakan mekanisme konflik yang sama dengan armada.

## 11. Pembayaran, invoice dan refund

### 11.1 Pembayaran MVP

1. Setelah reservasi mendapat hold, pelanggan melihat instruksi transfer, rekening resmi yang telah diverifikasi owner, nominal, kode reservasi, dan tenggat. Rekening snapshot dipertahankan untuk tagihan terkait.
2. Pelanggan mengunggah bukti transfer (JPG/PNG/PDF, maksimum rekomendasi 5 MB), nominal yang diklaim, tanggal dan referensi opsional. Bukti tersimpan privat, bukan URL publik.
3. Admin keuangan memeriksa mutasi bank di luar sistem, mencocokkan nominal dan referensi, kemudian memverifikasi atau menolak dengan alasan. Upload bukan bukti pembayaran sah dengan sendirinya.
4. Server memastikan bukti tidak pernah diverifikasi dua kali, pembayaran tidak dihitung ganda, dan minimum pembayaran tercapai sebelum konfirmasi reservasi. Bila slot telah hilang, catat penerimaan secara benar tetapi jangan konfirmasi jadwal; buat tugas penyelesaian.
5. DP dan pelunasan dapat dicatat sebagai beberapa transaksi. Pelunasan mengikuti tenggat paket. Sisa dan status berasal dari ledger yang terverifikasi, bukan input status manual. Selisih lebih bayar dicatat sebagai kredit/refund yang harus ditangani.
6. Pembatalan dan refund mengikuti versi kebijakan yang disetujui. Admin merekam alasan, nominal, rekening tujuan yang diverifikasi, status dan bukti penyelesaian. Refund tidak melebihi jumlah pembayaran bersih yang dapat dikembalikan; lakukan secara atomik. Uang tidak otomatis dikirim oleh sistem pada MVP.

### 11.2 Dokumen transaksi

Invoice dan kuitansi memiliki nomor unik, identitas PT. Hilya Fatiyah Rachmat, identitas penagihan pelanggan, kode reservasi, tanggal, komponen biaya, DP, total, pembayaran, saldo, serta rekening resmi bila diperlukan. Kuitansi hanya diterbitkan untuk pembayaran terverifikasi. Dokumen dapat diunduh sebagai PDF melalui endpoint berizin atau dicetak dari tampilan transaksi yang aman. Simpan versi dokumen atau snapshot yang bisa dirender ulang; perubahan setelah terbit melalui revisi/nota penyesuaian, bukan diam-diam menimpa riwayat. Dokumen transaksi bukan faktur pajak resmi kecuali integrasi dan persyaratan resmi disepakati.

## 12. CMS, komunikasi dan SEO

CMS menyimpan konten terstruktur per bagian halaman, bukan editor HTML bebas. Admin dapat mengubah judul, deskripsi, gambar, urutan, CTA yang diizinkan, FAQ dan metadata tanpa mengubah layout. Draft, preview hanya bagi admin, publish/unpublish, riwayat versi dan rollback untuk konten penting. Perubahan tarif, kebijakan dan rekening hanya oleh peran yang berwenang. Sanitasi rich text dan validasi URL; kebijakan yang disetujui pelanggan memiliki versi immutable.

Notifikasi dalam aplikasi wajib tersedia untuk reservasi dibuat, penawaran tersedia, tenggat, bukti diterima, hasil verifikasi, konfirmasi, perubahan jadwal, pembatalan dan refund. Gunakan outbox database dengan event ID unik, retry dan pencatatan pengiriman. Email menggunakan adapter penyedia transaksional; mode lokal boleh menulis ke log pengembangan tanpa data sensitif. Di produksi, email wajib dikonfigurasi untuk verifikasi akun dan reset kata sandi. Jangan menandai terkirim jika provider belum menerima. WhatsApp MVP berupa link percakapan manual dengan pesan singkat yang tidak memuat data sensitif.

SEO publik: metadata unik per halaman, canonical URL, sitemap.xml, robots.txt, Open Graph, URL slug, heading semantik, alt text, halaman 404, structured data Organization/Service bila datanya valid. Portal pelanggan/admin dan halaman transaksi tidak diindeks (noindex dan autentikasi); robots.txt bukan kontrol akses. Gunakan kata kunci Sewa Hiace Premio, Rental Hiace Corporate, perjalanan dinas, rental dengan pengemudi dan dokumentasi. Kata kunci lokasi ditentukan setelah area operasional disetujui. Jangan membuat ulasan, rating atau alamat fiktif.

## 13. Arsitektur teknis yang direkomendasikan

Pilihan di bawah merupakan rancangan implementasi baru agar PRD bisa langsung digunakan oleh coding agent, bukan keputusan stack yang sudah disetujui owner.

| Lapisan | Teknologi |
|---|---|
| Aplikasi | Next.js App Router, TypeScript strict |
| UI | Tailwind CSS, komponen aksesibel berbasis shadcn/ui atau ekuivalen, Lucide Icons |
| Form | React Hook Form dan Zod, validasi ulang di server |
| Database | PostgreSQL melalui Supabase, migration SQL, RLS |
| Autentikasi | Supabase Auth, SSR session, email verification, admin MFA |
| Berkas | Supabase Storage, bucket publik khusus media terbit dan bucket privat untuk dokumen/bukti |
| Grafik | Recharts atau pustaka setara dengan tabel alternatif aksesibel |
| Pembayaran | Transfer manual, adapter gateway untuk fase 2 |
| Email | Supabase Auth email + adapter email transaksional untuk bisnis |
| Scheduler | Cron terautentikasi / scheduler database untuk expiry hold dan outbox |
| Pengujian | Vitest atau setara, Playwright E2E, integration test PostgreSQL nyata |
| Hosting | Vercel atau hosting Node.js yang kompatibel; Supabase untuk database/auth/storage |
| Repository & CI | GitHub, GitHub Actions |

Gunakan versi stabil yang saling kompatibel saat implementasi; simpan lockfile dan versi runtime. Tidak menggunakan GitHub Pages sebagai hosting full-stack karena proses reservasi memerlukan backend aman. Gunakan satu aplikasi modular (bukan microservices), SSR untuk halaman publik yang relevan dan cache yang terkendali untuk konten terbit. Data akun, pembayaran dan availability tidak boleh disajikan dari cache publik/stale. Semua operasi sensitif melewati route handler/server action terautentikasi dan transaksi database.

```mermaid
flowchart LR
  P[Website publik] --> W[Aplikasi Next.js]
  C[Dashboard pelanggan] --> W
  A[Dashboard admin] --> W
  W --> AU[Autentikasi dan RBAC]
  W --> DB[(PostgreSQL + RLS)]
  W --> ST[Penyimpanan media dan dokumen]
  DB --> J[Outbox dan scheduler]
  J --> E[Email transaksional]
  W -. Fase 2 .-> G[Payment gateway]
```

## 14. Struktur database minimum

Semua tabel domain memiliki UUID primary key, `created_at`, `updated_at` jika relevan, dan foreign key yang jelas. Waktu menggunakan `timestamptz`, uang integer rupiah, status enum/check constraint. Gunakan indeks untuk pencarian, status, tanggal, customer ID dan foreign key. RLS default deny untuk tabel privat. Data historis keuangan/alokasi tidak dihapus melalui CRUD umum.

| Tabel | Kolom / relasi utama |
|---|---|
| `profiles` | id → auth.users, name, email/contact, phone, billing_data, active |
| `roles`, `user_roles` | role, user_id, permission mapping |
| `customers` | id, profile_id nullable unique, contact, corporate_name, billing_data |
| `vehicle_types` | name, slug, capacity, facilities, description |
| `vehicles` | vehicle_type_id, resource_id, fleet_code unique, plate private, year, active |
| `vehicle_documents` | vehicle_id, storage_key, type, expires_at |
| `resources` | type vehicle/driver/crew/equipment, active, label, operating_schedule |
| `crew` | resource_id, name, contact, skills, type |
| `maintenance_records` | vehicle_id, allocation_id, start/end, odometer, cost, notes |
| `packages` | slug, name, description, duration_unit, min_duration, published, quote_required |
| `package_resources` | package_id, resource_type/skill, quantity |
| `addons`, `addon_resources` | layanan tambahan, unit harga, kebutuhan resource, published |
| `pricing_rules` | package/addon reference, version, rate, unit, valid_from/to, priority, rules |
| `bookings` | code unique, customer_id, package_id, start/end, pickup, destination, passengers, source, status, operational_status, confirmed_at, hold_until, terms_version_id |
| `booking_items` | booking_id, item_type, source_id, name_snapshot, qty, unit_amount, amount, rules_snapshot |
| `booking_price_versions` | booking_id, version, subtotal, discount, tax, total, dp_amount, currency, accepted_at |
| `resource_allocations` | resource_id, booking_id nullable, effective_range, status, expires_at, block_reason; exclusion constraint |
| `booking_status_history` | booking_id, from/to, actor_id, reason, event_at |
| `inquiries` | customer_id nullable, contact, type, trip_requirements, status |
| `quotes`, `quote_items` | inquiry_id/booking_request_id, version, code, expiry, total, status, item snapshots |
| `invoices`, `invoice_items` | booking_id, number unique, version, issue/due_date, total, account_snapshot, status, line snapshots |
| `payments` | invoice_id, claimed_amount, received_amount, channel, reference, proof_key, status, received_at, verified_at, verified_by |
| `refunds` | payment_id/invoice_id, amount, reason, status, proof_key, settled_at |
| `receipts` | payment_id unique, number unique, document_snapshot |
| `support_requests` | customer_id, booking_id nullable, category, message, status, assigned_to |
| `notifications`, `notification_outbox` | recipient_id, event_id unique per recipient/channel, payload minimum, read_at, attempts, next_retry_at |
| `cms_pages`, `cms_sections`, `cms_versions` | slug, structured content, draft/published version, editor |
| `media_assets` | storage_key, mime, alt_text, category, visibility |
| `faqs`, `gallery_items` | content, media_ref, ordering, published |
| `settings`, `policy_versions` | key/value typed, version, published_at, actor; kebijakan immutable setelah terbit |
| `consents` | profile_id, policy_version_id, accepted_at, purpose |
| `audit_logs` | actor_id, action, entity_type/id, before/after redacted, timestamp, request_id |
| `idempotency_keys` | actor_id, operation, key, request_hash, response_ref, expires_at; unique scope |

Relasi penting: satu pelanggan banyak reservasi; satu reservasi banyak item, versi harga, alokasi dan invoice; invoice banyak pembayaran; satu pembayaran dapat memiliki beberapa refund dengan batas nominal; reservasi banyak riwayat status. Ketersediaan merupakan hasil query alokasi, bukan tabel kalender yang diisi manual terpisah. Status invoice/nominal agregat dihitung dari ledger atau view terkontrol. Gunakan soft archive untuk data katalog yang direferensikan transaksi.

## 15. Kontrak API dan logika server

Gunakan REST route handlers atau server actions ekuivalen. Nama endpoint berikut menjadi kontrak implementasi. Semua input divalidasi Zod/server; respons error konsisten dengan `code`, `message` (Indonesia) dan `fieldErrors` bila perlu. HTTP 401 untuk belum login, 403 untuk tidak berizin, 404 untuk data tidak ditemukan/tidak dimiliki, 409 untuk bentrok slot/versi/status, 422 untuk validasi, 429 untuk pembatasan akses.

| Metode & endpoint | Akses | Fungsi |
|---|---|---|
| GET `/api/public/catalog` | Publik | Data katalog terbit saja |
| POST `/api/availability` | Publik, rate limit | Cek jadwal, alternatif unit, tanpa data pribadi |
| POST `/api/estimate` | Publik, rate limit | Estimasi server dengan item dan penanda perlu penawaran |
| POST `/api/inquiries` | Publik, anti-spam | Permintaan B2B/kontak; tanpa hold |
| POST `/api/bookings` | Pelanggan terverifikasi | Buat reservasi + hold atomik, idempotent |
| GET `/api/bookings` | Pelanggan | Daftar milik sendiri, pagination |
| GET `/api/bookings/[id]` | Pemilik data | Detail reservasi sendiri |
| POST `/api/bookings/[id]/cancel` | Pemilik data | Pembatalan yang diizinkan atau tiket |
| POST `/api/quotes/[id]/accept` | Pemilik data | Terima penawaran, cek dan kunci slot atomik |
| POST `/api/quotes/[id]/reject` | Pemilik data | Tolak penawaran |
| POST `/api/payments/upload` | Pemilik invoice | Unggah bukti privat dan buat pembayaran pending |
| GET `/api/invoices/[id]/pdf` | Pemilik / admin berizin | Invoice dari snapshot |
| GET `/api/receipts/[id]/pdf` | Pemilik / admin berizin | Kuitansi pembayaran terverifikasi |
| GET/PATCH `/api/me` | Pelanggan | Profil sendiri |
| GET/PATCH `/api/notifications` | Pengguna | Daftar / tandai dibaca milik sendiri |
| POST `/api/support` | Pelanggan | Tiket bantuan |
| GET `/api/admin/overview` | Admin berizin | KPI dari database |
| GET/POST `/api/admin/bookings` | Operasional/owner | Daftar dan booking offline |
| POST `/api/admin/bookings/[id]/transition` | Operasional/owner | Transisi status yang diizinkan |
| POST `/api/admin/bookings/[id]/reschedule` | Operasional/owner | Ganti jadwal atomik |
| GET `/api/admin/calendar` | Operasional/owner | Alokasi dan blok sesuai filter |
| POST `/api/admin/blocks` | Operasional/owner | Blok/perawatan dengan validasi konflik |
| POST `/api/admin/quotes` | Operasional/owner | Penawaran berversi |
| POST `/api/admin/payments/[id]/verify` | Keuangan/owner | Verifikasi idempotent dan konfirmasi bila memenuhi syarat |
| POST `/api/admin/payments/[id]/reject` | Keuangan/owner | Tolak bukti dengan alasan |
| POST `/api/admin/refunds` | Keuangan/owner | Catat proses/refund dengan batas nominal |
| GET `/api/admin/reports` | Peran sesuai laporan | Filter, agregasi, CSV |
| CRUD `/api/admin/{vehicles,crew,packages,addons,customers,maintenance}` | Peran sesuai modul | Pengelolaan data, audit, arsip |
| CRUD `/api/admin/{cms,media,settings,users}` | Peran sesuai modul | CMS, konfigurasi, akun dan izin |
| GET `/api/admin/audit` | Owner | Audit teredaksi |
| POST `/api/internal/jobs/expire-holds` | Scheduler terautentikasi | Pelepasan slot kedaluwarsa |
| POST `/api/internal/jobs/process-outbox` | Scheduler terautentikasi | Pengiriman dan retry notifikasi |

Endpoint CRUD perlu diimplementasikan dengan metode eksplisit GET/POST/PATCH/DELETE atau archive action sesuai data. Jangan memberi akses update generik ke kolom status/harga sensitif. Gunakan authorization object-level, scope RLS, transaksi dan idempotency key pada mutation kritis. Batasi fungsi RPC sensitif dari akses publik langsung; bila memakai SECURITY DEFINER, tetapkan search_path aman dan validasi identitas/hak akses di fungsi.

## 16. Keamanan, performa dan kualitas

- Gunakan HTTPS di produksi, cookie sesi aman sesuai mekanisme SSR auth, perlindungan CSRF pada mutasi berbasis cookie, validasi origin dan pengelolaan sesi. Terapkan CSP dan security headers yang sesuai aplikasi.
- Cegah IDOR, SQL injection, XSS, spam, brute force dan privilege escalation. Tidak boleh percaya role, harga, total atau customer_id yang dikirim frontend tanpa verifikasi server.
- RLS untuk data pelanggan, pembayaran, dokumen, alokasi dan CMS draft. Service role key hanya di server yang benar-benar membutuhkan; jangan gunakan prefix publik untuk secret. Uji akses langsung melalui API database juga.
- Upload privat: cek ukuran, MIME, signature file, nama acak, jangan menjalankan konten upload; file berisiko ditolak/karantina. Akses bukti transfer dengan URL signed berumur pendek setelah otorisasi. Batasi unduhan. Jangan simpan dokumen sensitif di repo.
- Audit append-only untuk perubahan harga, rekening, pembayaran, refund, penugasan, status, peran dan publikasi kebijakan. Redaksi kata sandi, token, nomor rekening penuh dan PII yang tidak diperlukan. Audit bukan tempat menyimpan bukti transfer mentah.
- Log terstruktur tanpa secret/PII yang tidak perlu, error monitoring, health check, backup database terjadwal, prosedur restore dan uji pemulihan. Retensi serta penghapusan data harus disetujui owner; dokumentasikan kebutuhan kepatuhan pelindungan data sebelum go-live.
- Target performa: halaman publik pada p75 pengguna aktual setelah data tersedia LCP ≤ 2,5 detik, INP ≤ 200 ms, CLS ≤ 0,1. Sebelum rilis, uji Lighthouse mobile sebagai indikator lab, optimasi ukuran gambar WebP/AVIF, lazy loading di bawah fold dan minimalkan JS.
- Target respons pencarian/estimasi p95 ≤ 1 detik pada skenario uji staging yang terdokumentasi (misalnya 20 pengguna bersamaan); ukur dan laporkan kondisi pengujian, bukan klaim SLA produksi.
- Data pribadi tidak dikirim ke analitik. Pasang rate limiting pada login, reset, inquiry, availability dan upload. Tetapkan batas kueri, pagination dan kuota storage.

## 17. Struktur proyek GitHub

Nama repositori yang disarankan: `hifara-web-platform`. Gunakan satu repositori privat selama pengembangan, dengan branch `main` terlindungi dan pull request yang lulus CI sebelum merge.

```text
hifara-web-platform/
├── README.md
├── AGENTS.md
├── docs/
│   ├── PRD.md
│   ├── arsitektur.md
│   ├── database.md
│   ├── panduan-admin.md
│   ├── deployment.md
│   └── UAT.md
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   ├── (auth)/
│   │   ├── akun/
│   │   ├── admin/
│   │   └── api/
│   ├── components/
│   │   ├── ui/
│   │   ├── public/
│   │   ├── booking/
│   │   ├── customer/
│   │   └── admin/
│   ├── features/
│   │   ├── auth/
│   │   ├── bookings/
│   │   ├── availability/
│   │   ├── pricing/
│   │   ├── fleet/
│   │   ├── finance/
│   │   ├── notifications/
│   │   └── cms/
│   ├── lib/
│   │   ├── supabase/
│   │   ├── permissions/
│   │   ├── validation/
│   │   └── formatters/
│   ├── types/
│   └── styles/
├── public/
│   └── images/
├── supabase/
│   ├── migrations/
│   ├── functions/         # Bila diperlukan
│   ├── config.toml
│   └── seed.sql          # Khusus pengembangan lokal
├── scripts/
│   └── bootstrap-admin.* # Undangan owner yang terkontrol
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── .github/workflows/ci.yml
├── .env.example
├── .gitignore
├── package.json
└── lockfile
```

### 17.1 Konfigurasi lingkungan

Buat `.env.example` tanpa secret nyata. Nama variabel dapat disesuaikan dengan implementasi, tetapi harus didokumentasikan. Contoh:

```dotenv
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
EMAIL_API_KEY=
EMAIL_FROM=
CRON_SECRET=
APP_ENV=development
ENABLE_DEMO_DATA=false
```

Gunakan kunci publik dan secret yang sesuai konfigurasi penyedia aktual. Secret tidak boleh ter-commit, ditampilkan ke browser, atau dicetak di log. Pisahkan database, akun, storage dan credential lokal, staging dan produksi. Akses CI produksi mengikuti approval deployment. Bila provider email belum dikonfigurasi, mode lokal menggunakan inbox pengujian; aplikasi produksi harus gagal aman bila konfigurasi autentikasi wajib belum lengkap.

### 17.2 Perintah dan dokumentasi

README dalam Bahasa Indonesia harus memuat prasyarat runtime, versi package manager, instalasi, konfigurasi Supabase lokal, migration, seed demo, pembuatan admin, menjalankan aplikasi, test dan deployment. Sediakan script `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:integration`, dan `test:e2e`. Dokumentasikan perintah migrasi/reset database secara eksplisit dengan peringatan bahwa reset hanya untuk lingkungan lokal. Jangan melakukan reset database produksi.

CI GitHub Actions minimal menjalankan instalasi berdasarkan lockfile, lint, typecheck, unit test, integration test terhadap database pengujian dengan migration baru, E2E kritis dan build produksi. Lindungi secret pada workflow pull request dari fork. Dokumentasi harus mencerminkan perintah yang benar-benar tersedia di repo, bukan daftar instruksi generik yang belum diuji.

### 17.3 Data demo untuk pengembangan

- Dua unit Hiace Premio simulasi (kode DEMO-001 dan DEMO-002), pengemudi dan kru simulasi untuk menguji jadwal multi-resource.
- Paket harian, perjalanan perusahaan dan antar-jemput simulasi. Tarif harian contoh Rp1.800.000, fotografi Rp750.000, videografi Rp1.250.000, drone Rp1.000.000, DP 55%; angka bersifat dummy, mengikuti konteks simulasi brief dengan pembulatan tarif harian untuk memudahkan pengujian.
- Contoh reservasi di setiap status, pembayaran pending/verified, maintenance, penawaran, pelanggan dan CMS berlabel demo. Gunakan tanggal relatif pada fixture test agar tidak langsung kedaluwarsa.
- Rekening simulasi harus jelas tidak dapat dipakai untuk transfer nyata. Jangan menyediakan nomor rekening, kontak, testimoni atau legalitas palsu yang terlihat resmi.
- Data demo hanya dimuat pada lingkungan pengembangan/staging yang sengaja diaktifkan. Produksi menggunakan data resmi, bukan hasil seed demo. Admin awal dibuat melalui undangan aman tanpa password hard-coded.

## 18. Urutan pengerjaan dan backlog implementasi

| Tahap | Pekerjaan | Bukti selesai |
|---|---|---|
| 1 — Fondasi | Repo, konfigurasi, design system, migration, Auth, RLS, RBAC, storage | Aplikasi lokal berjalan; pengujian hak akses dasar lulus |
| 2 — Website publik | Beranda, katalog, profil, layanan, legal, CMS dasar, responsivitas | Semua rute aktif; konten dari database; layout lulus uji mobile |
| 3 — Mesin reservasi | Availability, pricing, hold, alokasi, wizard, penawaran | Tes konflik paralel dan kalkulasi lulus |
| 4 — Portal pelanggan | Dashboard, detail, pembayaran, dokumen, notifikasi, bantuan | Alur pelanggan dari daftar sampai riwayat berjalan |
| 5 — Portal admin | Ringkasan, booking, kalender, armada, kru, maintenance, finance, laporan, CMS lengkap | Admin bisa mengelola transaksi online dan offline dari mobile |
| 6 — Kualitas dan peluncuran | Security review, E2E, a11y, performa, backup, CI, staging, UAT dan dokumentasi | Build lulus, UAT disetujui, konfigurasi resmi siap produksi |

Urutan tahap merupakan prioritas teknis, bukan janji durasi pengerjaan. Scope baru di luar MVP melalui change request dan persetujuan owner. Integrasi payment gateway, WhatsApp otomatis, portal driver dan fitur tambahan tidak boleh menghambat berfungsinya MVP manual.

## 19. Kriteria penerimaan dan pengujian (UAT)

Gunakan data simulasi terpisah. Setiap kasus wajib memiliki hasil aktual, status lulus/gagal, bukti tangkapan layar/log bila relevan, dan catatan perbaikan.

| ID | Skenario | Hasil yang wajib dicapai |
|---|---|---|
| UAT-01 | Akses website pada 320, 390, 768, 1024, 1440 px | Layout nyaman, navigasi berfungsi, tanpa overflow halaman yang tidak disengaja |
| UAT-02 | Daftar, verifikasi, masuk, lupa sandi, keluar | Alur aman, Bahasa Indonesia, sesi benar |
| UAT-03 | Pengunjung mulai booking lalu login | Pilihan non-sensitif sebelumnya tetap ada; harga/jadwal divalidasi ulang |
| UAT-04 | Pelanggan A mengakses URL/ID API pelanggan B | Ditolak tanpa membocorkan transaksi B |
| UAT-05 | Pelanggan membuka admin atau mencoba memberi role admin ke dirinya | Ditolak di server dan database |
| UAT-06 | Dua pelanggan memesan unit dan rentang sama secara paralel | Maksimal satu memperoleh hold; yang lain menerima konflik; tidak ada alokasi parsial |
| UAT-07 | Unit berbeda tetapi pengemudi/kru sama pada jam bertabrakan | Konflik ditolak; sumber daya alternatif dipilih hanya bila valid |
| UAT-08 | Waktu bersebelahan dan buffer berbeda | Hasil tepat sesuai rentang efektif |
| UAT-09 | Hold kedaluwarsa tanpa scheduler tepat waktu | Slot dapat diperoleh kembali secara aman oleh transaksi baru |
| UAT-10 | Hold dan verifikasi pembayaran terjadi bersamaan dengan expiry | Tidak ada booking terkonfirmasi tanpa alokasi aktif; saldo tetap benar |
| UAT-11 | Tarif berubah antara estimasi dan submit | Pelanggan diminta menyetujui tarif terbaru; snapshot lama tidak berubah |
| UAT-12 | Harga/DP dikirim ulang dengan nilai manipulasi frontend | Server memakai kalkulasi dan konfigurasi otoritatif |
| UAT-13 | Tombol submit diklik dua kali / request retry | Satu transaksi untuk idempotency key yang sama; tidak ada booking atau pembayaran ganda |
| UAT-14 | Ajukan perjalanan khusus, terima penawaran | Hold hanya dibuat setelah persetujuan dan pemeriksaan ulang; penawaran expired tidak dapat diterima |
| UAT-15 | Unggah bukti transfer valid/tidak valid | Berkas valid privat; file melebihi batas/tipe tidak sah ditolak |
| UAT-16 | Admin verifikasi DP dan kemudian pelunasan | Status booking dan pembayaran terpisah; receipt hanya untuk pembayaran terverifikasi |
| UAT-17 | Admin menolak bukti transfer | Alasan muncul pada dashboard pelanggan; status/tenggat sesuai aturan |
| UAT-18 | Verifikasi bukti yang sama dua kali | Tidak ada penerimaan ganda; audit konsisten |
| UAT-19 | Pembayaran diterima setelah slot hilang | Tidak otomatis mengonfirmasi; admin memperoleh tugas resolusi/alokasi ulang/refund |
| UAT-20 | Admin membuat reservasi offline yang bentrok | Aturan availability yang sama menolak konflik |
| UAT-21 | Reschedule ke slot yang tidak tersedia | Reservasi dan alokasi lama tetap utuh |
| UAT-22 | Maintenance pada waktu booking aktif | Ditolak sampai konflik terselesaikan; blok valid menutup slot |
| UAT-23 | Pembatalan dan refund sebagian/penuh | Slot dilepas sesuai kebijakan, ledger dan dokumen benar, refund berlebih ditolak |
| UAT-24 | Admin konten mencoba verifikasi pembayaran | Ditolak; admin keuangan dapat melakukannya sesuai izin |
| UAT-25 | CMS simpan draft, preview, publish, rollback | Publik hanya melihat versi terbit; draft tetap privat |
| UAT-26 | Filter dashboard, laporan, ekspor | Nilai cocok dengan fixture database dan basis periode terdokumentasi |
| UAT-27 | Unduh invoice, receipt, bukti milik pengguna lain | Ditolak; dokumen sendiri dapat diakses dengan aman |
| UAT-28 | Admin verifikasi transfer, booking dan kalender dari smartphone | Tindakan inti selesai tanpa desktop |
| UAT-29 | Gangguan jaringan/email | Pesan jelas, retry tidak menggandakan transaksi, outbox menyimpan kegagalan |
| UAT-30 | Keyboard, pembaca layar dasar, kontras, reduced motion | Form/menu/dialog dapat diakses dan status terbaca |
| UAT-31 | Pemeriksaan build, secrets, RLS dan backup/restore | CI lulus, tidak ada secret dalam bundle/repo, pemulihan staging diuji |
| UAT-32 | Produksi tanpa harga/rekening/kebijakan resmi | Booking berbayar tidak dibuka; pengunjung hanya melihat layanan yang sah dan dapat konsultasi |

### 19.1 Definisi selesai (Definition of Done)

- Semua fitur MVP yang disebutkan memiliki implementasi frontend dan backend, data nyata dari database, validasi dan penanganan error.
- Semua UAT kritis lulus, terutama otorisasi, double booking, pembayaran, privasi berkas dan mobile booking.
- Build produksi, CI, migration dari database kosong, dan proses deployment staging berhasil diuji.
- Tidak ada bug kritis, kerentanan kritis yang belum ditangani, tombol mati, placeholder legal yang terpublikasi, atau data demo yang dianggap nyata.
- Dokumen teknis, panduan admin, backup/restore, pengelolaan akses dan catatan keterbatasan tersedia.
- Owner menyetujui konten resmi, kebijakan, UAT dan peluncuran sebelum sistem produksi menerima transaksi.

## 20. Keputusan owner dan kesiapan produksi

PRD ini bisa digunakan untuk membangun dan menguji aplikasi dengan data demo. Namun peluncuran komersial tidak boleh dilakukan sebelum poin berikut dikonfirmasi. Semua default teknis yang baru ditambahkan dapat disesuaikan tanpa menulis ulang sistem inti.

| Keputusan / material | Status awal | Tindakan sebelum produksi |
|---|---|---|
| Logo, warna, tagline, foto asli armada | Belum dikonfirmasi | Unggah aset resmi dan setujui desain |
| Identitas legal, alamat, kontak, domain | Belum dikonfirmasi | Verifikasi data yang boleh dipublikasi |
| Unit armada, kapasitas, kru, jam operasional | Belum dikonfirmasi | Input sumber daya aktual dan kalender |
| Wilayah jemput/tujuan, jenis rental, kebijakan driver | Belum dikonfirmasi | Tentukan aturan paket dan layanan |
| Tarif, durasi, BBM/tol, overtime, pajak, diskon | Belum dikonfirmasi | Konfigurasi dan uji estimator aktual |
| DP, hold, batas waktu verifikasi, buffer | Belum dikonfirmasi | Setujui kebijakan operasional dan SLA |
| Rekening, pelunasan, pembatalan, refund | Belum dikonfirmasi | Verifikasi rekening resmi dan ketentuan |
| Layanan dokumentasi, kru/peralatan, izin drone | Belum dikonfirmasi | Aktifkan hanya layanan yang dapat dipenuhi |
| Legal/privasi/retensi, persetujuan pelanggan | Belum dikonfirmasi | Persetujuan kebijakan versi produksi |
| Peran admin, email, notifikasi, jam dukungan | Belum dikonfirmasi | Undang akun admin resmi, set MFA dan kanal |
| Hosting, biaya provider, kepemilikan repo/database | Belum dikonfirmasi | Gunakan akun perusahaan dan perjanjian akses |
| UAT, scope komersial, biaya, garansi, maintenance | Belum dikonfirmasi | Persetujuan tertulis pemilik dan developer |

Gunakan pengaturan `booking_enabled` yang default nonaktif di produksi. Hanya owner dapat mengaktifkan setelah konfigurasi resmi, rekening, syarat, privasi, tarif dan kapasitas terpenuhi. Jika tidak aktif, website tetap dapat menerima konsultasi/permintaan informasi sesuai kebijakan privasi yang sah; bila kebijakan belum tersedia, nonaktifkan pula pengumpulan data publik.

## 21. Hasil serah terima proyek

1. Source code lengkap di repositori GitHub milik perusahaan atau sesuai kesepakatan.
2. Website publik, portal pelanggan, portal admin dan backend terintegrasi.
3. Schema, migration, RLS, seed lokal dan konfigurasi storage.
4. Design system, aset resmi yang telah diberikan, semua halaman responsif.
5. Dokumen instalasi, arsitektur, API, pengelolaan admin, pengujian dan deployment.
6. Hasil CI/UAT, daftar keterbatasan, change log, prosedur backup/restore dan pengelolaan secret.
7. Lingkungan staging dan deployment produksi setelah persetujuan owner, beserta serah terima akses tanpa menaruh kredensial dalam dokumen publik.

## 22. Prompt eksekusi untuk GitHub coding agent

Simpan dokumen ini sebagai `docs/PRD.md`. Gunakan instruksi berikut pada agent yang memiliki akses repositori:

> Implementasikan HIFARA sesuai seluruh `docs/PRD.md`, dengan prioritas MVP. Bangun aplikasi full-stack Next.js + TypeScript + PostgreSQL/Supabase yang berfungsi, bukan desain statis. Gunakan Bahasa Indonesia pada seluruh UI pelanggan dan admin. Terapkan visual premium Navy–Champagne, bento grid, mobile-first mulai 320 px, serta dashboard pelanggan dan admin terintegrasi. Implementasikan autentikasi/RBAC/RLS, katalog/CMS, availability, harga server-side, reservasi hibrida, penguncian alokasi atomik, pembayaran transfer manual dengan verifikasi, invoice, notifikasi dan laporan. Buat struktur repo, migration, seed demo lokal, `.env.example`, README, CI, dan pengujian unit/integrasi/E2E sesuai PRD. Jangan memasukkan secret, data pribadi nyata, tarif atau kebijakan fiktif ke produksi. Semua keputusan yang menunggu owner gunakan konfigurasi demo yang jelas, dan nonaktifkan booking produksi sampai disetujui. Kerjakan per tahap, jalankan lint/typecheck/test/build, dokumentasikan hasil aktual dan kendala. Jangan menyatakan fitur selesai apabila belum diimplementasikan atau diuji. Jangan deploy produksi atau membuat transaksi nyata tanpa persetujuan owner. Jika integrasi eksternal belum tersedia, buat adapter dan mode pengembangan yang jelas; jangan menyimulasikan keberhasilan produksi. Hasil akhir harus dapat dijalankan oleh developer lain dari repositori dan dokumentasi.

---

**Persetujuan:** PRD v2.0 adalah rancangan pengembangan berbasis brief HIFARA v1.0 dan arahan tambahan mengenai login, dashboard pelanggan, dashboard admin serta responsivitas. Keputusan desain teknis, login sebelum reservasi final, tarif demo dan aturan default bukan konfirmasi kebijakan bisnis resmi. Pemilik menyetujui konfigurasi, scope, UAT dan peluncuran secara terpisah.
