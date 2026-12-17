export type VehicleSpec = {
  slug: string;
  name: string;
  subtitle: string;
  category: 'luxury-mpv' | 'vip-van';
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
  duration: string;
  quote_only: boolean;
  description: string;
  features: string[];
  image: string;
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
    slug: 'toyota-alphard-hev-executive',
    name: 'Toyota Alphard HEV Executive Lounge',
    subtitle: 'Flagship VIP Chauffeur MPV · Medan & Kualanamu',
    category: 'luxury-mpv',
    categoryLabel: 'Luxury MPV',
    badge: 'Flagship VIP',
    capacity: 6,
    luggage: '4 Koper Besar',
    transmission: 'Hybrid e-CVT',
    fuel: 'Hybrid Bensin',
    year: '2025 / 2026',
    image: '/images/alphard-executive.jpg',
    gallery: [
      { src: '/images/alphard-executive.jpg', caption: 'Eksterior Black Obsidian Executive' },
      { src: '/images/alphard-interior.jpg', caption: 'Kabin Ottoman Captain Seat & Ambient Gold' },
      { src: '/images/hero-alphard.jpg', caption: 'Penjemputan VIP Hotel & Kualanamu' },
    ],
    shortDesc:
      'Kenyamanan kelas satu dengan kursi Ottoman kulit premium, kabin hybrid senyap, dan privasi penuh untuk tamu VVIP di Medan & Sumatera Utara.',
    description:
      'Toyota Alphard HEV Executive Lounge adalah armada unggulan HIFARA Medan bagi direksi, tamu kenegaraan, kunjungan korporat, dan keluarga VIP. Dilengkapi kursi Captain Seat elektrik dengan sandaran kaki Ottoman, kontrol iklim multi-zona, tirai privasi elektrik, dan peredaman kabin terbaik untuk rute Medan Kota, Bandara Kualanamu, hingga Berastagi & Danau Toba.',
    highlights: [
      'Captain Seat Elektrik dengan Legrest Ottoman & Pijat',
      'Kabin Ultra-Senyap Teknologi Hybrid Terbaru',
      'Ambient Ceiling Lighting & Dual Sunroof',
      'Meja Lipat Eksekutif & Port Pengisian Cepat USB-C',
      'Tirai Privasi Kaca Samping & Belakang',
      'Sistem Audio Premium + Air Purifier Nanoe-X',
    ],
    included: [
      'Durasi sewa standar 12 jam per hari',
      'Chauffeur profesional berseragam & berpengalaman rute Sumut',
      'Unit terawat bengkel resmi, steril & wangi sebelum penjemputan',
      'Air mineral premium, tisu & payung eksklusif di kabin',
      'Koordinasi jadwal & pemantauan penerbangan Bandara Kualanamu',
    ],
    excluded: [
      'BBM sesuai pemakaian perjalanan',
      'Biaya tol, parkir bandara/hotel, dan retribusi area',
      'Tiket masuk destinasi wisata atau biaya penyeberangan',
      'Akomodasi & makan pengemudi untuk perjalanan menginap luar kota',
    ],
    idealFor: ['Tamu VVIP & Direksi', 'Transfer Kualanamu (KNO)', 'Wedding Car Medan', 'Kunjungan Bisnis'],
  },
  {
    slug: 'toyota-hiace-premio-luxury-vip',
    name: 'Toyota Hiace Premio Luxury VIP (9 Seat)',
    subtitle: 'Private Jet on Wheels · Custom Captain Cabin',
    category: 'vip-van',
    categoryLabel: 'VIP Van',
    badge: 'Best Seller',
    capacity: 9,
    luggage: '8–10 Koper Besar',
    transmission: 'Manual 6-Speed Smooth',
    fuel: 'Diesel Euro 4',
    year: '2025 / 2026',
    image: '/images/hiace-premio-vip.jpg',
    gallery: [
      { src: '/images/hiace-premio-vip.jpg', caption: 'Eksterior Hiace Premio Silver Luxury' },
      { src: '/images/hiace-interior.jpg', caption: 'Kabin Custom 9 Captain Seat & Wood Flooring' },
      { src: '/images/hiace-executive.jpg', caption: 'Siap Perjalanan Berastagi & Danau Toba' },
    ],
    shortDesc:
      'Hiace Premio modifikasi kabin VIP 9 kursi Captain Seat, lantai kayu yacht-style, hiburan Smart TV & karaoke untuk rombongan eksekutif dan wisata Danau Toba.',
    description:
      'Dirancang ulang untuk menghadirkan kenyamanan kelas bisnis di jalan raya Sumatera Utara. Toyota Hiace Premio Luxury VIP berkapasitas 9 penumpang menawarkan ruang kaki ekstra lega, 9 kursi kulit Captain Seat individual, lantai motif kayu mewah, pencahayaan ambient hangat, dan hiburan Smart TV + karaoke untuk perjalanan dalam kota Medan maupun wisata Parapat, Samosir, dan Berastagi.',
    highlights: [
      'Konfigurasi 9 Captain Seat Kulit Individual & Legrest',
      'Lantai Kayu Premium & Pencahayaan Ambient LED',
      'Smart TV 32" + Sistem Audio & Karaoke Kabin',
      'Port Charger USB di Setiap Kursi Penumpang',
      'Bagasi Luas untuk Koper Golf & Perjalanan Jauh',
      'Suspensi Halus & Stabil untuk Rute Pegunungan Berastagi–Toba',
    ],
    included: [
      'Durasi sewa standar 12 jam per hari',
      'Pengemudi senior spesialis rute Medan, Berastagi & Danau Toba',
      'Kabin higienis dengan inspeksi teknis pra-keberangkatan',
      'Air mineral dingin & perlengkapan perjalanan',
      'Dukungan operasional siaga dari tim HIFARA Medan',
    ],
    excluded: [
      'BBM sesuai pemakaian perjalanan',
      'Biaya tol, parkir, dan tiket masuk lokasi wisata',
      'Biaya penyeberangan kapal/ferry (mis. Samosir)',
      'Akomodasi & makan pengemudi untuk perjalanan menginap luar kota',
    ],
    idealFor: ['Wisata VIP Danau Toba', 'Rombongan Direksi & Golf', 'Family Vacation Medan', 'Site Visit Korporat'],
  },
  {
    slug: 'toyota-alphard-pearl-vip',
    name: 'Toyota Alphard 2.5 G Pearl Edition',
    subtitle: 'Elegant White Executive MPV · Wedding & Family',
    category: 'luxury-mpv',
    categoryLabel: 'Luxury MPV',
    badge: 'Favorit Wedding',
    capacity: 6,
    luggage: '4 Koper Besar',
    transmission: 'Automatic CVT',
    fuel: 'Bensin',
    year: '2024 / 2025',
    image: '/images/alphard-pearl.jpg',
    gallery: [
      { src: '/images/alphard-pearl.jpg', caption: 'Eksterior Pearl White Elegan' },
      { src: '/images/alphard-interior.jpg', caption: 'Kabin Luas Berkelas dengan Captain Seat' },
      { src: '/images/chauffeur-corporate.jpg', caption: 'Standar Layanan Chauffeur Formal' },
    ],
    shortDesc:
      'Tampilan Pearl White yang anggun dan berwibawa—pilihan terpopuler untuk mobil pengantin di Medan, perjalanan keluarga, dan penjemputan Kualanamu.',
    description:
      'Menghadirkan perpaduan sempurna antara keanggunan eksterior Pearl White dan keleluasaan kabin khas Alphard. Sangat diminati untuk acara pernikahan di hotel-hotel Medan, acara keluarga besar, hingga mobilitas bisnis eksekutif.',
    highlights: [
      'Warna Eksterior Pearl White Eksklusif & Terawat',
      'Kursi Captain Seat Nyaman dengan Reclining Elektrik',
      'Pintu Geser Otomatis Kiri & Kanan (Dual Power Sliding Door)',
      'AC Triple-Zone Sejuk Merata hingga Baris Belakang',
      'Kabin Bersih, Bebas Asap Rokok & Sterilisasi Ozon',
      'Opsi Dekorasi Pita & Bunga Wedding (By Request)',
    ],
    included: [
      'Durasi sewa standar 12 jam per hari',
      'Chauffeur rapi, ramah & tepat waktu',
      'Koordinasi langsung dengan Wedding Organizer (WO) atau Hotel',
      'Air mineral & perlengkapan kenyamanan kabin',
      'Dukungan pelanggan responsif 24 jam',
    ],
    excluded: [
      'BBM, tol, dan parkir lokasi acara/hotel',
      'Dekorasi bunga mobil (tersedia sebagai layanan tambahan)',
      'Tambahan waktu di luar durasi standar 12 jam/hari',
      'Akomodasi & makan pengemudi untuk perjalanan menginap luar kota',
    ],
    idealFor: ['Mobil Pengantin Medan', 'Keluarga Premium', 'City Tour Eksekutif', 'Antar-Jemput Kualanamu'],
  },
  {
    slug: 'toyota-hiace-premio-executive-12',
    name: 'Toyota Hiace Premio Executive (12 Seat)',
    subtitle: 'Spacious Group Touring · Medan – Danau Toba',
    category: 'vip-van',
    categoryLabel: 'VIP Van',
    badge: 'Rombongan',
    capacity: 12,
    luggage: '10 Koper Sedang',
    transmission: 'Manual 6-Speed',
    fuel: 'Diesel Euro 4',
    year: '2024 / 2025',
    image: '/images/hiace-executive.jpg',
    gallery: [
      { src: '/images/hiace-executive.jpg', caption: 'Hiace Premio Pearl White Siap Touring' },
      { src: '/images/hiace-interior.jpg', caption: 'Interior Lega, Rapi & AC Merata' },
      { src: '/images/hiace-premio-vip.png'.replace('.png', '.jpg'), caption: 'Tampilan Profesional untuk Event & Korporat' },
    ],
    shortDesc:
      'Solusi terbaik untuk rombongan hingga 12 penumpang di Medan & Sumatera Utara—kabin semi-bonnet lebih senyap dan nyaman untuk wisata maupun dinas.',
    description:
      'Toyota Hiace Premio Executive 12 penumpang memberikan keseimbangan optimal antara kapasitas grup dan kenyamanan perjalanan jarak jauh. Desain semi-bonnet membuat kabin lebih senyap dan minim getaran untuk perjalanan wisata Danau Toba, Berastagi, Bukit Lawang, maupun kunjungan kerja perusahaan.',
    highlights: [
      'Kapasitas Nyaman 12 Penumpang dengan Kursi Reclining',
      'Desain Semi-Bonnet: Kabin Lebih Senyap & Aman',
      'Atap Kabin Tinggi — Lega untuk Keluar-Masuk Penumpang',
      'AC Individual Ducting Merata di Seluruh Baris',
      'Sistem Hiburan Audio & Layar Kabin',
      'Ruang Bagasi Luas & Rapi di Bagian Belakang',
    ],
    included: [
      'Durasi sewa standar 12 jam per hari',
      'Pengemudi berpengalaman, sopan & menguasai rute wisata/bisnis Sumut',
      'Unit rutin servis bengkel resmi & layak jalan',
      'Air mineral & perlengkapan P3K standar',
      'Koordinasi itinerary fleksibel bersama tim HIFARA Medan',
    ],
    excluded: [
      'BBM sesuai pemakaian perjalanan',
      'Biaya tol, parkir, dan retribusi area wisata',
      'Biaya penyeberangan ferry & tiket masuk destinasi',
      'Akomodasi & makan pengemudi untuk perjalanan menginap luar kota',
    ],
    idealFor: ['Outing & Gathering Kantor', 'Wisata Danau Toba & Berastagi', 'Rombongan Pernikahan', 'Kunjungan Dinas'],
  },
];

export const showcasePackages: ShowcasePackage[] = [
  {
    slug: 'executive-full-day-chauffeur',
    name: 'Executive Harian Medan',
    badge: 'Paling Diminati',
    duration: 'Standar 12 Jam / Hari · Dalam Kota Medan',
    quote_only: false,
    description:
      'Sewa Alphard atau Hiace Premio lengkap dengan chauffeur berseragam untuk mobilitas harian, rapat lintas lokasi, dan agenda keluarga di Kota Medan.',
    features: [
      'Durasi sewa standar 12 jam per hari',
      'Pilihan armada Alphard atau Hiace Premio terawat',
      'Pengemudi profesional berseragam & tepat waktu',
      'Fleksibel multi-destinasi Medan, Binjai & Deli Serdang',
    ],
    image: '/images/chauffeur-corporate.jpg',
  },
  {
    slug: 'vip-airport-transfer',
    name: 'VIP Bandara Kualanamu (KNO)',
    badge: 'Tepat Waktu',
    duration: 'Pick-Up / Drop-Off Kualanamu',
    quote_only: false,
    description:
      'Penjemputan & pengantaran Bandara Internasional Kualanamu ke hotel atau kantor di Medan dengan flight tracking otomatis dan sambutan VIP.',
    features: [
      'Pemantauan jadwal pesawat Kualanamu secara real-time',
      'Bantuan bagasi penuh oleh chauffeur terlatih',
      'Kabin dingin, harum & siap berangkat tanpa antre',
      'Ideal untuk direksi, tamu ekspatriat & delegasi',
    ],
    image: '/images/hero-alphard.jpg',
  },
  {
    slug: 'luxury-wedding-event',
    name: 'Luxury Wedding Car Medan',
    badge: 'Edisi Spesial',
    duration: 'Standar 12 Jam / Hari · Acara Pernikahan',
    quote_only: false,
    description:
      'Hadirkan kemewahan di hari bahagia Anda dengan Toyota Alphard bersih mengilap, chauffeur berjas formal, dan opsi unit Hiace pendamping keluarga.',
    features: [
      'Toyota Alphard Obsidian Black atau Pearl White',
      'Chauffeur formal siap siaga sepanjang rangkaian acara',
      'Koordinasi langsung dengan Wedding Organizer Medan',
      'Tersedia tambahan tim fotografi & videografi wedding convoy',
    ],
    image: '/images/alphard-pearl.jpg',
  },
  {
    slug: 'corporate-overland-charter',
    name: 'Overland Danau Toba & Korporat',
    badge: 'Penawaran Khusus',
    duration: 'Multi-Hari (12 Jam/Hari) · Sumut & Korporat',
    quote_only: true,
    description:
      'Paket khusus wisata Berastagi–Danau Toba–Samosir, kunjungan dinas proyek, konferensi, atau kontrak bulanan perusahaan dengan invoice resmi.',
    features: [
      'Penawaran khusus untuk multi-hari atau beberapa unit',
      'Dedicated Account Officer HIFARA Medan 24/7',
      'Dokumen tagihan lengkap PT. Hilya Fatiyah Rachmat',
      'Dapat digabung dengan kru foto, video & drone 4K',
    ],
    image: '/images/hiace-premio-vip.jpg',
  },
];

export const showcaseAddons: ShowcaseAddon[] = [
  {
    id: 'fotografi-perjalanan',
    name: 'Fotografi Perjalanan & Event',
    category: 'Foto Profesional',
    description:
      'Fotografer profesional mendampingi perjalanan bisnis, gathering kantor, wedding convoy, maupun wisata Danau Toba & Berastagi.',
    deliverables: [
      '80–150 foto resolusi tinggi hasil color-grading',
      'Galeri digital siap unduh & cetak berkualitas studio',
      'Pendampingan penuh sesuai itinerary perjalanan',
    ],
    image: '/images/addon-photography.jpg',
  },
  {
    id: 'videografi-sinematik',
    name: 'Videografi Sinematik & Reels',
    category: 'Video Sinematik',
    description:
      'Rekam momen terbaik rombongan atau acara korporat Anda menjadi film pendek berkelas sinematik dan konten Reels/TikTok siap tayang.',
    deliverables: [
      'Video highlight 1–3 menit kualitas Full HD / 4K',
      'Versi vertikal 9:16 siap unggah Instagram & TikTok',
      'Stabilizer gimbal, audio jernih & musik berlisensi',
    ],
    image: '/images/addon-videography.jpg',
  },
  {
    id: 'dokumentasi-drone-4k',
    name: 'Aerial Drone 4K Cinematography',
    category: 'Aerial Drone',
    description:
      'Pengambilan sudut pandang udara yang dramatis untuk wisata alam Danau Toba, Berastagi, konvoi armada VIP, hingga dokumentasi proyek lapangan.',
    deliverables: [
      'Pilot drone berpengalaman & mematuhi zona terbang aman',
      'Footage udara 4K ultra-stabil & sinematik',
      'File raw + klip highlight teredit (menyesuaikan cuaca & izin)',
    ],
    image: '/images/addon-drone.svg',
  },
  {
    id: 'paket-dokumentasi-lengkap',
    name: 'All-In Dokumentasi (Foto + Video + Drone)',
    category: 'Bundling Kru',
    description:
      'Paket lengkap 1 tim kreatif (Fotografer + Videografer + Pilot Drone) untuk acara korporat, family trip VIP, atau dokumentasi wedding eksklusif.',
    deliverables: [
      'Liputan penuh foto, video sinematik & aerial drone 4K',
      'Same-day teaser 30 detik untuk media sosial',
      'Koordinasi langsung bersama tim operasional HIFARA',
    ],
    image: '/images/addon-allin-crew.svg',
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
    title: 'Standar Hospitality Chauffeur HIFARA',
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
    category: 'Durasi Sewa',
    q: 'Berapa durasi sewa standar di HIFARA Medan?',
    a: 'Durasi sewa standar adalah 12 jam per hari. Untuk kebutuhan di luar durasi tersebut atau perjalanan multi-hari, silakan konsultasikan langsung dengan admin kami melalui WhatsApp.',
  },
  {
    category: 'Reservasi',
    q: 'Bagaimana cara mengajukan booking Alphard atau Hiace Premio?',
    a: 'Pilih unit di katalog lalu klik Booking Unit, lengkapi data diri, jadwal, lokasi penjemputan dan tujuan, serta layanan tambahan bila perlu. Klik Cek Ketersediaan via WhatsApp dan tim HIFARA akan segera mengonfirmasi unit serta penawaran harga terbaik.',
  },
  {
    category: 'Area Layanan',
    q: 'Area mana saja yang dilayani HIFARA dari Medan?',
    a: 'Berbasis di Kota Medan, kami melayani dalam kota Medan, Bandara Internasional Kualanamu (KNO), Binjai, Deli Serdang, hingga perjalanan luar kota seperti Berastagi, Danau Toba, Parapat, Samosir, Tebing Tinggi, Pematangsiantar, dan seluruh Sumatera Utara.',
  },
  {
    category: 'Informasi Harga',
    q: 'Bagaimana cara mendapatkan informasi harga sewa dan penawaran?',
    a: 'Klik tombol Chat untuk Info Harga pada kartu unit atau kirim detail perjalanan melalui formulir Rencanakan Perjalanan Anda. Tim kami akan memberikan penawaran terbaik sesuai rute, tanggal, dan kebutuhan perjalanan Anda.',
  },
  {
    category: 'Layanan',
    q: 'Apakah sewa sudah termasuk pengemudi profesional?',
    a: 'Ya. Seluruh armada HIFARA menggunakan sistem chauffeur-driven dengan pengemudi profesional berseragam dan berpengalaman rute dalam maupun luar kota Sumatera Utara.',
  },
  {
    category: 'Dokumentasi',
    q: 'Bisakah saya menambahkan fotografer, videografer, atau drone?',
    a: 'Tentu. Pada halaman booking unit Anda cukup mencentang layanan tambahan yang tersedia seperti Fotografi, Videografi Sinematik, atau Aerial Drone 4K sesuai kebutuhan.',
  },
  {
    category: 'Korporat',
    q: 'Apakah tersedia layanan kontrak perusahaan dan invoice resmi?',
    a: 'Ya, PT. Hilya Fatiyah Rachmat melayani penjemputan delegasi, kunjungan dinas, event konferensi, dan kontrak korporat lengkap dengan dokumen tagihan resmi perusahaan.',
  },
];

export const testimonials: TestimonialItem[] = [
  {
    quote:
      'Penjemputan direksi kami dari Bandara Kualanamu ke JW Marriott Medan berjalan sangat mulus. Alphard Executive-nya sangat senyap, harum, dan chauffeur sudah tiba 30 menit lebih awal.',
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
      'Untuk acara pernikahan adik kami di Hotel Adimulia Medan, Alphard Pearl White datang dalam kondisi super bersih mengilap dan sopirnya sangat santun mengikuti rundown WO.',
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
  { name: 'Kualanamu Executive Transfer', sector: 'Aviation Hospitality', monogram: 'KE' },
  { name: 'Medan Grand Hotel Network', sector: '5-Star Hospitality', monogram: 'MG' },
  { name: 'Sumatera Energy Corp', sector: 'Corporate Mobility', monogram: 'SE' },
  { name: 'Toba Heritage Resort', sector: 'Luxury Tourism', monogram: 'TH' },
  { name: 'Deli Executive Golf Club', sector: 'VIP Leisure', monogram: 'DE' },
  { name: 'Nusantara Medical Summit', sector: 'Conference & Event', monogram: 'NM' },
  { name: 'Sumbagut Industrial Group', sector: 'Enterprise Charter', monogram: 'SI' },
  { name: 'Aurora Wedding Organizer Medan', sector: 'Wedding Partner', monogram: 'AW' },
];

export function enrichFleetRow(row: Record<string, any>) {
  const hay = `${row.slug || ''} ${row.name || ''}`.toLowerCase();
  let match: VehicleSpec;
  if (
    hay.includes('alphard') &&
    (hay.includes('pearl') || hay.includes('white') || hay.includes('putih') || hay.includes('wedding') || hay.includes('2.5'))
  ) {
    match = showcaseVehicles[2];
  } else if (hay.includes('alphard')) {
    match = showcaseVehicles[0];
  } else if (hay.includes('vip') || hay.includes('luxury') || (hay.includes('hiace') && Number(row.capacity) <= 10)) {
    match = showcaseVehicles[1];
  } else if (hay.includes('hiace') || hay.includes('premio')) {
    match = showcaseVehicles[3];
  } else {
    match = showcaseVehicles[1];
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
