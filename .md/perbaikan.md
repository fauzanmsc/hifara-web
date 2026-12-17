# Prompt Perbaikan Website HIFARA

Perbarui source code website rental mobil HIFARA yang sudah ada. Fokuskan pekerjaan pada katalog kendaraan, informasi harga, perencanaan perjalanan, dan permintaan booking melalui WhatsApp.

Pelajari struktur proyek, komponen, routing, database, autentikasi, dan sistem desain sebelum mengubah kode. Pertahankan branding, warna, tipografi, dan pola navigasi. Gunakan kembali komponen yang tersedia dan kerjakan perubahan langsung pada proyek yang ada.

## 01. Katalog unit kendaraan

### Informasi harga

- Hilangkan nominal harga sewa, harga mulai dari, dan estimasi biaya dari seluruh halaman publik.
- Ganti area harga pada setiap kartu kendaraan dengan tombol **Chat untuk Info Harga** berikon WhatsApp.
- Saat tombol diklik, buka WhatsApp admin dengan nama unit yang dipilih dalam pesan.
- Pertahankan tombol **Booking Unit** sebagai tindakan terpisah yang membuka formulir khusus unit.
- Pertahankan harga di database dan dashboard admin untuk pengelolaan internal. Batasi akses data harga pada pengguna yang berwenang.

Gunakan templat berikut. Ganti seluruh penanda dalam kurung kurawal dengan data aktual sebelum membuka WhatsApp.

```text
Halo Admin HIFARA!

Saya tertarik untuk menyewa kendaraan berikut.

Unit : {nama_unit}

Mohon informasi mengenai harga sewa, fasilitas, dan ketentuan penyewaan unit tersebut.

Terima kasih.
```

### Durasi sewa

Terapkan standar **12 jam per hari** di katalog, detail kendaraan, paket layanan, halaman booking, FAQ, syarat dan ketentuan, serta informasi penyewaan lainnya. Periksa juga logika yang masih mengasumsikan satu hari sewa selama 24 jam.

> Durasi sewa standar adalah 12 jam per hari. Untuk kebutuhan di luar durasi tersebut, silakan konsultasikan dengan admin kami.

## 02. Rencanakan Perjalanan Anda

Ganti judul section **Cek Ketersediaan Alphard & Hiace Premio** menjadi **Rencanakan Perjalanan Anda**.

> Tentukan lokasi dan jadwal perjalanan Anda. Tim kami siap membantu menemukan kendaraan yang sesuai dengan kebutuhan Anda.

Tampilkan hanya empat field berikut di beranda.

| Field | Komponen | Status |
| --- | --- | --- |
| Dari Mana? | Input manual dengan saran lokasi | Wajib |
| Ke Mana? | Input manual dengan saran lokasi | Wajib |
| Tanggal Mulai | Date picker | Wajib |
| Tanggal Selesai | Date picker | Wajib |

Hapus input jumlah penumpang dan pilihan durasi sewa. Tempatkan data customer di halaman booking unit.

### Pencarian lokasi

- Tampilkan daftar saran saat pengguna mengetik. Prioritaskan lokasi di Indonesia.
- Dukung pencarian kota, kecamatan, alamat, hotel, bandara, stasiun, dan destinasi wisata.
- Gunakan Google Places API atau layanan autocomplete yang kompatibel dengan proyek.
- Terima alamat yang diketik manual tanpa mewajibkan pemilihan saran. Pertahankan input jika layanan gagal atau lokasi tidak ditemukan.
- Gunakan komponen yang sama pada halaman booking.

### Pemilihan tanggal

- Gunakan date picker dengan format tanggal Bahasa Indonesia.
- Tanggal mulai paling awal adalah hari ini.
- Tanggal selesai boleh sama dengan atau setelah tanggal mulai.
- Validasi ulang tanggal selesai ketika tanggal mulai berubah.

### Tombol konsultasi

Gunakan **Konsultasikan Perjalanan via WhatsApp**. Setelah validasi berhasil, langsung buka WhatsApp admin dengan pesan berikut.

```text
Halo Admin HIFARA!

Saya ingin berkonsultasi mengenai kebutuhan transportasi untuk perjalanan saya.

*DETAIL PERJALANAN*

📍 Lokasi Penjemputan
{lokasi_penjemputan}

🏁 Tujuan Perjalanan
{tujuan}

📅 Tanggal Mulai
{tanggal_mulai}

📅 Tanggal Selesai
{tanggal_selesai}

Mohon informasi mengenai rekomendasi unit, ketersediaan kendaraan, dan penawaran harga untuk perjalanan tersebut.

Terima kasih.
```

## 03. Halaman booking unit

Arahkan tombol **Booking Unit** ke halaman khusus kendaraan yang dipilih. Ikuti pola routing proyek, misalnya `/booking/toyota-alphard` dan `/booking/toyota-hiace-premio`. Ambil unit secara dinamis dari sumber data yang sudah tersedia.

### A. Informasi kendaraan

Tampilkan foto utama, galeri, nama, tipe, varian, deskripsi singkat, kapasitas penumpang dan bagasi, transmisi, tahun kendaraan jika tersedia, serta fasilitas unit. Pisahkan **Sudah Termasuk** dan **Belum Termasuk** sesuai data aktual. Cantumkan standar sewa 12 jam per hari.

Tampilkan kapasitas penumpang sebagai spesifikasi saja. Hapus input jumlah penumpang dari formulir.

### B. Data customer

| Field | Tipe input | Status |
| --- | --- | --- |
| Nama Lengkap | Text | Wajib |
| Nomor Handphone (WhatsApp) | Tel | Wajib |
| Email | Email | Opsional |

- Tandai field wajib dengan bintang merah dan atribut aksesibilitas yang sesuai.
- Tolak nama kosong atau berisi spasi saja.
- Validasi nomor WhatsApp dan dukung format 08xxx, 628xxx, serta +628xxx.
- Validasi email hanya jika diisi.
- Tampilkan pesan kesalahan berbahasa Indonesia di dekat field terkait.

### C. Jadwal penyewaan

| Field | Komponen | Status |
| --- | --- | --- |
| Tanggal Mulai | Date picker | Wajib |
| Tanggal Selesai | Date picker | Wajib |
| Jam Mulai | Time picker | Wajib |
| Jam Selesai | Time picker | Wajib |

Hapus seluruh pilihan paket durasi, termasuk 6 jam, 12 jam, 24 jam, dan Full Day. Pertahankan kedua input jam. Gunakan aturan tanggal dari bagian 02. Pastikan gabungan tanggal dan jam selesai berada setelah waktu mulai.

> Durasi sewa standar 12 jam per hari. Kebutuhan tambahan waktu akan dikonfirmasi oleh admin.

Jika jadwal dalam satu hari melebihi 12 jam, tampilkan pemberitahuan dan tetap izinkan pengajuan. Jangan menghitung biaya tambahan secara otomatis.

### D. Detail perjalanan

| Field | Komponen | Status |
| --- | --- | --- |
| Dari Mana? | Input manual dengan saran lokasi | Wajib |
| Ke Mana? | Input manual dengan saran lokasi | Wajib |
| Catatan Tambahan | Textarea | Opsional |

Gunakan placeholder berikut untuk catatan.

> Tuliskan kebutuhan khusus atau informasi tambahan mengenai perjalanan Anda.

### E. Layanan tambahan

> Lengkapi perjalanan Anda dengan layanan tambahan sesuai kebutuhan.

Gunakan kartu dengan checkbox yang memungkinkan pengguna memilih beberapa layanan atau mengosongkan pilihan. Tampilkan indikator pilihan, ikon, dan deskripsi singkat jika tersedia.

Ambil layanan aktif dari website atau database dan hubungkan dengan dashboard admin jika tersedia. Tampilkan dokumentasi foto, video, fotografer, videografer, drone, dekorasi kendaraan, dan layanan lain hanya jika benar-benar tersedia. Sembunyikan harga. Jika daftar layanan kosong, tetap izinkan pengajuan.

## 04. Layout dan pengalaman pengguna

### Desktop

| Kolom kiri (40%) | Kolom kanan (60%) |
| --- | --- |
| Foto dan galeri | Data customer |
| Nama dan spesifikasi | Jadwal penyewaan |
| Fasilitas kendaraan | Detail perjalanan |
| Layanan yang termasuk dan tidak termasuk | Layanan tambahan dan catatan |
| Ketentuan sewa | Ringkasan dan tombol WhatsApp |

Gunakan posisi sticky pada informasi kendaraan jika seluruh konten tetap dapat diakses.

### Mobile

Gunakan satu kolom dengan urutan berikut.

1. Foto dan galeri kendaraan
2. Nama dan spesifikasi
3. Fasilitas serta rincian layanan yang termasuk dan tidak termasuk
4. Data customer
5. Jadwal penyewaan
6. Detail perjalanan
7. Layanan tambahan
8. Catatan tambahan
9. Ringkasan perjalanan
10. Tombol WhatsApp

Gunakan accordion untuk detail kendaraan yang panjang. Pastikan tombol utama di bagian bawah layar tidak menutupi konten, pesan validasi, atau keyboard.

## 05. Ringkasan perjalanan

Perbarui **Ringkasan Perjalanan** secara langsung ketika pengguna mengubah formulir. Tampilkan unit, nama, nomor WhatsApp, lokasi penjemputan, tujuan, tanggal dan jam mulai serta selesai, layanan tambahan, dan catatan.

Hilangkan subtotal, estimasi biaya, total pembayaran, dan nominal harga lainnya. Letakkan keterangan berikut sebelum tombol utama.

> Ketersediaan kendaraan dan penawaran harga akan dikonfirmasi langsung oleh tim HIFARA melalui WhatsApp.

## 06. Integrasi WhatsApp untuk booking

Gunakan tombol **Cek Ketersediaan via WhatsApp** dengan ikon WhatsApp. Validasi data, arahkan fokus ke kesalahan pertama jika ada, lalu susun pesan berdasarkan isian terbaru. Ikuti alur konfirmasi pada bagian 07.

```text
Halo Admin HIFARA! 👋

Saya ingin melakukan pengecekan ketersediaan kendaraan dengan detail berikut.

*DATA CUSTOMER*
Nama : {nama}
WhatsApp : {nomor_whatsapp}
Email : {email}

*UNIT KENDARAAN*
Unit : {nama_unit}
Durasi Standar : 12 jam/hari

*JADWAL PENYEWAAN*
Tanggal Mulai : {tanggal_mulai}
Jam Mulai : {jam_mulai} {zona_waktu}

Tanggal Selesai : {tanggal_selesai}
Jam Selesai : {jam_selesai} {zona_waktu}

*DETAIL PERJALANAN*
📍 Dari : {lokasi_penjemputan}
🏁 Ke : {tujuan}

*LAYANAN TAMBAHAN*
{daftar_layanan}

*CATATAN TAMBAHAN*
{catatan}

Mohon informasi mengenai ketersediaan unit dan penawaran harga terbaik untuk kebutuhan perjalanan tersebut.

Terima kasih.
```

- Gunakan nomor WhatsApp admin dari konfigurasi terpusat atau environment variable proyek.
- Gunakan `encodeURIComponent()` pada isi pesan dan uji di WhatsApp Mobile serta WhatsApp Web.
- Format tanggal dalam Bahasa Indonesia dan jam sesuai zona waktu operasional.
- Hapus baris email jika kosong. Hapus seluruh bagian catatan jika kosong.
- Tulis setiap layanan terpilih pada baris tersendiri dengan tanda ✓. Jika kosong, tulis “Tidak ada”.
- Sediakan tombol untuk membuka ulang WhatsApp bila pengalihan gagal. Pertahankan data formulir.

## 07. Pop-up konfirmasi

Gunakan modal sesuai status aktual permintaan, dengan ikon yang relevan, animasi ringan, dan gaya visual HIFARA.

### Jika permintaan berhasil tersimpan dan dapat diakses admin

Tampilkan konfirmasi setelah backend mengembalikan hasil berhasil. Buka WhatsApp dengan detail yang sudah disiapkan dan sediakan tautan untuk membukanya kembali.

**Permintaan Anda Berhasil Dikirim!**

> Terima kasih telah memilih HIFARA. Tim kami akan segera menghubungi Anda melalui WhatsApp untuk mengonfirmasi ketersediaan kendaraan dan memberikan penawaran harga terbaik.

Sediakan tombol **Kembali ke Beranda** dan **Lihat Unit Lainnya**. Jika penyimpanan gagal, tampilkan pesan kesalahan dan opsi mencoba kembali tanpa menghapus isian.

### Jika sistem hanya membuka WhatsApp

**Satu Langkah Lagi!**

> Detail perjalanan Anda sudah kami siapkan. Silakan kirim pesan melalui WhatsApp agar tim HIFARA dapat segera membantu mengonfirmasi ketersediaan kendaraan dan penawaran harga.

Sediakan tombol **Lanjutkan ke WhatsApp** dan **Kembali ke Formulir**. Pembukaan WhatsApp hanya menyiapkan pesan. Jangan menyatakan pesan terkirim tanpa verifikasi atau menyatakan kendaraan sudah dipesan.

## 08. Database dan dashboard admin

Jika sistem booking dan dashboard admin sudah tersedia, petakan kebutuhan berikut ke skema yang ada. Gunakan kembali kolom yang setara.

| Field | Keterangan |
| --- | --- |
| booking_id | Identitas permintaan |
| vehicle_id | Referensi kendaraan |
| customer_name | Nama customer |
| customer_phone | Nomor WhatsApp |
| customer_email | Email opsional |
| pickup_location | Lokasi penjemputan |
| destination | Tujuan perjalanan |
| start_date | Tanggal mulai |
| end_date | Tanggal selesai |
| start_time | Jam mulai |
| end_time | Jam selesai |
| additional_services | Layanan tambahan |
| customer_notes | Catatan opsional |
| status | Status permintaan |
| created_at | Waktu pengajuan |

Jika kompatibel, gunakan status Permintaan Baru, Sedang Diproses, Menunggu Konfirmasi, Dikonfirmasi, Selesai, dan Dibatalkan.

Permintaan baru tidak boleh mengunci ketersediaan unit sebelum konfirmasi admin. Pastikan validasi backend dan batasan database tidak lagi mewajibkan jumlah penumpang atau paket durasi. Pertahankan data historis. Gunakan migrasi aman yang memperhitungkan tabel dan kolom yang sudah ada.

## 09. Alur pengguna

```mermaid
flowchart TD
    A[Katalog kendaraan] --> B[Chat untuk Info Harga]
    B --> C[WhatsApp admin]
    D[Beranda] --> E[Rencanakan Perjalanan Anda]
    E --> F[Isi lokasi dan tanggal]
    F --> G[Validasi konsultasi]
    G -->|Valid| C
    G -->|Perlu koreksi| F
    A --> H[Booking Unit]
    H --> I[Detail unit dan formulir]
    I --> J[Ringkasan perjalanan]
    J --> K[Cek ketersediaan]
    K -->|Perlu koreksi| I
    K -->|Valid| L{Penyimpanan tersedia?}
    L -->|Ya| M[Simpan permintaan]
    M -->|Berhasil| N[Konfirmasi permintaan]
    M -->|Gagal| O[Tampilkan opsi coba lagi]
    O --> I
    N --> C
    L -->|Tidak| P[Lanjutkan ke WhatsApp]
    P --> C
```

## 10. Standar implementasi dan pengujian

Pertahankan framework, autentikasi, fitur admin, dan kompatibilitas GitHub serta Vercel. Gunakan komponen bersama. Terapkan validasi di frontend dan backend yang tersedia, cegah pengajuan ganda, dan lindungi data pribadi customer. Jangan mengekspos harga internal melalui API publik atau data halaman.

Gunakan bahasa Indonesia yang profesional, tata letak responsif, dan gaya visual konsisten. Sediakan tampilan saat memuat, hover, fokus, kesalahan, dan pengiriman berlangsung. Pastikan seluruh tombol dan tautan berfungsi.

### Kriteria penerimaan

- [ ] Harga tersembunyi dari halaman dan API publik serta tetap tersedia untuk admin berwenang.
- [ ] Chat untuk Info Harga membawa nama unit yang benar.
- [ ] Standar sewa konsisten 12 jam per hari.
- [ ] Beranda menampilkan judul baru dan hanya empat input perjalanan.
- [ ] Saran lokasi dan input manual berfungsi, termasuk saat API gagal.
- [ ] Input jumlah penumpang dan pilihan durasi sudah dihapus.
- [ ] Booking Unit membuka halaman kendaraan yang tepat, lengkap dengan foto, spesifikasi, fasilitas, dan rincian layanan.
- [ ] Nama dan WhatsApp wajib diisi. Email kosong diterima.
- [ ] Tanggal lampau dan rentang waktu terbalik ditolak. Sewa pada hari yang sama dapat diajukan.
- [ ] Rentang lebih dari 12 jam dalam sehari memunculkan informasi tanpa menghalangi pengajuan.
- [ ] Pengguna dapat memilih nol, satu, atau beberapa layanan aktif.
- [ ] Ringkasan dan pesan WhatsApp mengikuti perubahan terakhir.
- [ ] Ketiga alur WhatsApp diuji, termasuk data opsional kosong dan alamat dengan karakter khusus.
- [ ] Modal sesuai status aktual dan pengajuan ganda dicegah.
- [ ] Permintaan baru tidak otomatis mengunci unit.
- [ ] Tampilan desktop, tablet, dan mobile berfungsi tanpa elemen tertutup.
- [ ] Fitur sebelumnya tetap berjalan, tanpa tautan rusak atau kesalahan konsol terkait perubahan.
- [ ] Production build berhasil.

## 11. Hasil yang harus diserahkan

Implementasikan perubahan langsung pada source code dan serahkan hasil berikut.

1. Source code lengkap yang siap diunggah ke GitHub dan di-deploy ke Vercel.
2. Ringkasan perubahan per halaman dan komponen.
3. Daftar file yang ditambahkan dan dimodifikasi.
4. Migrasi SQL jika skema berubah.
5. Daftar environment variable yang diperlukan tanpa nilai rahasia.
6. Panduan konfigurasi WhatsApp dan autocomplete lokasi.
7. Hasil pengujian fitur dan production build. Sebutkan pengujian yang belum dapat dijalankan beserta alasannya.
