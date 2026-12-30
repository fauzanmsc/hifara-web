# Brief Pengembangan Fitur: Kemitraan R2R (Rental to Rental) - HIFARA

Dokumen ini merupakan spesifikasi pengembangan fitur **Kemitraan R2R (Rental to Rental)** untuk ekosistem portal pelanggan dan dashboard admin **HIFARA (PT. Hilya Fatiyah Rachmat)**.

---

## 1. Tujuan, Posisi Mitra & Batasan Ruang Lingkup (Scope)

### Posisi & Relasi Bisnis
Secara prinsip sistem, **status Mitra R2R hampir sama dengan Customer**, perbedaannya adalah Mitra R2R telah terverifikasi sebagai rekanan bisnis rental/travel sehingga memperoleh **Dashboard Khusus Mitra R2R** untuk membooking langsung unit yang tersedia di HIFARA serta memantau tagihan/pembayarannya secara terstruktur.

```text
HIFARA (Penyedia Unit)  <----->  Mitra R2R (Pemesan / Penyewa Unit dari HIFARA)
                                        |
                                        x  Customer Akhir milik Mitra (DI LUAR RUANG LINGKUP SISTEM)
```

### Batasan Ruang Lingkup (Out of Scope)
- Sistem **hanya mencakup hubungan transaksi antara HIFARA dengan Mitra R2R** (ketersediaan unit, pemesanan langsung oleh mitra, riwayat pemakaian unit, penagihan/utang mitra ke HIFARA, dan validasi pembayaran oleh Admin HIFARA).
- Sistem **tidak mencakup** proses bisnis, harga jual kembali, jadwal, maupun data transaksi antara Mitra R2R dengan *end-customer* (pelanggan langsung milik Mitra). Seluruh urusan dengan pelanggan akhir sepenuhnya menjadi tanggung jawab Mitra di luar sistem HIFARA.

---

## 2. Alur Kerja Utama (End-to-End Flow)

1. **Registrasi & Login Akun** -> Calon mitra mendaftar akun atau login di portal HIFARA (menggunakan sistem akun yang sama seperti customer), lalu membuka menu **Kemitraan R2R** dan mengajukan pendaftaran kemitraan.
2. **Verifikasi & Approval Admin HIFARA** -> Pengajuan masuk ke Dashboard Admin dengan status `Menunggu Persetujuan`. Admin meninjau Data Diri PIC, Nama CV/PT/Bisnis, dan Alamat Kantor, lalu memilih **Setujui** atau **Tolak** (dengan catatan).
3. **Akses Dashboard Khusus Mitra R2R** -> Setelah disetujui, akun tersebut aktif sebagai **Mitra R2R** dan dapat masuk ke **Dashboard Monitoring & Booking R2R**.
4. **Booking Langsung Unit Tersedia** -> Dari dashboard khusus, Mitra R2R dapat melihat unit HIFARA yang tersedia sesuai tanggal dan langsung melakukan booking unit untuk kebutuhan R2R.
5. **Monitoring Pemakaian & Beban Biaya (Utang Mitra)** -> Setiap booking R2R langsung tercatat pada daftar unit aktif/riwayat pemakaian serta membentuk catatan tagihan/utang mitra ke HIFARA dengan status:
   - `Pending` (tagihan berjalan, belum dibayar & belum jatuh tempo)
   - `Menunggu Validasi` (mitra sudah mengunggah bukti transfer, menunggu cek admin)
   - `Paid` (lunas & sudah divalidasi oleh Admin HIFARA)
   - `Overdue` (melewati tanggal jatuh tempo dan belum lunas)
6. **Upload Bukti & Validasi Admin** -> Mitra mengunggah bukti transfer wajib ke rekening resmi **PT HIFARA GROUP**. Admin HIFARA memvalidasi bukti tersebut di Dashboard Admin -> status berubah menjadi `Paid` dan otomatis masuk ke Laporan Keuangan HIFARA.

---

## 3. Rincian Fitur per Modul

### A. Registrasi & Pengajuan Kemitraan R2R (`/kemitraan-r2r`)
- **Halaman Informasi Kemitraan R2R**: Penjelasan singkat kerja sama R2R HIFARA dan tombol **Daftar / Ajukan Kemitraan**.
- **Formulir Pengajuan Kemitraan** *(wajib login menggunakan akun user)*:
  - **Data Diri PIC**: Nama Lengkap\*, Jabatan, Nomor WhatsApp Aktif\*, Email\*, Upload KTP PIC (opsional/sesuai kebijakan).
  - **Data Usaha / Bisnis**: Nama CV / PT / Nama Bisnis Rental\*, Bentuk Usaha (`Perorangan / CV / PT`), Alamat Lengkap Kantor / Garasi\*, Kota/Domisili, dan Catatan Kebutuhan Armada (opsional).
  - **Persetujuan Ketentuan**: Checkbox persetujuan ketentuan kemitraan R2R & Payment Terms resmi PT HIFARA GROUP.
- **Pelacakan Status Pengajuan**: Pemohon melihat status pengajuannya (`Menunggu Persetujuan`, `Disetujui`, atau `Ditolak` beserta alasan & opsi ajukan ulang).

---

### B. Dashboard Khusus Mitra R2R (`/mitra` atau `/akun/mitra-r2r`)
Berbasis struktur portal customer yang diperluas khusus bagi akun mitra berstatus **`Disetujui / Aktif`**:

1. **Ringkasan KPI Mitra**
   - **Unit Sedang Dirental**: Jumlah unit HIFARA yang sedang aktif dipakai mitra.
   - **Total Riwayat Pemakaian**: Akumulasi seluruh booking unit yang pernah dilakukan mitra.
   - **Total Utang / Tagihan Berjalan**: Total beban biaya berstatus `Pending` + `Overdue` + `Menunggu Validasi`.
   - **Total Sudah Dibayar (`Paid`)**: Akumulasi pembayaran yang sudah divalidasi lunas oleh HIFARA.
   - **Peringatan Jatuh Tempo (`Overdue`)**: Penanda khusus jika terdapat tagihan yang melewati tanggal jatuh tempo.

2. **Booking Langsung Unit Tersedia di HIFARA**
   - Fitur utama pembeda Mitra R2R: mitra dapat melihat katalog unit HIFARA yang **tersedia pada rentang tanggal pilihan** (terhubung ke pengecekan jadwal anti-bentrok yang sama dengan sistem utama).
   - Mitra dapat langsung melakukan booking unit (1 atau lebih unit / jadwal sewa, lokasi serah terima / penjemputan, catatan operasional) tanpa perlu mengisi ulang data identitas bisnis.
   - Pesanan langsung tercatat sebagai **Booking R2R** atas nama Mitra terkait (tidak mencatat data pelanggan akhir milik mitra).

3. **Monitoring Unit Aktif & Riwayat Pemakaian Unit**
   - Daftar unit yang sedang dirental maupun riwayat pemakaian sebelumnya dari HIFARA.
   - Menampilkan: Kode Booking/Invoice, Foto & Nama Unit (Hiace Premio, Alphard/Vellfire, Innova Reborn/Zenix, Mercedes-Benz), Tanggal Mulai-Selesai & Durasi, Driver yang ditugaskan HIFARA (jika termasuk driver), Status Layanan (`Terjadwal`, `Berlangsung`, `Selesai`), serta akses lihat/unduh Invoice resmi.

4. **Tagihan & Pembayaran Mitra (Beban Biaya / Utang ke HIFARA)**
   - Menampilkan seluruh rincian beban biaya/utang mitra per transaksi lengkap dengan **Tanggal Jatuh Tempo (*Due Date*)** dan badge status:
     - `Pending` - belum dibayar, belum jatuh tempo
     - `Menunggu Validasi` - bukti bayar sudah dikirim, menunggu verifikasi admin
     - `Paid` - sudah dibayar & tervalidasi lunas oleh Admin HIFARA
     - `Overdue` - melewati jatuh tempo dan belum lunas
   - Fitur **Konfirmasi & Upload Bukti Pembayaran**:
     - Menampilkan detail rekening resmi **a.n. PT HIFARA GROUP**.
     - Input nominal bayar, tanggal transfer, catatan, dan **Upload Bukti Transfer Wajib** (JPG/PNG/PDF dengan thumbnail pratinjau).
     - Menampilkan catatan penolakan jika bukti sebelumnya ditolak admin agar mitra dapat mengunggah ulang.

---

### C. Dashboard Admin HIFARA - Kelola & Monitoring Mitra R2R (`/admin/mitra-r2r`)
Menu khusus di Sidebar Admin untuk memantau dan mengelola seluruh operasional mitra R2R:

1. **Approval & Database Mitra R2R**
   - Filter status: `Semua`, `Menunggu Persetujuan`, `Aktif`, `Ditolak`, `Ditangguhkan`.
   - Detail profil mitra: Data Diri PIC, Nama CV/PT/Bisnis, Alamat Kantor, tombol Chat WA langsung ke PIC, dan dokumen KTP/usaha.
   - Aksi Admin:
     - **Setujui Kemitraan** (otomatis membuka akses Dashboard Khusus Mitra R2R).
     - **Tolak Pengajuan** (dengan alasan penolakan).
     - **Tangguhkan / Nonaktifkan Mitra** (misal jika ada tunggakan berlarut, sehingga akses booking langsung dihentikan sementara).
     - **Pengaturan Termin Pembayaran (TOP)** per mitra (misal: H+0 / H+3 / H+7 / H+14) sebagai dasar hitung otomatis `due_date`.

2. **Monitoring Unit & Booking Mitra R2R**
   - Memantau seluruh booking yang berasal dari Mitra R2R (baik yang dibooking langsung dari Dashboard Mitra maupun yang dibantu input oleh Admin).
   - Terhubung langsung ke **Monitoring Layanan & Penugasan Driver** HIFARA.

3. **Validasi Pembayaran & Monitoring Piutang Mitra**
   - Ringkasan agregat seluruh beban biaya/utang mitra (`Pending`, `Menunggu Validasi`, `Overdue`, `Paid`).
   - Daftar bukti pembayaran yang diunggah mitra lengkap dengan **pratinjau gambar/PDF bukti bayar**.
   - Tombol **Validasi / Terima (`Paid`)** atau **Tolak** (dengan alasan).
   - Filter cepat tagihan **`Overdue`** + tombol **Chat WA Penagihan** langsung ke PIC Mitra.

---

## 4. Integrasi dengan Modul HIFARA yang Sudah Ada

Karena posisi Mitra R2R selaras dengan Customer (hanya dengan kapabilitas R2R), fitur ini memanfaatkan penuh infrastruktur eksisting tanpa membuat sistem terpisah yang tumpang tindih:

| Modul Eksisting | Bentuk Integrasi |
| :--- | :--- |
| **Akun & Autentikasi (`profiles`)** | Mitra menggunakan akun login yang sama dengan customer; akses dashboard R2R terbuka otomatis begitu status di `r2r_partners` menjadi `approved`. |
| **Reservasi & Anti-Bentrok Jadwal (`bookings`, `slots`)** | Booking langsung dari Dashboard Mitra R2R masuk ke tabel `bookings` yang sama (dengan `customer_id = user_id` dan `partner_id` terisi) sehingga ketersediaan armada selalu sinkron secara real-time. |
| **Database Pelanggan (`/admin/pelanggan`)** | Mitra yang disetujui otomatis tercatat di CRM dengan kategori **`Mitra R2R`** (deduplikasi Nama + No. HP). |
| **Invoice & Tagihan (`/admin/invoice`)** | Tagihan R2R memakai Invoice Studio + Payment Terms resmi PT HIFARA GROUP + tanggal jatuh tempo (*Due Date*). |
| **Keuangan & Laporan Keuangan** | Setiap pembayaran mitra yang divalidasi `Paid` oleh admin otomatis tercatat sebagai **Pemasukan** di Rekap Pemasukan & Laporan Keuangan Lengkap. |

---

## 5. Rancangan Data & Keamanan (Supabase + RLS)

### Skema Minimal & Terpadu
1. **`r2r_partners`**
   - `id` (uuid, PK), `user_id` (uuid, FK -> `profiles.id`, unique)
   - `pic_name`, `pic_position`, `pic_phone`, `pic_email`, `ktp_url`
   - `company_name`, `business_type`, `office_address`, `city`
   - `status` (`pending` | `approved` | `rejected` | `suspended`)
   - `payment_term_days` (int, default `7`)
   - `approval_note`, `approved_by`, `approved_at`, `created_at`, `updated_at`
2. **Penambahan kolom ringan pada `bookings`**
   - `partner_id` (uuid, nullable, FK -> `r2r_partners.id`) -> menandai booking tersebut sebagai transaksi Mitra R2R
   - `due_date` (date, nullable) -> tanggal jatuh tempo pembayaran mitra
3. **Pembayaran Mitra (`r2r_payments` atau relasi pada `payments`)**
   - `id`, `partner_id`, `booking_id`, `amount`, `proof_url` (wajib), `payment_date`, `note`
   - `status` (`menunggu_validasi` | `paid` | `ditolak`)
   - `validated_by`, `validated_at`, `validation_note`, `created_at`

### Aturan Status Pembayaran Tagihan Mitra
- **`paid`**: Total pembayaran tervalidasi >= total tagihan booking R2R.
- **`menunggu_validasi`**: Terdapat bukti transfer yang diunggah mitra menunggu verifikasi admin dan tagihan belum lunas.
- **`overdue`**: Tagihan belum lunas dan `CURRENT_DATE > due_date`.
- **`pending`**: Tagihan belum lunas dan belum melewati `due_date`.

### Kebijakan Keamanan (RLS)
- User hanya dapat membaca/mengajukan profil `r2r_partners` miliknya sendiri, melakukan booking langsung ketika statusnya `approved`, serta melihat booking & mengunggah bukti bayar untuk transaksi miliknya sendiri.
- User **tidak dapat** mengubah status `approval` kemitraan, `payment_term_days`, `due_date`, maupun memvalidasi pembayaran menjadi `paid`.
- Seluruh aksi approval mitra, suspend, dan validasi pembayaran hanya dapat dilakukan oleh **Admin HIFARA**.

---

## 6. Tahapan Pengembangan (Implementation Roadmap)

- **Fase 1 - Database, Pengajuan Kemitraan & Approval Admin**: Migrasi tabel `r2r_partners` + kolom `partner_id` & `due_date` pada `bookings` + RLS, halaman pengajuan `/kemitraan-r2r`, dan panel approval mitra di `/admin/mitra-r2r`.
- **Fase 2 - Dashboard Khusus Mitra R2R & Booking Langsung Unit**: Tampilan KPI mitra, modul cek ketersediaan & **booking langsung unit HIFARA**, serta daftar unit sedang dirental & riwayat pemakaian unit.
- **Fase 3 - Tagihan/Utang Mitra, Upload Bukti & Validasi Admin**: Perhitungan otomatis status `pending` / `menunggu_validasi` / `paid` / `overdue`, upload bukti transfer wajib oleh mitra, validasi pembayaran di Dashboard Admin, serta sinkronisasi otomatis ke Invoice, CRM, dan Laporan Keuangan.

---

## 7. Kriteria Keberhasilan (Acceptance Criteria)

- [ ] Calon mitra dapat login dan mengajukan kemitraan R2R dengan Data Diri PIC, Nama CV/PT/Bisnis, dan Alamat Kantor.
- [ ] Admin HIFARA dapat menyetujui, menolak (dengan catatan), atau menangguhkan pengajuan/akun mitra R2R.
- [ ] Akun mitra yang belum disetujui tidak dapat mengakses Dashboard Khusus Mitra R2R maupun fitur booking R2R.
- [ ] Mitra R2R aktif dapat langsung membooking unit yang tersedia di HIFARA (terintegrasi pengecekan anti-bentrok jadwal) tanpa mencatat data pelanggan akhir milik mitra.
- [ ] Mitra R2R dapat melihat unit yang sedang dirental, riwayat pemakaian unit, dan daftar tagihan/utang dengan status `Pending`, `Menunggu Validasi`, `Paid`, dan `Overdue`.
- [ ] Tagihan yang melewati tanggal jatuh tempo otomatis bertanda `Overdue` di Dashboard Mitra maupun Dashboard Admin.
- [ ] Mitra wajib mengunggah bukti transfer saat membayar, dan status berubah menjadi `Paid` hanya setelah divalidasi oleh Admin HIFARA serta otomatis tercatat pada Laporan Keuangan.
