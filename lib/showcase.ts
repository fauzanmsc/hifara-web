export type VehicleSpec = {
  slug: string;
  name: string;
  subtitle: string;
  category: 'vip-van' | 'luxury-mpv' | 'executive-mpv' | 'luxury-sedan';
  categoryLabel: string;
  badge: string;
  capacity: number;
  capacityLabel?: string;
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
  slides?: { src: string; label?: string }[];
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
    subtitle: 'VIP Van & Touring Rombongan · Pilihan 9 Seat & 14 Seat + Driver Profesional',
    category: 'vip-van',
    categoryLabel: 'VIP Van',
    badge: 'Best Seller',
    capacity: 14,
    capacityLabel: '9 & 14 Seat',
    luggage: '8–10 Koper Besar',
    transmission: 'Manual 6-Speed Smooth',
    fuel: 'Diesel Euro 4',
    year: '2025 / 2026',
    image: '/images/hiace-premio-vip.jpg',
    gallery: [
      { src: '/images/hiace-premio-vip.jpg', caption: 'Tampak Luar Toyota Hiace Premio VIP' },
      { src: '/images/hiace-executive.jpg', caption: 'Tampak Depan Samping Hiace Premio 9 & 14 Seat' },
    ],
    shortDesc:
      'Toyota Hiace Premio dengan pilihan konfigurasi 9 Seat VIP dan 14 Seat yang lega, senyap, dan nyaman untuk rombongan bisnis, keluarga, maupun perjalanan wisata.',
    description:
      'Toyota Hiace Premio adalah pilihan utama HIFARA dengan opsi 9 Seat VIP (Captain Seat) maupun 14 Seat Executive untuk rombongan perusahaan, kunjungan dinas, family vacation, hingga perjalanan wisata multi-hari. Desain semi-bonnet senyap, AC ducting merata, serta suspensi empuk membuat perjalanan jarak jauh tetap rileks.',
    highlights: [
      'Tersedia Pilihan Konfigurasi 9 Seat VIP & 14 Seat',
      'Desain Semi-Bonnet Lebih Senyap & Stabil di Perjalanan Jauh',
      'AC Individual Ducting Merata & Port Charger USB',
      'Hiburan Audio Multimedia & Smart TV Kabin',
      'Bagasi Luas untuk Koper Rombongan & Peralatan Acara',
      'Suspensi Nyaman untuk Perjalanan Dalam Kota maupun Luar Kota',
    ],
    included: [
      'Durasi sewa standar 12 jam per hari',
      'Driver senior berpengalaman & ramah',
      'Unit terawat bengkel resmi, bersih & steril sebelum keberangkatan',
      'Air mineral & perlengkapan kenyamanan kabin',
      'Dukungan operasional siaga dari tim HIFARA',
    ],
    excluded: [
      'BBM sesuai pemakaian perjalanan',
      'Biaya tol, parkir, dan retribusi area/wisata',
      'Biaya penyeberangan kapal/ferry bila melintasi perairan',
      'Akomodasi & makan pengemudi untuk perjalanan menginap luar kota',
    ],
    idealFor: ['Paket Wisata Eksklusif', 'Rombongan Korporat', 'Family Vacation', 'Event & Gathering'],
  },
  {
    slug: 'alphard-vellfire',
    name: 'Alphard / Vellfire',
    subtitle: 'Flagship Luxury MPV + Driver Profesional · VVIP & Wedding',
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
      { src: '/images/alphard-executive.jpg', caption: 'Tampak Depan Samping Alphard / Vellfire Black Obsidian' },
      { src: '/images/alphard-pearl.jpg', caption: 'Tampak Depan Samping Alphard Pearl White' },
      { src: '/images/hero-alphard.jpg', caption: 'Tampak Eksterior Alphard Executive Class' },
    ],
    shortDesc:
      'Toyota Alphard & Vellfire kelas satu dengan kursi Ottoman kulit premium, kabin ultra-senyap, dan privasi penuh untuk tamu VVIP, direksi, serta mobil pengantin.',
    description:
      'Toyota Alphard / Vellfire adalah armada flagship HIFARA untuk direksi, tamu kenegaraan, delegasi korporat, dan pernikahan mewah. Dilengkapi kursi Captain Seat elektrik dengan legrest Ottoman, dual power sliding door, tirai privasi, dan peredaman kabin terbaik untuk berbagai agenda perjalanan Anda.',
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
      'Driver profesional berseragam & berpengalaman tamu VVIP',
      'Unit steril, wangi, dan terawat bengkel resmi',
      'Air mineral premium, tisu & payung eksklusif di kabin',
      'Pemantauan jadwal penerbangan untuk layanan antar-jemput bandara',
    ],
    excluded: [
      'BBM sesuai pemakaian perjalanan',
      'Biaya tol, parkir bandara/hotel, dan retribusi area',
      'Dekorasi bunga wedding (tersedia sesuai permintaan)',
      'Akomodasi & makan pengemudi untuk perjalanan menginap luar kota',
    ],
    idealFor: ['Tamu VVIP & Direksi', 'VIP Antar Jemput Bandara', 'Luxury Wedding Car', 'Kunjungan Bisnis'],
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
    image: '/images/innova-zenix-vip.jpg',
    gallery: [
      { src: '/images/innova-zenix-vip.jpg', caption: 'Tampak Depan Samping Toyota Innova Reborn / Zenix' },
    ],
    shortDesc:
      'Toyota Kijang Innova Reborn & Innova Zenix Hybrid yang tangguh, hemat, dan lapang—pilihan paling fleksibel untuk perjalanan dinas, antar-jemput bandara, hingga wisata keluarga.',
    description:
      'Innova Reborn / Zenix menghadirkan keseimbangan ideal antara kenyamanan kabin keluarga, ketangguhan mesin untuk rute dalam maupun luar kota, dan efisiensi biaya operasional. Sangat cocok untuk kunjungan kerja instansi/korporat, antar-jemput bandara, hingga perjalanan keluarga.',
    highlights: [
      'Tersedia Pilihan Innova Zenix Hybrid & Innova Reborn Diesel',
      'Kabin Lapang 7 Penumpang dengan Opsi Captain Seat',
      'AC Double Blower Sejuk Merata & Suspensi Nyaman',
      'Tangguh untuk Rute Perkotaan hingga Perjalanan Luar Kota',
      'Head Unit Multimedia & Port Pengisian Daya',
      'Kabin Bersih, Bebas Asap Rokok & Perawatan Berkala',
    ],
    included: [
      'Durasi sewa standar 12 jam per hari',
      'Driver profesional, ramah & tepat waktu',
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
    idealFor: ['Perjalanan Dinas & Instansi', 'Airport Transfer', 'Liburan Keluarga', 'Mobilitas Bisnis'],
  },
  {
    slug: 'mercedes-benz',
    name: 'Mercedes-Benz',
    subtitle: 'Executive Luxury Sedan · Prestise Tertinggi VVIP & Wedding',
    category: 'luxury-sedan',
    categoryLabel: 'Luxury Sedan',
    badge: 'Executive Class',
    capacity: 4,
    luggage: '3 Koper Besar',
    transmission: 'Automatic 9G-TRONIC',
    fuel: 'Bensin Premium',
    year: '2024 / 2026',
    image: '/images/mercedes-benz-sclass.jpg',
    gallery: [
      { src: '/images/mercedes-benz-sclass.jpg', caption: 'Tampak Depan Samping Mercedes-Benz S-Class Black Obsidian' },
    ],
    shortDesc:
      'Sedan mewah Mercedes-Benz dengan siluet elegan, interior kulit prestisius, dan kenyamanan berkendara khas Jerman untuk tamu VVIP, pimpinan perusahaan, dan mobil pengantin.',
    description:
      'Mercedes-Benz Executive Class dari HIFARA dirancang bagi Anda yang mengutamakan prestise, ketenangan kabin, dan kesan berkelas pada setiap kedatangan. Ideal untuk tamu VVIP, acara kenegaraan/protokoler, pertemuan bisnis tingkat tinggi, hingga luxury wedding car eksklusif.',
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
    idealFor: ['Tamu VVIP & Protokoler', 'Luxury Wedding Car', 'CEO & Direksi', 'Acara Kenegaraan & Gala'],
  },
];

export const showcasePackages: ShowcasePackage[] = [
  {
    slug: 'luxury-wedding-car',
    name: 'Luxury Wedding Car',
    badge: 'Edisi Spesial',
    scopeTag: 'Wedding · Akad · Resepsi Eksklusif',
    duration: 'Acara Pernikahan & VIP',
    quote_only: false,
    description:
      'Tampil elegan dan berkesan di hari bahagia dengan pilihan Mercedes-Benz atau Alphard / Vellfire berhiasan dekorasi wedding car mewah serta chauffeur berseragam formal.',
    features: [
      'Pilihan unit Mercedes-Benz atau Alphard / Vellfire berhiasan wedding',
      'Chauffeur formal berjas rapi & siaga mengikuti susunan acara',
      'Koordinasi penuh bersama tim Wedding Organizer & keluarga',
      'Tersedia opsi paket dokumentasi Foto, Video, dan Drone',
    ],
    image: '/images/wedding-mercedes.jpg',
    slides: [
      { src: '/images/wedding-mercedes.jpg', label: 'Mercedes-Benz · Wedding Decor' },
      { src: '/images/wedding-alphard.jpg', label: 'Alphard / Vellfire · Wedding Decor' },
    ],
    ctaLabel: 'Konsultasi Lebih Lanjut',
    ctaWaPrompt:
      'Halo Admin HIFARA, saya ingin berkonsultasi mengenai layanan *Luxury Wedding Car* (Mercedes-Benz / Alphard / Vellfire dengan dekorasi wedding). Mohon informasi ketersediaan jadwal dan penawarannya.',
    secondaryLabel: '',
    secondaryHref: '',
  },
  {
    slug: 'vip-antar-jemput-bandara',
    name: 'VIP Antar Jemput Bandara',
    badge: 'Prioritas VIP',
    scopeTag: 'Airport Transfer · Bisnis & Protokoler',
    duration: 'Penjemputan & Pengantaran Bandara',
    quote_only: false,
    description:
      'Penjemputan dan pengantaran bandara kelas eksekutif tanpa antre. Jadwal penerbangan dipantau secara berkala dan driver profesional sudah siaga menyambut kedatangan Anda.',
    features: [
      'Pemantauan jadwal penerbangan secara real-time & tunggu fleksibel',
      'Bantuan penuh bagasi & penjemputan langsung di pintu kedatangan',
      'Pilihan armada Alphard / Vellfire, Mercedes-Benz, Innova & Hiace',
      'Ideal untuk direksi, tamu VIP, korporat, maupun keluarga',
    ],
    image: '/images/service-airport-kno.jpg',
    slides: [
      { src: '/images/service-airport-kno.jpg', label: 'Alphard Executive · Airport VIP' },
      { src: '/images/service-airport-mercedes.jpg', label: 'Mercedes-Benz · Protokoler Bandara' },
    ],
    ctaLabel: 'Konsultasi Lebih Lanjut',
    ctaWaPrompt:
      'Halo Admin HIFARA, saya ingin berkonsultasi mengenai layanan *VIP Antar Jemput Bandara*. Mohon informasi pilihan armada dan tarif layanannya.',
    secondaryLabel: '',
    secondaryHref: '',
  },
  {
    slug: 'paket-wisata-eksklusif',
    name: 'Paket Wisata Eksklusif',
    badge: 'Rekomendasi Tour',
    scopeTag: 'Private Tour · Family & Group Charter',
    duration: 'Wisata Harian & Multi-Hari',
    quote_only: true,
    description:
      'Nikmati perjalanan wisata yang santai dan terorganisir bersama keluarga besar, rombongan perusahaan, maupun private tour dengan rute fleksibel dan armada kelas atas.',
    features: [
      'Rute & durasi perjalanan fleksibel sesuai rencana wisata Anda',
      'Armada Hiace Premio (9 & 14 Seat), Alphard, dan Innova terawat',
      'Driver ramah, berpengalaman wisata, serta siap bantu itinerary',
      'Bisa sekalian tambah layanan Foto, Video, dan Drone untuk dokumentasi',
    ],
    image: '/images/service-wisata-view.jpg',
    slides: [
      { src: '/images/service-wisata-view.jpg', label: 'Hiace Premio · Panorama Wisata' },
      { src: '/images/service-wisata-alphard.jpg', label: 'Alphard Executive · Private Resort Tour' },
    ],
    ctaLabel: 'Konsultasi Lebih Lanjut',
    ctaWaPrompt:
      'Halo Admin HIFARA, saya ingin berkonsultasi mengenai *Paket Wisata Eksklusif*. Mohon dibantu rekomendasi armada dan penawaran perjalanan sesuai rencana kami.',
    secondaryLabel: '',
    secondaryHref: '',
  },
];

export const showcaseAddons: ShowcaseAddon[] = [
  {
    id: 'foto-video-drone',
    name: 'Foto, Video, dan Drone',
    category: 'Layanan Dokumentasi Lengkap',
    description:
      'Satu layanan dokumentasi terintegrasi bersama tim kreatif profesional (Fotografer, Videografer Cinematik & Pilot Aerial Drone 4K) untuk mengabadikan perjalanan wisata, mobilitas bisnis, hingga acara wedding Anda dalam kualitas sinematik.',
    deliverables: [
      'Fotografi profesional resolusi tinggi hasil color-grading siap unduh & cetak',
      'Videografi cinematik highlight 4K/Full HD & format vertikal Reels / TikTok',
      'Pengambilan sudut pandang udara Aerial Drone 4K ultra-stabil oleh pilot berpengalaman',
      'Satu tim kru kreatif terkoordinasi langsung bersama jadwal perjalanan armada HIFARA',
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
    slug: 'galeri-mercedes-executive',
    title: 'Mercedes-Benz S-Class Executive',
    category: 'Executive Sedan',
    body: 'Sedan mewah Mercedes-Benz Black Obsidian siap menghadirkan kesan berkelas untuk tamu VVIP, pimpinan perusahaan, maupun acara resmi.',
    image_url: '/images/mercedes-benz-sclass.jpg',
  },
  {
    slug: 'galeri-hiace-premio-vip',
    title: 'Hiace Premio 9 & 14 Seat Touring',
    category: 'VIP Van',
    body: 'Armada Hiace Premio pilihan 9 Seat VIP maupun 14 Seat untuk kenyamanan perjalanan rombongan wisata, keluarga besar, dan korporat.',
    image_url: '/images/service-wisata-view.jpg',
  },
  {
    slug: 'galeri-chauffeur-hospitality',
    title: 'Standar Pelayanan Driver HIFARA',
    category: 'Layanan',
    body: 'Setiap pengemudi HIFARA melewati kurasi etika layanan, penguasaan rute perjalanan, serta standar seragam formal rapi.',
    image_url: '/images/chauffeur-corporate.jpg',
  },
  {
    slug: 'galeri-alphard-pearl-wedding',
    title: 'Luxury Wedding Car Decoration',
    category: 'Wedding & Event',
    body: 'Pilihan utama untuk hari spesial — unit Mercedes-Benz & Alphard / Vellfire berhiasan wedding elegan dengan koordinasi bersama Wedding Organizer.',
    image_url: '/images/wedding-alphard.jpg',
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
    a: 'Cukup pilih mobil di halaman Armada lalu klik Booking Unit, atau isi tujuan dan tanggal pada formulir Rencanakan Perjalanan di beranda. Setelah itu Anda langsung terhubung ke WhatsApp Admin HIFARA untuk cek ketersediaan dan info harga.',
  },
  {
    category: 'Driver & Layanan',
    q: 'Apakah sewa mobil sudah termasuk driver? Apakah bisa lepas kunci?',
    a: 'Semua unit HIFARA disewakan lengkap bersama driver resmi yang rapi, sopan, dan berpengalaman. Kami berfokus pada layanan dengan driver agar perjalanan Anda selalu nyaman, aman, dan bebas repot.',
  },
  {
    category: 'Bandara Kualanamu',
    q: 'Bagaimana jika pesawat saya ke Bandara Kualanamu mengalami delay?',
    a: 'Tidak perlu khawatir. Cukup kirimkan nomor penerbangan Anda saat pemesanan. Tim kami memantau jadwal kedatangan pesawat secara langsung, sehingga driver tetap menunggu dan siap menjemput saat Anda mendarat.',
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
      'Penjemputan direksi kami dari Bandara Kualanamu ke JW Marriott Medan berjalan sangat mulus. Alphard Executive-nya sangat senyap, harum, dan drivernya sudah tiba 30 menit lebih awal.',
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
      'Tim kami memesan 2 unit Alphard dan 1 Hiace lengkap dengan dokumentasi drone untuk acara corporate gathering. Koordinasi admin HIFARA sangat responsif dan dokumen tagihannya rapi.',
    author: 'Rizky Pratama',
    role: 'Corporate Event Lead · Sumatera Utara',
    avatar: '/images/avatar-client-3.jpg',
    trip: 'Corporate Charter + Dokumentasi Drone',
  },
  {
    quote:
      'Untuk acara pernikahan adik kami di Hotel Adimulia Medan, Alphard Pearl White datang dalam kondisi super bersih mengilap dan drivernya sangat santun mengikuti susunan acara WO.',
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
