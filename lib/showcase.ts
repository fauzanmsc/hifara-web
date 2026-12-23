export type VehicleSpec = {
  slug: string;
  name: string;
  subtitle: string;
  category: 'vip-van' | 'luxury-mpv' | 'executive-mpv' | 'luxury-sedan';
  categoryLabel: string;
  badge: string;
  capacity: number;
  luggage: string;
  transmission: string;
  fuel: string;
  year: string;
  image: string;
  gallery: { src: string; caption: string }[];
  shortDesc: string;
  description: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  idealFor: string[];
};

export type ShowcasePackage = {
  slug: string;
  name: string;
  badge: string;
  scopeTag: string;
  duration: string;
  quote_only: boolean;
  description: string;
  features: string[];
  image: string;
  ctaLabel: string;
  ctaWaPrompt: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export type ShowcaseAddon = {
  id: string;
  name: string;
  category: string;
  description: string;
  deliverables: string[];
  image: string;
};

export type GalleryItem = {
  slug: string;
  title: string;
  category: string;
  body: string;
  image_url: string;
};

export type FaqItem = {
  q: string;
  a: string;
  category: string;
};

export type TestimonialItem = {
  quote: string;
  author: string;
  role: string;
  avatar: string;
  trip: string;
};

export type PartnerItem = {
  name: string;
  sector: string;
  monogram: string;
  logo?: string;
};

export const showcaseVehicles: VehicleSpec[] = [
  {
    slug: 'hiace-premio',
    name: 'Hiace Premio',
    subtitle: 'VIP Van & Touring Rombongan + Supir Profesional · Medan & Sumut',
    category: 'vip-van',
    categoryLabel: 'VIP Van',
    badge: 'Best Seller',
    capacity: 12,
    luggage: '8–10 Koper Besar',
    transmission: 'Manual 6-Speed Smooth',
    fuel: 'Diesel Euro 4',
    year: '2025 / 2026',
    image: '/images/hiace-premio-vip.jpg',
    gallery: [
      { src: '/images/hiace-premio-vip.jpg', caption: 'Eksterior Toyota Hiace Premio Luxury' },
      { src: '/images/hiace-interior.jpg', caption: 'Kabin Luas Captain Seat & Wood Flooring' },
      { src: '/images/hiace-executive.jpg', caption: 'Siap Perjalanan Medan, Berastagi & Danau Toba' },
    ],
    shortDesc:
      'Toyota Hiace Premio dengan kabin semi-bonnet lega dan nyaman (tersedia konfigurasi VIP 9 Seat hingga Executive 12 Seat) untuk rombongan eksekutif dan wisata Danau Toba.',
    description:
      'Toyota Hiace Premio adalah pilihan utama HIFARA untuk rombongan perusahaan, kunjungan dinas, family vacation, hingga wisata Danau Toba & Berastagi. Kabin semi-bonnet senyap, ruang kaki lega, AC ducting merata, serta hiburan multimedia membuat perjalanan jarak jauh terasa santai.',
    highlights: [
      'Tersedia Pilihan Kabin Luxury VIP & Executive 12 Seat',
      'Desain Semi-Bonnet Lebih Senyap & Stabil di Perjalanan Jauh',
      'AC Individual Ducting Merata & Port Charger USB',
      'Hiburan Audio Multimedia & Smart TV Kabin',
      'Bagasi Luas untuk Koper Rombongan & Peralatan Golf',
      'Suspensi Nyaman untuk Rute Kota & Pegunungan Sumut',
    ],
    included: [
      'Durasi sewa standar 12 jam per hari',
      'Supir senior berpengalaman rute Medan, Kualanamu, Berastagi & Danau Toba',
      'Unit terawat bengkel resmi, bersih & steril sebelum keberangkatan',
      'Air mineral & perlengkapan kenyamanan kabin',
      'Dukungan operasional siaga dari tim HIFARA',
    ],
    excluded: [
      'BBM sesuai pemakaian perjalanan',
      'Biaya tol, parkir, dan retribusi area/wisata',
      'Biaya penyeberangan kapal/ferry (mis. Samosir)',
      'Akomodasi & makan pengemudi untuk perjalanan menginap luar kota',
    ],
    idealFor: ['Wisata Danau Toba & Berastagi', 'Rombongan Korporat', 'Family Vacation', 'Event & Gathering'],
  },
  {
    slug: 'alphard-vellfire',
    name: 'Alphard / Vellfire',
    subtitle: 'Flagship Luxury MPV + Supir Profesional · VVIP & Wedding',
    category: 'luxury-mpv',
    categoryLabel: 'Luxury MPV',
    badge: 'Flagship VIP',
    capacity: 6,
    luggage: '4 Koper Besar',
    transmission: 'Hybrid e-CVT / Automatic',
    fuel: 'Hybrid / Bensin',
    year: '2025 / 2026',
    image: '/images/alphard-executive.jpg',
    gallery: [
      { src: '/images/alphard-executive.jpg', caption: 'Eksterior Black Obsidian Executive' },
      { src: '/images/alphard-interior.jpg', caption: 'Kabin Captain Seat Ottoman & Ambient Gold' },
      { src: '/images/alphard-pearl.jpg', caption: 'Tersedia Varian Pearl White untuk Wedding & VIP' },
    ],
    shortDesc:
      'Toyota Alphard & Vellfire kelas satu dengan kursi Ottoman kulit premium, kabin ultra-senyap, dan privasi penuh untuk tamu VVIP, direksi, serta mobil pengantin.',
    description:
      'Toyota Alphard / Vellfire adalah armada flagship HIFARA untuk direksi, tamu kenegaraan, delegasi korporat, dan pernikahan mewah. Dilengkapi kursi Captain Seat elektrik dengan legrest Ottoman, dual power sliding door, tirai privasi, dan peredaman kabin terbaik untuk rute Medan, Bandara Kualanamu (KNO), hingga luar kota.',
    highlights: [
      'Captain Seat Elektrik dengan Sandaran Kaki Ottoman',
      'Kabin Ultra-Senyap dengan Tirai Privasi Samping & Belakang',
      'Ambient Ceiling Lighting & Dual Sunroof',
      'Tersedia Pilihan Warna Black Obsidian & Pearl White',
      'Sistem Audio Premium + Air Purifier Nanoe-X',
      'Port Pengisian Cepat USB-C & Meja Lipat Eksekutif',
    ],
    included: [
      'Durasi sewa standar 12 jam per hari',
      'Supir profesional berseragam & berpengalaman tamu VVIP',
      'Unit steril, wangi, dan terawat bengkel resmi',
      'Air mineral premium, tisu & payung eksklusif di kabin',
      'Pemantauan jadwal penerbangan Bandara Kualanamu (KNO)',
    ],
    excluded: [
      'BBM sesuai pemakaian perjalanan',
      'Biaya tol, parkir bandara/hotel, dan retribusi area',
      'Dekorasi bunga wedding (tersedia sebagai layanan tambahan)',
      'Akomodasi & makan pengemudi untuk perjalanan menginap luar kota',
    ],
    idealFor: ['Tamu VVIP & Direksi', 'Transfer Kualanamu (KNO)', 'Wedding Car Medan', 'Kunjungan Bisnis'],
  },
  {
    slug: 'innova-reborn-zenix',
    name: 'Innova Reborn / Zenix',
    subtitle: 'Executive MPV Serbaguna · Nyaman untuk Dinas & Keluarga',
    category: 'executive-mpv',
    categoryLabel: 'Executive MPV',
    badge: 'Favorit Dinas',
    capacity: 7,
    luggage: '4 Koper Sedang',
    transmission: 'Automatic / Hybrid CVT',
    fuel: 'Diesel / Hybrid Bensin',
    year: '2024 / 2026',
    image: '/images/innova-reborn-zenix.jpg',
    gallery: [
      { src: '/images/innova-reborn-zenix.jpg', caption: 'Eksterior Toyota Kijang Innova Zenix & Reborn' },
      { src: '/images/chauffeur-corporate.jpg', caption: 'Layanan Supir Profesional untuk Dinas & Keluarga' },
      { src: '/images/hero-alphard.jpg', caption: 'Standar Penjemputan Hotel & Bandara Kualanamu' },
    ],
    shortDesc:
      'Toyota Kijang Innova Reborn & Innova Zenix Hybrid yang tangguh, hemat, dan lapang—pilihan paling fleksibel untuk perjalanan dinas, antar-jemput bandara, hingga wisata keluarga.',
    description:
      'Innova Reborn / Zenix menghadirkan keseimbangan ideal antara kenyamanan kabin keluarga, ketangguhan mesin untuk rute dalam maupun luar kota Sumatera Utara, dan efisiensi biaya operasional. Sangat cocok untuk kunjungan kerja instansi/korporat, antar-jemput Bandara Kualanamu, hingga perjalanan keluarga.',
    highlights: [
      'Tersedia Pilihan Innova Zenix Hybrid & Innova Reborn Diesel',
      'Kabin Lapang 7 Penumpang dengan Opsi Captain Seat',
      'AC Double Blower Sejuk Merata & Suspensi Nyaman',
      'Tangguh untuk Rute Perkotaan Medan hingga Luar Kota Sumut',
      'Head Unit Multimedia & Port Pengisian Daya',
      'Kabin Bersih, Bebas Asap Rokok & Perawatan Berkala',
    ],
    included: [
      'Durasi sewa standar 12 jam per hari',
      'Supir profesional, ramah & tepat waktu',
      'Unit terawat resmi, bersih & siap perjalanan jauh',
      'Air mineral & perlengkapan standar kabin',
      'Koordinasi penjemputan fleksibel 24 jam',
    ],
    excluded: [
      'BBM sesuai pemakaian perjalanan',
      'Biaya tol, parkir, dan retribusi area',
      'Tiket masuk wisata atau penyeberangan',
      'Akomodasi & makan pengemudi untuk perjalanan menginap luar kota',
    ],
    idealFor: ['Perjalanan Dinas & Instansi', 'Airport Transfer KNO', 'Liburan Keluarga', 'Kunjungan Proyek Sumut'],
  },
  {
    slug: 'mercedes-benz',
    name: 'Mercedes-Benz',
    subtitle: 'Executive Luxury Sedan · Prestise Tertinggi VVIP & Protokoler',
    category: 'luxury-sedan',
    categoryLabel: 'Luxury Sedan',
    badge: 'Executive Class',
    capacity: 4,
    luggage: '3 Koper Besar',
    transmission: 'Automatic 9G-TRONIC',
    fuel: 'Bensin Premium',
    year: '2024 / 2026',
    image: '/images/mercedes-benz-vip.jpg',
    gallery: [
      { src: '/images/mercedes-benz-vip.jpg', caption: 'Eksterior Mercedes-Benz Black Obsidian Executive' },
      { src: '/images/mercedes-benz-interior.jpg', caption: 'Kabin Kulit Mewah & Kokpit Digital Mercedes-Benz' },
      { src: '/images/chauffeur-corporate.jpg', caption: 'Standar Chauffeur Formal & Protokoler' },
    ],
    shortDesc:
      'Sedan mewah Mercedes-Benz dengan siluet elegan, interior kulit prestisius, dan kenyamanan berkendara khas Jerman untuk tamu VVIP, pimpinan perusahaan, dan mobil pengantin.',
    description:
      'Mercedes-Benz Executive Class dari HIFARA dirancang bagi Anda yang mengutamakan prestise, ketenangan kabin, dan kesan berkelas pada setiap kedatangan. Ideal untuk tamu VVIP, acara kenegaraan/protokoler, pertemuan bisnis tingkat tinggi, hingga wedding car eksklusif di Medan.',
    highlights: [
      'Eksterior Black Obsidian Elegan dengan Siluet Ikonik Mercedes-Benz',
      'Interior Kulit Mewah dengan Ambient Lighting Multi-Warna',
      'Kenyamanan Suspensi Halus & Peredaman Kabin Kelas Atas',
      'Dual-Zone / Multi-Zone Climate Control Presisi',
      'Sistem Keselamatan Aktif & Kokpit Digital Modern',
      'Tampil Berwibawa untuk Acara Resmi, Bisnis & Pernikahan',
    ],
    included: [
      'Durasi sewa standar 12 jam per hari',
      'Chauffeur formal berseragam, beretika tinggi & berpengalaman VVIP',
      'Unit terawat prima, poles eksterior bersih & kabin steril',
      'Air mineral premium, tisu & payung eksklusif di kabin',
      'Koordinasi protokoler / Wedding Organizer / Hotel bintang 5',
    ],
    excluded: [
      'BBM sesuai pemakaian perjalanan',
      'Biaya tol, parkir bandara/hotel, dan retribusi area',
      'Dekorasi bunga pengantin (tersedia by request)',
      'Akomodasi & makan pengemudi untuk perjalanan menginap luar kota',
    ],
    idealFor: ['Tamu VVIP & Protokoler', 'Wedding Car Eksklusif', 'CEO & Direksi', 'Acara Kenegaraan & Gala'],
  },
];

export const showcasePackages: ShowcasePackage[] = [
  {
    slug: 'executive-full-day-chauffeur',
    name: 'Layanan Harian Dalam Kota',
    badge: 'Paling Diminati',
    scopeTag: 'Medan · Binjai · Deli Serdang',
    duration: 'Dalam Kota Medan',
    quote_only: false,
    description:
      'Mobilitas nyaman untuk rapat lintas lokasi, kunjungan bisnis, hingga agenda keluarga bersama supir rapi dan berpengalaman.',
    features: [
      'Pilihan Alphard atau Hiace Premio terbaru',
      'Supir rapi, ramah & paham rute Medan',
      'Bebas atur titik jemput dan beberapa tujuan',
      'Kabin dingin, harum & siap berangkat tepat waktu',
    ],
    image: '/images/chauffeur-corporate.jpg',
    ctaLabel: 'Pesan Layanan Harian',
    ctaWaPrompt:
      'Halo Admin HIFARA, saya ingin memesan Layanan Harian Dalam Kota Medan. Mohon info ketersediaan unit dan penawarannya.',
    secondaryLabel: 'Pilih Armada',
    secondaryHref: '/armada',
  },
  {
    slug: 'vip-airport-transfer',
    name: 'Antar-Jemput Bandara Kualanamu',
    badge: 'Prioritas KNO',
    scopeTag: 'Bandara Kualanamu (KNO) ⇄ Hotel & Kantor',
    duration: 'Bandara Kualanamu (KNO)',
    quote_only: false,
    description:
      'Penjemputan langsung di Bandara Kualanamu tanpa antre. Jadwal pesawat dipantau otomatis dan supir sudah siaga sebelum Anda mendarat.',
    features: [
      'Pantauan jadwal penerbangan KNO secara langsung',
      'Bantuan koper & bagasi penuh oleh supir',
      'Tunggu fleksibel jika jadwal pesawat berubah',
      'Cocok untuk direksi, tamu VIP & keluarga',
    ],
    image: '/images/hero-alphard.jpg',
    ctaLabel: 'Jadwalkan Jemput KNO',
    ctaWaPrompt:
      'Halo Admin HIFARA, saya ingin menjadwalkan Antar-Jemput Bandara Kualanamu (KNO). Mohon info unit Alphard/Hiace yang tersedia.',
    secondaryLabel: 'Booking Unit',
    secondaryHref: '/booking',
  },
  {
    slug: 'luxury-wedding-event',
    name: 'Mobil Pengantin & Acara Spesial',
    badge: 'Edisi Spesial',
    scopeTag: 'Wedding · Akad · Resepsi Medan',
    duration: 'Acara Pernikahan & VIP',
    quote_only: false,
    description:
      'Tampil elegan di hari bahagia dengan Toyota Alphard bersih mengilap, supir berjas formal, serta opsi Hiace pendamping keluarga.',
    features: [
      'Pilihan Alphard Hitam Elegan atau Putih Mutiara',
      'Supir formal siaga mengikuti susunan acara',
      'Koordinasi langsung bersama tim Wedding Organizer',
      'Bisa tambah tim foto, video & drone dokumentasi',
    ],
    image: '/images/alphard-pearl.jpg',
    ctaLabel: 'Konsultasi Mobil Pengantin',
    ctaWaPrompt:
      'Halo Admin HIFARA, saya ingin konsultasi paket Mobil Pengantin (Wedding Car) Medan. Mohon informasi unit dan jadwal yang tersedia.',
    secondaryLabel: 'Lihat Alphard',
    secondaryHref: '/armada/toyota-alphard-25-g-pearl',
  },
  {
    slug: 'corporate-overland-charter',
    name: 'Wisata Danau Toba & Dinas Luar Kota',
    badge: 'Layanan Khusus',
    scopeTag: 'Berastagi · Danau Toba · Samosir · Sumut',
    duration: 'Luar Kota & Korporat',
    quote_only: true,
    description:
      'Perjalanan nyaman lintas Sumatera Utara untuk liburan keluarga besar, outing kantor, maupun kunjungan dinas dengan tagihan resmi PT.',
    features: [
      'Rute fleksibel Berastagi, Parapat, Samosir & Sumut',
      'Bisa pesan multi-hari atau beberapa unit sekaligus',
      'Tersedia invoice resmi PT. Hilya Fatiyah Rachmat',
      'Opsi dokumentasi foto, video & drone sepanjang trip',
    ],
    image: '/images/hiace-premio-vip.jpg',
    ctaLabel: 'Rencanakan Rute & Penawaran',
    ctaWaPrompt:
      'Halo Admin HIFARA, saya ingin merencanakan perjalanan Wisata Danau Toba / Dinas Luar Kota. Mohon dibantu rekomendasi unit dan penawarannya.',
    secondaryLabel: 'Layanan Perusahaan',
    secondaryHref: '/perusahaan',
  },
];

export const showcaseAddons: ShowcaseAddon[] = [
  {
    id: 'fotografi-profesional',
    name: 'Fotografi Profesional',
    category: 'Foto Profesional',
    description:
      'Fotografer profesional mendampingi perjalanan bisnis, gathering kantor, wedding convoy, maupun wisata Danau Toba & Berastagi.',
    deliverables: [
      '80–150 foto resolusi tinggi hasil color-grading',
      'Galeri digital siap unduh & cetak berkualitas studio',
      'Pendampingan penuh sesuai jadwal perjalanan',
    ],
    image: '/images/addons/fotografi-profesional.jpg',
  },
  {
    id: 'videografi-cinematik-reels',
    name: 'Videografi Cinematik & Reels',
    category: 'Video Cinematik',
    description:
      'Rekam momen terbaik rombongan atau acara korporat Anda menjadi film pendek berkelas sinematik dan konten Reels/TikTok siap tayang.',
    deliverables: [
      'Video highlight 1–3 menit kualitas Full HD / 4K',
      'Versi vertikal 9:16 siap unggah Instagram & TikTok',
      'Stabilizer gimbal, audio jernih & musik berlisensi',
    ],
    image: '/images/addons/videografi-cinematik-reels.jpg',
  },
  {
    id: 'aerial-drone-4k',
    name: 'Aerial Drone 4K',
    category: 'Aerial Drone 4K',
    description:
      'Pengambilan sudut pandang udara yang dramatis untuk wisata alam Danau Toba, Berastagi, konvoi armada VIP, hingga dokumentasi proyek lapangan.',
    deliverables: [
      'Pilot drone berpengalaman & mematuhi zona terbang aman',
      'Footage udara 4K ultra-stabil & sinematik',
      'File raw + klip highlight teredit (menyesuaikan cuaca & izin)',
    ],
    image: '/images/addons/aerial-drone-4k.jpg',
  },
  {
    id: 'all-in-dokumentasi',
    name: 'All-In Dokumentasi (Foto + Video + Drone)',
    category: 'All-In Kru',
    description:
      'Paket lengkap 1 tim kreatif (Fotografer + Videografer + Pilot Drone) untuk acara korporat, family trip VIP, atau dokumentasi wedding eksklusif.',
    deliverables: [
      'Liputan penuh foto, video cinematik & aerial drone 4K',
      'Same-day teaser 30 detik untuk media sosial',
      'Koordinasi langsung bersama tim operasional HIFARA',
    ],
    image: '/images/addons/all-in-dokumentasi.jpg',
  },
];

export const showcaseGallery: GalleryItem[] = [
  {
    slug: 'galeri-alphard-porte-cochere',
    title: 'Penjemputan VIP Hotel & Kualanamu',
    category: 'Executive Transfer',
    body: 'Armada Toyota Alphard HEV Executive Lounge siap menyambut tamu korporat dan direksi di Medan dengan standar ketepatan waktu tinggi.',
    image_url: '/images/hero-alphard.jpg',
  },
  {
    slug: 'galeri-kabin-alphard-ottoman',
    title: 'Kabin Ottoman Executive Lounge',
    category: 'Interior VIP',
    body: 'Kabin senyap berlapis kulit premium dan pencahayaan ambient champagne untuk kenyamanan istirahat atau rapat di perjalanan.',
    image_url: '/images/alphard-interior.jpg',
  },
  {
    slug: 'galeri-hiace-premio-vip',
    title: 'Hiace Premio Luxury 9 Captain Seat',
    category: 'VIP Van',
    body: 'Kabin custom 9 kursi captain seat dengan lantai kayu mewah dan Smart TV untuk rombongan wisata Danau Toba & korporat.',
    image_url: '/images/hiace-interior.jpg',
  },
  {
    slug: 'galeri-chauffeur-hospitality',
    title: 'Standar Pelayanan Supir HIFARA',
    category: 'Layanan',
    body: 'Setiap pengemudi HIFARA Medan melewati kurasi etika layanan, pemahaman rute Sumut, serta standar seragam formal rapi.',
    image_url: '/images/chauffeur-corporate.jpg',
  },
  {
    slug: 'galeri-alphard-pearl-wedding',
    title: 'Toyota Alphard Pearl White Wedding',
    category: 'Wedding & Event',
    body: 'Pilihan utama untuk hari spesial di Medan—unit bersih mengilap dengan koordinasi langsung bersama Wedding Organizer.',
    image_url: '/images/alphard-pearl.jpg',
  },
  {
    slug: 'galeri-hiace-touring-overland',
    title: 'Wisata Berastagi & Danau Toba',
    category: 'Touring Sumut',
    body: 'Armada Toyota Hiace Premio Executive siap mengantar rombongan keluarga besar dan gathering kantor melintasi dataran tinggi Sumatera Utara.',
    image_url: '/images/hiace-executive.jpg',
  },
];

export const showcaseFaqs: FaqItem[] = [
  {
    category: 'Cara Pesan',
    q: 'Bagaimana cara memesan Alphard atau Hiace Premio di HIFARA?',
    a: 'Cukup pilih mobil di halaman Armada lalu klik Booking Unit, atau isi tujuan dan tanggal pada formulir Rencanakan Perjalanan di beranda. Setelah itu Anda langsung terhubung ke WhatsApp Admin Medan kami untuk cek ketersediaan dan info harga.',
  },
  {
    category: 'Supir & Layanan',
    q: 'Apakah sewa mobil sudah termasuk supir? Apakah bisa lepas kunci?',
    a: 'Semua unit HIFARA disewakan lengkap bersama supir resmi yang rapi, sopan, dan paham rute Sumatera Utara. Kami berfokus pada layanan dengan supir agar perjalanan Anda selalu nyaman, aman, dan bebas repot.',
  },
  {
    category: 'Bandara Kualanamu',
    q: 'Bagaimana jika pesawat saya ke Bandara Kualanamu mengalami delay?',
    a: 'Tidak perlu khawatir. Cukup kirimkan nomor penerbangan Anda saat pemesanan. Tim kami memantau jadwal kedatangan pesawat secara langsung, sehingga supir tetap menunggu dan siap menjemput saat Anda mendarat.',
  },
  {
    category: 'Luar Kota & Wisata',
    q: 'Apakah melayani perjalanan ke Berastagi, Danau Toba, dan luar kota lainnya?',
    a: 'Ya, selain dalam kota Medan dan Bandara Kualanamu, kami rutin melayani perjalanan multi-hari ke Berastagi, Parapat, Danau Toba, Samosir, Pematangsiantar, Bukit Lawang, hingga kota lainnya di Sumatera Utara.',
  },
  {
    category: 'Perusahaan & Invoice',
    q: 'Apakah tersedia invoice resmi untuk keperluan dinas kantor atau kontrak bulanan?',
    a: 'Tersedia. Di bawah badan usaha resmi PT. Hilya Fatiyah Rachmat, kami melayani kunjungan dinas, tamu VIP, event kantor, serta kontrak sewa bulanan lengkap dengan penawaran dan invoice resmi perusahaan.',
  },
  {
    category: 'Durasi Sewa',
    q: 'Berapa durasi pemakaian sewa harian di HIFARA?',
    a: 'Pemakaian standar harian adalah 12 jam per hari. Jika jadwal acara atau perjalanan Anda memerlukan waktu tambahan maupun multi-hari, tim admin kami siap menyesuaikan dengan kebutuhan Anda.',
  },
  {
    category: 'Dokumentasi',
    q: 'Bisakah sekalian menambah fotografer, videografer, atau drone?',
    a: 'Bisa. Saat mengisi formulir Booking Unit, Anda tinggal mencentang layanan dokumentasi tambahan (Foto, Video Sinematik, atau Aerial Drone 4K) agar kru kreatif ikut mendampingi perjalanan Anda.',
  },
];

export const testimonials: TestimonialItem[] = [
  {
    quote:
      'Penjemputan direksi kami dari Bandara Kualanamu ke JW Marriott Medan berjalan sangat mulus. Alphard Executive-nya sangat senyap, harum, dan supirnya sudah tiba 30 menit lebih awal.',
    author: 'Ir. Hendra Wijaya',
    role: 'Direktur Operasional · Medan Kota',
    avatar: '/images/avatar-client-1.jpg',
    trip: 'Toyota Alphard HEV · Airport VIP',
  },
  {
    quote:
      'Keluarga besar kami menyewa Hiace Premio Luxury 9 Seat untuk perjalanan ke Berastagi dan Parapat Danau Toba. Orang tua sangat nyaman dengan captain seat dan hiburannya—benar-benar serasa kelas bisnis.',
    author: 'dr. Nadia Kusuma, Sp.A',
    role: 'Dokter Spesialis · Medan Johor',
    avatar: '/images/avatar-client-2.jpg',
    trip: 'Hiace Premio VIP 9 Seat · Danau Toba',
  },
  {
    quote:
      'Tim kami memesan 2 unit Alphard dan 1 Hiace lengkap dengan dokumentasi drone untuk acara corporate gathering. Koordinasi admin Medan sangat responsif dan dokumen tagihannya rapi.',
    author: 'Rizky Pratama',
    role: 'Corporate Event Lead · Sumatera Utara',
    avatar: '/images/avatar-client-3.jpg',
    trip: 'Corporate Charter + Dokumentasi Drone',
  },
  {
    quote:
      'Untuk acara pernikahan adik kami di Hotel Adimulia Medan, Alphard Pearl White datang dalam kondisi super bersih mengilap dan supirnya sangat santun mengikuti susunan acara WO.',
    author: 'Aulia Rahman',
    role: 'Pengusaha Properti · Medan Polonia',
    avatar: '/images/avatar-client-1.jpg',
    trip: 'Toyota Alphard 2.5 G · Wedding Medan',
  },
  {
    quote:
      'Kunjungan dinas 3 hari dari Kualanamu ke Pematangsiantar dan Parapat berjalan tanpa kendala. Hiace Premio Executive 12 Seat sangat lega dan tenang sepanjang perjalanan.',
    author: 'dr. Maya Siregar',
    role: 'Ketua Panitia Simposium · Medan',
    avatar: '/images/avatar-client-2.jpg',
    trip: 'Hiace Premio 12 Seat · Dinas Sumut',
  },
];

export const showcasePartners: PartnerItem[] = [
  { name: 'Kualanamu Executive Transfer', sector: 'Layanan Bandara', monogram: 'KE' },
  { name: 'Medan Grand Hotel Network', sector: 'Perhotelan Bintang 5', monogram: 'MG' },
  { name: 'Sumatera Energy Corp', sector: 'Transportasi Perusahaan', monogram: 'SE' },
  { name: 'Toba Heritage Resort', sector: 'Luxury Tourism', monogram: 'TH' },
  { name: 'Deli Executive Golf Club', sector: 'VIP Leisure', monogram: 'DE' },
  { name: 'Nusantara Medical Summit', sector: 'Conference & Event', monogram: 'NM' },
  { name: 'Sumbagut Industrial Group', sector: 'Enterprise Charter', monogram: 'SI' },
  { name: 'Aurora Wedding Organizer Medan', sector: 'Wedding Partner', monogram: 'AW' },
];

export function enrichFleetRow(row: Record<string, any>) {
  const hay = `${row.slug || ''} ${row.name || ''}`.toLowerCase();
  let match: VehicleSpec;
  if (hay.includes('hiace') || hay.includes('premio')) {
    match = showcaseVehicles[0];
  } else if (hay.includes('alphard') || hay.includes('vellfire') || hay.includes('villfier')) {
    match = showcaseVehicles[1];
  } else if (hay.includes('innova') || hay.includes('reborn') || hay.includes('zenix')) {
    match = showcaseVehicles[2];
  } else if (hay.includes('mercedes') || hay.includes('marcedes') || hay.includes('benz') || hay.includes('mercy')) {
    match = showcaseVehicles[3];
  } else {
    match = showcaseVehicles[0];
  }

  return {
    ...match,
    id: String(row.id || match.slug),
    dbId: row.id ? String(row.id) : undefined,
    slug: String(row.slug || match.slug),
    name: String(row.name || match.name),
    capacity: Number(row.capacity || match.capacity),
    description: row.description && String(row.description).length > 80 ? String(row.description) : match.description,
    shortDesc:
      row.description &&
      String(row.description).length <= 180 &&
      !String(row.description).toLowerCase().includes('contoh katalog')
        ? String(row.description)
        : match.shortDesc,
    image: row.image_url || match.image,
    gallery: row.image_url
      ? [{ src: String(row.image_url), caption: String(row.name || match.name) }, ...match.gallery.slice(1)]
      : match.gallery,
    isFromDb: true,
  };
}
