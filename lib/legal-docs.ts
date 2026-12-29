export type LegalSlug = 'syarat-ketentuan' | 'kebijakan-privasi' | 'kebijakan-pembatalan';

export type LegalHighlight = {
  label: string;
  value: string;
  desc: string;
};

export type LegalSection = {
  id: string;
  num: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: {
    title: string;
    items: string[];
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
};

export type LegalDoc = {
  slug: LegalSlug;
  eyebrow: string;
  title: string;
  subtitle: string;
  updatedAt: string;
  docCode: string;
  highlights: LegalHighlight[];
  sections: LegalSection[];
};

export const LEGAL_DOCS: Record<LegalSlug, LegalDoc> = {
  'syarat-ketentuan': {
    slug: 'syarat-ketentuan',
    eyebrow: 'Dokumen Legal · Ketentuan Layanan',
    title: 'Syarat & Ketentuan Layanan',
    subtitle:
      'Ketentuan resmi penggunaan layanan penyewaan armada VIP, perjalanan wisata, mobilitas bisnis, wedding car, serta dokumentasi di bawah PT. Hilya Fatiyah Rachmat (HIFARA Car Rental & Travel).',
    updatedAt: 'Berlaku Efektif · 2026',
    docCode: 'HFR-LGL-TOS-01',
    highlights: [
      {
        label: 'Sistem Layanan',
        value: 'Wajib Dengan Driver',
        desc: 'Seluruh unit armada HIFARA disewakan lengkap bersama driver profesional (tidak lepas kunci).',
      },
      {
        label: 'Durasi Standar',
        value: '12 Jam / Hari',
        desc: 'Fleksibel untuk agenda bisnis, wisata, antar-jemput bandara, maupun acara wedding.',
      },
      {
        label: 'Keabsahan Transaksi',
        value: 'Rekening PT HIFARA GROUP',
        desc: 'Pembayaran hanya dianggap sah apabila ditransfer ke rekening resmi a.n. PT HIFARA GROUP.',
      },
    ],
    sections: [
      {
        id: 'ruang-lingkup',
        num: '01',
        title: 'Ketentuan Umum & Ruang Lingkup Layanan',
        paragraphs: [
          'Dengan melakukan pemesanan melalui situs web resmi, Portal Pelanggan, maupun kanal WhatsApp resmi HIFARA Car Rental & Travel (dikelola oleh PT. Hilya Fatiyah Rachmat), Anda menyatakan telah membaca, memahami, dan menyetujui seluruh Syarat & Ketentuan ini.',
          'HIFARA menyediakan layanan transportasi kelas eksekutif dengan pilihan armada resmi (Hiace Premio 9 & 14 Seat, Alphard / Vellfire, Innova Reborn / Zenix, dan Mercedes-Benz) beserta layanan tambahan terpadu Foto, Video, dan Drone.',
        ],
        bullets: [
          'Seluruh unit kendaraan disewakan lengkap bersama driver resmi HIFARA (chauffeur-driven) dan tidak melayani sistem lepas kunci.',
          'Layanan mencakup kebutuhan Tour / Paket Wisata Eksklusif, Mobilitas Bisnis & Korporat, VIP Antar Jemput Bandara, Luxury Wedding Car, serta agenda khusus lainnya.',
          'Pelanggan wajib memberikan data pemesanan yang akurat (nama pemesan, nomor WhatsApp aktif, jadwal pemakaian, lokasi penjemputan, tujuan, serta jumlah penumpang).',
        ],
      },
      {
        id: 'reservasi-konfirmasi',
        num: '02',
        title: 'Prosedur Reservasi & Penguncian Jadwal',
        paragraphs: [
          'Setiap pengajuan reservasi yang masuk melalui formulir website atau WhatsApp akan diperiksa ketersediaan armada dan jadwalnya oleh tim operasional HIFARA sebelum diterbitkan penawaran resmi dan Invoice.',
        ],
        bullets: [
          'Pelanggan dapat memesan lebih dari satu unit (multiple unit) atau menggabungkan beberapa tipe armada dalam satu transaksi dan satu invoice.',
          'Jadwal dan alokasi unit baru dikunci secara resmi setelah pelanggan melakukan pembayaran Down Payment (DP) sesuai nominal pada Invoice dan terverifikasi oleh tim keuangan kami.',
          'Detail informasi driver (nama, kontak WhatsApp) serta nomor polisi unit yang bertugas akan diinformasikan sebelum jadwal penjemputan melalui WhatsApp dan Monitoring Layanan pada Portal Pelanggan.',
        ],
      },
      {
        id: 'payment-terms',
        num: '03',
        title: 'Ketentuan Pembayaran (Payment Terms)',
        paragraphs: [
          'Demi menjaga keamanan transaksi dan kepastian ketersediaan unit kendaraan Anda, seluruh transaksi penyewaan wajib mematuhi ketentuan pembayaran resmi berikut:',
        ],
        callout: {
          title: 'Payment Terms Resmi HIFARA',
          items: [
            'Transaksi Anda tidak dianggap sah jika dilakukan di luar Rekening resmi a.n. PT HIFARA GROUP.',
            'Down Payment (DP) harus dibayarkan maksimal H-3 dari tanggal pemakaian unit kendaraan.',
            'Down Payment (DP) yang dibayarkan setelah melewati H-3 (pembayaran dilakukan pada H-2 / H-1), maka pihak Travel berhak membatalkan pesanan jika unit yang dibooking tidak tersedia pada tanggal pemesanan.',
            'Pelunasan Invoice wajib dibayarkan maksimal pada tanggal terakhir pemakaian unit kendaraan.',
          ],
        },
        bullets: [
          'Bukti transfer wajib diunggah melalui Portal Pelanggan atau dikirimkan ke WhatsApp Admin resmi agar dapat diverifikasi dan dicatat pada Invoice.',
          'Keterlambatan pelunasan melewati tanggal terakhir pemakaian unit dapat dikenakan penyesuaian administratif sesuai kebijakan keuangan perusahaan.',
        ],
      },
      {
        id: 'durasi-biaya',
        num: '04',
        title: 'Durasi Pemakaian, Overtime & Rincian Biaya',
        paragraphs: [
          'Standar durasi pemakaian harian armada HIFARA adalah 12 jam per hari (kecuali dinyatakan lain pada paket khusus atau kesepakatan tertulis di Invoice).',
        ],
        bullets: [
          'Termasuk dalam sewa dasar: Unit kendaraan bersih & terawat bengkel resmi, driver berpengalaman berseragam rapi, standar kenyamanan kabin (AC dingin, air mineral, bebas asap rokok), serta dukungan operasional 24/7.',
          'Biaya di luar sewa dasar (kecuali disepakati paket All-In pada Invoice): BBM sesuai pemakaian, biaya tol, parkir bandara/hotel/wisata, tiket masuk area wisata, penyeberangan kapal/ferry, serta biaya makan & penginapan driver untuk perjalanan menginap luar kota.',
          'Kelebihan jam pemakaian (overtime) akan dikenakan biaya tambahan per jam sesuai kelas armada yang diinformasikan secara transparan sejak awal pemesanan.',
          'Perubahan rute ekstrem di luar kesepakatan awal (misalnya penambahan destinasi luar kota mendadak) wajib dikonfirmasikan terlebih dahulu kepada Admin agar dapat disesuaikan estimasi operasionalnya.',
        ],
      },
      {
        id: 'layanan-khusus',
        num: '05',
        title: 'Ketentuan Layanan Wedding, Bandara, Wisata & Dokumentasi',
        bullets: [
          'VIP Antar Jemput Bandara: Pelanggan diharapkan menginformasikan nomor penerbangan (flight number) agar tim kami dapat memantau jadwal pendaratan dan menyesuaikan waktu tunggu apabila terjadi keterlambatan pesawat.',
          'Luxury Wedding Car: Pemasangan dekorasi bunga pengantin dilakukan secara aman tanpa merusak cat maupun komponen kendaraan. Koordinasi teknis dengan Wedding Organizer dapat dilakukan maksimal H-2 acara.',
          'Paket Wisata Eksklusif: Rute perjalanan mengutamakan keselamatan berkendara, kondisi jalan yang layak dilalui tipe armada yang dipilih, serta waktu istirahat wajar bagi pengemudi untuk perjalanan multi-hari.',
          'Layanan Tambahan Foto, Video, dan Drone: Penerbangan Aerial Drone 4K tunduk pada kondisi cuaca aman (tidak hujan deras/angin ekstrem) serta regulasi zona larangan terbang (No-Fly Zone) seperti area bandara atau objek vital tertentu.',
        ],
      },
      {
        id: 'tata-tertib',
        num: '06',
        title: 'Tata Tertib Kabin & Tanggung Jawab Penyewa',
        bullets: [
          'Seluruh kabin armada HIFARA merupakan area bebas asap rokok, vape beraroma menyengat, serta makanan berbau tajam (seperti durian) demi menjaga kenyamanan tamu berikutnya.',
          'Dilarang keras membawa barang terlarang, narkotika, senjata ilegal, bahan mudah meledak, atau hewan peliharaan tanpa persetujuan tertulis sebelumnya.',
          'Jumlah penumpang tidak diperkenankan melebihi kapasitas kursi aman kendaraan (Hiace Premio: 9 Seat VIP atau 14 Seat; Alphard / Vellfire: 6 Seat; Innova Reborn / Zenix: 7 Seat; Mercedes-Benz: 4 Seat).',
          'Penyewa bertanggung jawab penuh atas barang bawaan pribadi selama maupun setelah perjalanan. Apabila terjadi kerusakan atau noda berat pada interior akibat kelalaian penyewa, biaya pembersihan/perbaikan resmi akan dibebankan sesuai tagihan bengkel/detailing.',
        ],
      },
      {
        id: 'force-majeure',
        num: '07',
        title: 'Penggantian Unit & Keadaan Kahar (Force Majeure)',
        paragraphs: [
          'Apabila terjadi kendala teknis mendadak pada unit yang telah dijadwalkan sebelum atau selama perjalanan, HIFARA berkomitmen menyediakan unit pengganti dengan kelas setara atau lebih tinggi secepat mungkin tanpa biaya tambahan bagi pelanggan.',
          'HIFARA tidak bertanggung jawab atas keterlambatan atau pembatalan yang disebabkan oleh keadaan kahar (force majeure) di luar kendali wajar kami, termasuk namun tidak terbatas pada bencana alam, banjir, longsor, cuaca ekstrem, kerusuhan, penutupan jalan mendadak, maupun kebijakan pemerintah.',
        ],
      },
      {
        id: 'hukum',
        num: '08',
        title: 'Hukum yang Berlaku & Penyelesaian Perselisihan',
        paragraphs: [
          'Syarat & Ketentuan ini tunduk dan ditafsirkan berdasarkan hukum yang berlaku di Negara Republik Indonesia. Segala perbedaan pendapat atau perselisihan yang timbul akan diupayakan penyelesaiannya terlebih dahulu secara musyawarah untuk mufakat melalui kanal layanan resmi PT. Hilya Fatiyah Rachmat.',
        ],
      },
    ],
  },

  'kebijakan-privasi': {
    slug: 'kebijakan-privasi',
    eyebrow: 'Dokumen Legal · Pelindungan Data',
    title: 'Kebijakan Privasi',
    subtitle:
      'Penjelasan transparan mengenai bagaimana PT. Hilya Fatiyah Rachmat (HIFARA Car Rental & Travel) mengumpulkan, menyimpan, menggunakan, dan melindungi data pribadi serta data perjalanan Anda.',
    updatedAt: 'Berlaku Efektif · 2026',
    docCode: 'HFR-LGL-PRV-02',
    highlights: [
      {
        label: 'Standar Kepatuhan',
        value: 'Selaras UU PDP',
        desc: 'Pengelolaan data mengacu pada prinsip UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.',
      },
      {
        label: 'Keamanan Dokumen',
        value: 'Penyimpanan Privat',
        desc: 'Bukti transfer dan dokumen transaksi disimpan pada server privat dengan akses terbatas.',
      },
      {
        label: 'Komitmen Kerahasiaan',
        value: 'Tidak Diperjualbelikan',
        desc: 'Data kontak dan riwayat perjalanan Anda tidak pernah dijual ke pihak ketiga mana pun.',
      },
    ],
    sections: [
      {
        id: 'komitmen',
        num: '01',
        title: 'Komitmen Privasi & Identitas Pengendali Data',
        paragraphs: [
          'PT. Hilya Fatiyah Rachmat selaku pengelola layanan HIFARA Car Rental & Travel menghargai privasi setiap pelanggan perorangan, tamu VVIP, perusahaan/instansi, maupun mitra Rental-to-Rental (R2R).',
          'Kebijakan Privasi ini menjelaskan secara rinci jenis informasi pribadi yang kami kumpulkan saat Anda mengakses situs web, mendaftar akun Portal Pelanggan, mengajukan pemesanan, atau berkomunikasi dengan admin kami, serta langkah perlindungan yang kami terapkan.',
        ],
      },
      {
        id: 'data-dikumpulkan',
        num: '02',
        title: 'Jenis Data Pribadi yang Kami Kumpulkan',
        paragraphs: [
          'Kami hanya mengumpulkan informasi yang relevan dan diperlukan untuk menjalankan layanan transportasi dan administrasi tagihan secara profesional:',
        ],
        bullets: [
          'Data Identitas & Kontak: Nama lengkap, nomor handphone/WhatsApp, alamat email, alamat domisili/penjemputan, serta nama perusahaan atau instansi (untuk klien korporat & mitra R2R).',
          'Data Rencana Perjalanan: Tanggal mulai & selesai sewa, titik penjemputan, lokasi tujuan, nomor penerbangan (bila menggunakan antar-jemput bandara), jumlah penumpang, pilihan armada, dan catatan khusus perjalanan.',
          'Data Transaksi & Keuangan: Kode booking, nomor invoice, nominal DP & pelunasan, metode pembayaran, serta file unggahan bukti transfer bank.',
          'Data Teknis & Sesi Akun: Informasi autentikasi akun portal (kata sandi disimpan dalam bentuk terenkripsi/hash) dan log keamanan dasar untuk mencegah penyalahgunaan sistem.',
        ],
      },
      {
        id: 'tujuan-penggunaan',
        num: '03',
        title: 'Tujuan Penggunaan Informasi Pribadi',
        bullets: [
          'Memproses pengecekan ketersediaan armada, konfirmasi reservasi, dan penerbitan penawaran maupun Invoice resmi PT. Hilya Fatiyah Rachmat.',
          'Mengatur penugasan unit kendaraan, jadwal driver profesional, serta pemantauan status layanan (Monitoring Layanan) agar penjemputan berjalan tepat waktu.',
          'Memverifikasi pembayaran DP/pelunasan, menerbitkan tanda terima, dan melakukan pengembalian dana (refund) apabila diperlukan.',
          'Menghubungi Anda melalui WhatsApp atau email terkait konfirmasi jadwal, data driver bertugas, perubahan operasional, atau dukungan pelanggan.',
          'Menyusun analisis internal secara agregat untuk meningkatkan kualitas layanan, perawatan armada, dan kenyamanan pelanggan tanpa mengekspos identitas pribadi ke publik.',
        ],
      },
      {
        id: 'keamanan-penyimpanan',
        num: '04',
        title: 'Keamanan Sistem & Penyimpanan Dokumen Privat',
        paragraphs: [
          'Kami menerapkan kontrol teknis dan prosedural untuk melindungi data Anda dari akses tidak sah, perubahan, pengungkapan, atau kehilangan:',
        ],
        bullets: [
          'Seluruh komunikasi antara perangkat Anda dan server dilindungi dengan enkripsi HTTPS/TLS.',
          'Dokumen sensitif seperti bukti transfer pembayaran disimpan di ruang penyimpanan privat (private storage) yang tidak dapat diakses publik secara langsung.',
          'Penerapan kontrol akses berbasis peran (Role-Based Access Control / Row-Level Security) sehingga data riwayat transaksi hanya dapat dilihat oleh pemilik akun bersangkutan dan staf admin HIFARA yang berwenang.',
          'Kata sandi akun diproses melalui sistem autentikasi terenkripsi dan tidak pernah disimpan dalam bentuk teks biasa.',
        ],
      },
      {
        id: 'pembagian-data',
        num: '05',
        title: 'Pembatasan Pembagian Data kepada Pihak Ketiga',
        callout: {
          title: 'Prinsip Zero Data Selling',
          items: [
            'HIFARA tidak pernah menjual, menyewakan, atau menukarkan data pribadi, nomor WhatsApp, maupun riwayat perjalanan pelanggan kepada broker data atau pihak pemasaran eksternal.',
            'Kerahasiaan agenda perjalanan tamu VVIP, direksi, maupun instansi dijaga ketat oleh manajemen dan seluruh driver bertugas.',
          ],
        },
        bullets: [
          'Driver & Kru Bertugas: Hanya menerima informasi operasional seperlunya (nama tamu/PIC, kontak penjemputan, jadwal, dan titik jemput) untuk kelancaran pelaksanaan tugas.',
          'Penyedia Infrastruktur Teknologi: Penyimpanan database dan hosting cloud terpercaya yang terikat standar keamanan data untuk menjalankan aplikasi web.',
          'Kewajiban Hukum: Pengungkapan hanya dilakukan apabila diwajibkan secara sah oleh peraturan perundang-undangan atau perintah resmi instansi penegak hukum di Indonesia.',
        ],
      },
      {
        id: 'cookie-sesi',
        num: '06',
        title: 'Penggunaan Cookie & Preferensi Browser',
        paragraphs: [
          'Situs web HIFARA menggunakan cookie dan penyimpanan lokal (localStorage) secara terbatas untuk menjaga keamanan sesi login akun, menyimpan preferensi tampilan dashboard (mode terang/gelap), serta memastikan proses navigasi dan formulir berjalan lancar tanpa pelacakan iklan pihak ketiga yang invasif.',
        ],
      },
      {
        id: 'retensi-hak',
        num: '07',
        title: 'Masa Retensi & Hak Anda atas Data Pribadi',
        bullets: [
          'Masa Retensi: Data reservasi dan dokumen invoice disimpan selama diperlukan untuk layanan purna jual, kepatuhan administrasi keuangan, dan kewajiban perpajakan sesuai peraturan yang berlaku.',
          'Hak Akses & Pembaruan: Anda dapat meninjau dan memperbarui data profil kapan saja melalui menu Profil di Portal Pelanggan.',
          'Hak Penghapusan & Penarikan Persetujuan: Anda berhak mengajukan permohonan penghapusan akun atau koreksi data pribadi melalui kontak resmi kami, dengan tetap memperhatikan kewajiban arsip transaksi keuangan yang sah.',
        ],
      },
      {
        id: 'kontak-privasi',
        num: '08',
        title: 'Pembaruan Kebijakan & Kontak Privasi',
        paragraphs: [
          'Kebijakan Privasi ini dapat diperbarui sewaktu-waktu mengikuti perkembangan layanan atau ketentuan peraturan perundang-undangan. Tanggal pembaruan terbaru akan selalu dicantumkan di bagian atas halaman ini.',
          'Untuk pertanyaan, permintaan akses data, maupun pengaduan terkait privasi, silakan hubungi tim resmi PT. Hilya Fatiyah Rachmat melalui halaman Kontak atau WhatsApp Admin resmi kami.',
        ],
      },
    ],
  },

  'kebijakan-pembatalan': {
    slug: 'kebijakan-pembatalan',
    eyebrow: 'Dokumen Legal · Pembatalan & Refund',
    title: 'Kebijakan Pembatalan & Pengembalian Dana',
    subtitle:
      'Panduan lengkap dan transparan mengenai batas pembayaran DP, ketentuan pembatalan pesanan, pengajuan ubah jadwal (reschedule), serta prosedur pengembalian dana (refund) di HIFARA.',
    updatedAt: 'Berlaku Efektif · 2026',
    docCode: 'HFR-LGL-CNC-03',
    highlights: [
      {
        label: 'Batas DP Resmi',
        value: 'Maksimal H-3',
        desc: 'DP yang melewati H-3 (H-2 / H-1) berisiko dibatalkan bila unit tidak tersedia.',
      },
      {
        label: 'Ubah Jadwal',
        value: 'Opsi Reschedule',
        desc: 'Tersedia fleksibilitas perubahan jadwal menyesuaikan ketersediaan armada.',
      },
      {
        label: 'Estimasi Refund',
        value: '3 – 7 Hari Kerja',
        desc: 'Pengembalian dana diproses transparan oleh tim keuangan PT. Hilya Fatiyah Rachmat.',
      },
    ],
    sections: [
      {
        id: 'aturan-dp-h3',
        num: '01',
        title: 'Ketentuan Penguncian Jadwal & Batas DP (H-3)',
        paragraphs: [
          'Untuk menjamin ketersediaan unit kendaraan pilihan Anda, setiap pemesanan wajib disertai pembayaran Down Payment (DP) maksimal H-3 sebelum tanggal pemakaian unit.',
        ],
        callout: {
          title: 'Aturan Keterlambatan DP (H-2 / H-1)',
          items: [
            'Apabila Down Payment (DP) dibayarkan setelah melewati batas H-3 (yakni pada H-2 atau H-1 sebelum keberangkatan), pihak HIFARA Travel berhak membatalkan pesanan apabila unit yang dibooking sudah tidak tersedia pada tanggal pemesanan.',
            'Pesanan tanpa konfirmasi DP hingga melewati tenggat waktu penawaran dapat dilepas otomatis agar slot armada tetap terbuka bagi pelanggan lain.',
          ],
        },
      },
      {
        id: 'skema-pembatalan',
        num: '02',
        title: 'Skema Pembatalan oleh Pelanggan & Matriks Refund',
        paragraphs: [
          'Besaran pengembalian dana (refund) atas pembatalan sepihak oleh pelanggan ditentukan berdasarkan jarak waktu pengajuan pembatalan terhadap tanggal mulai pemakaian unit:',
        ],
        table: {
          headers: ['Waktu Pengajuan Pembatalan', 'Ketentuan Dana DP / Pembayaran', 'Opsi Alternatif'],
          rows: [
            [
              '≥ H-7 (7 hari atau lebih sebelum pemakaian)',
              'Pengembalian dana DP hingga 100% (dikurangi biaya transfer/administrasi pihak ketiga bila ada)',
              'Dapat dialihkan menjadi kredit Reschedule (berlaku 60 hari)',
            ],
            [
              'H-6 s/d H-3 sebelum tanggal pemakaian',
              'Pengembalian dana sebesar 50% dari DP yang telah dibayarkan',
              'Tersedia 1× Reschedule gratis (menyesuaikan ketersediaan unit)',
            ],
            [
              'H-2 s/d H-1 sebelum tanggal pemakaian',
              'DP tidak dapat dikembalikan (hangus) karena unit & driver telah dikunci khusus',
              'Reschedule berdasarkan pertimbangan & ketersediaan manajemen',
            ],
            [
              'Hari-H / No-Show / Pengurangan Hari Mendadak',
              'Dikenakan biaya 100% sesuai jadwal hari pemakaian yang telah dikonfirmasi',
              'Tidak berlaku pengembalian dana untuk sisa waktu yang tidak dipakai',
            ],
          ],
        },
      },
      {
        id: 'reschedule',
        num: '03',
        title: 'Kebijakan Ubah Jadwal (Reschedule) & Ganti Unit',
        bullets: [
          'Permohonan perubahan tanggal pemakaian (reschedule) diajukan maksimal H-3 sebelum jadwal keberangkatan awal melalui WhatsApp Admin resmi atau Portal Pelanggan.',
          'Perubahan jadwal hanya dapat disetujui apabila tipe unit yang diinginkan masih tersedia pada tanggal pengganti.',
          'Apabila tanggal pengganti jatuh pada periode musim puncak (peak season / libur nasional / Lebaran / Natal & Tahun Baru) atau pelanggan mengganti tipe kendaraan ke kelas lebih tinggi, maka selisih tarif yang berlaku akan disesuaikan pada Invoice terbaru.',
          'Kredit DP hasil reschedule yang tidak digunakan melewati masa berlaku 60 hari dianggap hangus.',
        ],
      },
      {
        id: 'pembatalan-hifara',
        num: '04',
        title: 'Pembatalan dari Pihak HIFARA',
        paragraphs: [
          'Dalam situasi sangat jarang di mana HIFARA terpaksa membatalkan pesanan karena keadaan kahar (force majeure), kendala armada mendesak tanpa unit pengganti setara, atau pembayaran DP melewati batas H-3 saat slot telah penuh:',
        ],
        bullets: [
          'Tim operasional akan segera menghubungi pelanggan dan menawarkan prioritas unit alternatif dengan kualitas setara atau lebih tinggi.',
          'Apabila pelanggan memilih untuk tidak menggunakan unit alternatif atau pembatalan tidak dapat dihindari, seluruh dana yang telah diterima secara sah di rekening a.n. PT HIFARA GROUP akan dikembalikan 100% tanpa potongan.',
        ],
      },
      {
        id: 'ketentuan-khusus-paket',
        num: '05',
        title: 'Ketentuan Khusus Wedding Car, Multi-Unit & Dokumentasi',
        bullets: [
          'Pemesanan Luxury Wedding Car yang menyertakan permintaan dekorasi bunga segar khusus tidak dapat membatalkan komponen biaya dekorasi apabila pengajuan dilakukan kurang dari H-5 acara.',
          'Pemesanan korporat / rombongan dengan 3 unit atau lebih (multiple unit) mengikuti batas pengajuan pembatalan/pengurangan jumlah unit minimal H-7 sebelum tanggal acara.',
          'Pembatalan layanan tambahan Foto, Video, dan Drone yang dilakukan kurang dari H-3 dikenakan biaya kompensasi penguncian jadwal kru kreatif sesuai kesepakatan pada Invoice.',
        ],
      },
      {
        id: 'prosedur-refund',
        num: '06',
        title: 'Prosedur Pengajuan Pembatalan & Proses Transfer Refund',
        bullets: [
          'Langkah 1 — Ajukan Permohonan: Masuk ke Portal Pelanggan (/akun) pada detail reservasi untuk klik Ajukan Pembatalan, atau hubungi WhatsApp Admin resmi dengan menyebutkan Kode Booking (HFR-...) dan alasan pembatalan.',
          'Langkah 2 — Verifikasi & Pelepasan Slot: Tim admin memverifikasi status pembayaran serta menghitung nilai pengembalian dana sesuai matriks ketentuan, lalu melepas slot kendaraan secara otomatis.',
          'Langkah 3 — Konfirmasi Rekening Tujuan: Untuk keamanan, pengembalian dana hanya ditransfer ke rekening bank atas nama pemesan atau rekening pengirim awal (bukan rekening pihak ketiga tanpa surat kuasa tertulis).',
          'Langkah 4 — Pencairan Dana: Proses transfer refund oleh tim keuangan PT. Hilya Fatiyah Rachmat diselesaikan dalam 3 hingga 7 hari kerja setelah disetujui, lengkap dengan bukti transfer yang tercatat transparan pada riwayat transaksi Anda.',
        ],
      },
      {
        id: 'keabsahan-refund',
        num: '07',
        title: 'Keabsahan Transaksi & Bantuan Penyelesaian',
        paragraphs: [
          'Pengembalian dana hanya berlaku untuk pembayaran sah yang masuk ke rekening resmi a.n. PT HIFARA GROUP dan dilengkapi bukti transfer terverifikasi. PT. Hilya Fatiyah Rachmat tidak bertanggung jawab atas pembayaran yang ditransfer ke rekening pribadi atau di luar kanal resmi perusahaan.',
        ],
      },
    ],
  },
};
