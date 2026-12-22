export type Field = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  span?: 1 | 2;
  placeholder?: string;
  group?: string;
};

export const modules: Record<
  string,
  { title: string; subtitle: string; table: string; canDelete?: boolean; fields: Field[] }
> = {
  armada: {
    title: 'Armada Mobil',
    subtitle: 'Kelola daftar Toyota Alphard, Hiace Premio, kapasitas, deskripsi & foto unit.',
    table: 'fleet',
    canDelete: true,
    fields: [
      { name: 'name', label: 'Nama Armada', required: true, placeholder: 'Toyota Alphard HEV Executive Lounge' },
      { name: 'slug', label: 'Slug URL Unik', required: true, placeholder: 'toyota-alphard-hev-executive' },
      { name: 'capacity', label: 'Kapasitas Penumpang', type: 'number', required: true },
      { name: 'active', label: 'Tampilkan di Website (Aktif)', type: 'checkbox' },
      { name: 'description', label: 'Deskripsi & Spesifikasi Ringkas', type: 'textarea', span: 2 },
      { name: 'image_url', label: 'Foto Armada', span: 2 },
    ],
  },
  paket: {
    title: 'Paket Rental',
    subtitle: 'Atur paket perjalanan standar 12 jam per hari atau skema penawaran khusus korporat (tarif hanya terlihat oleh admin).',
    table: 'packages',
    canDelete: true,
    fields: [
      { name: 'name', label: 'Nama Paket', required: true, placeholder: 'Executive Harian Medan' },
      { name: 'slug', label: 'Slug URL Unik', required: true, placeholder: 'executive-full-day-chauffeur' },
      { name: 'price', label: 'Tarif Internal per 12 Jam/Hari (Rp)', type: 'number', required: true },
      { name: 'quote_only', label: 'Harga via Penawaran Admin', type: 'checkbox' },
      { name: 'active', label: 'Aktifkan Paket', type: 'checkbox' },
      { name: 'description', label: 'Deskripsi & Ketentuan Paket', type: 'textarea', span: 2 },
    ],
  },
  'layanan-tambahan': {
    title: 'Layanan Tambahan',
    subtitle: 'Dokumentasi fotografi, videografi sinematik, aerial drone 4K, dan dekorasi VIP (tarif hanya terlihat oleh admin).',
    table: 'addons',
    canDelete: true,
    fields: [
      { name: 'name', label: 'Nama Layanan', required: true, placeholder: 'Fotografi Perjalanan Profesional' },
      { name: 'price', label: 'Tarif Internal (Rp)', type: 'number', required: true },
      { name: 'active', label: 'Aktifkan Layanan', type: 'checkbox' },
      { name: 'description', label: 'Deskripsi & Hasil Layanan', type: 'textarea', span: 2 },
    ],
  },
  'pengemudi-kru': {
    title: 'Pengemudi & Kru',
    subtitle: 'Kelola supir profesional, fotografer, videografer, dan pilot drone.',
    table: 'crew',
    canDelete: true,
    fields: [
      { name: 'name', label: 'Nama Lengkap', required: true, placeholder: 'Budi Santoso' },
      { name: 'kind', label: 'Peran / Tugas', required: true, placeholder: 'Supir VIP / Pilot Drone' },
      { name: 'phone', label: 'No. WhatsApp / Telepon', placeholder: '62812...' },
      { name: 'active', label: 'Status Aktif Siap Tugas', type: 'checkbox' },
    ],
  },
  konten: {
    title: 'Konten Website (CMS)',
    subtitle: 'Gunakan prefix slug: galeri-... untuk Galeri, faq-... untuk FAQ, testimoni-... untuk Testimoni, mitra-... untuk Mitra Bisnis.',
    table: 'content',
    canDelete: true,
    fields: [
      { name: 'title', label: 'Judul Konten / Nama', required: true, placeholder: 'Judul halaman, pertanyaan FAQ, atau nama mitra' },
      { name: 'slug', label: 'Slug Konten', required: true, placeholder: 'galeri-..., faq-..., testimoni-..., mitra-..., tentang-kami' },
      { name: 'published', label: 'Publikasikan ke Website', type: 'checkbox' },
      { name: 'body', label: 'Isi Konten / Jawaban / Testimoni', type: 'textarea', span: 2 },
      { name: 'image_url', label: 'Foto / Logo Konten', span: 2 },
    ],
  },
  pengaturan: {
    title: 'Pengaturan Bisnis',
    subtitle: 'Kelola kontak Medan, lokasi peta, sosial media, tarif DP, dan status reservasi online.',
    table: 'settings',
    canDelete: false,
    fields: [
      { name: 'phone', label: 'WhatsApp Resmi (62...)', placeholder: '6281242099798', group: 'Kontak & Lokasi Medan' },
      { name: 'email', label: 'Email Resmi', placeholder: 'info@hifara.id', group: 'Kontak & Lokasi Medan' },
      { name: 'address', label: 'Alamat Kantor Medan', span: 2, placeholder: 'Medan Resort City Cluster Holland Blok ZZ No 8-9, Medan Johor', group: 'Kontak & Lokasi Medan' },
      { name: 'map_lat', label: 'Latitude Peta (Medan)', type: 'text', placeholder: '3.50924', group: 'Kontak & Lokasi Medan' },
      { name: 'map_lng', label: 'Longitude Peta (Medan)', type: 'text', placeholder: '98.67551', group: 'Kontak & Lokasi Medan' },
      { name: 'dp_percent', label: 'Persentase DP (%)', type: 'number', required: true, group: 'Aturan Reservasi & Jadwal' },
      { name: 'hold_minutes', label: 'Batas Hold DP (Menit)', type: 'number', required: true, group: 'Aturan Reservasi & Jadwal' },
      { name: 'buffer_minutes', label: 'Jeda Persiapan (Menit)', type: 'number', required: true, group: 'Aturan Reservasi & Jadwal' },
      { name: 'booking_enabled', label: 'Aktifkan Reservasi Online', type: 'checkbox', group: 'Aturan Reservasi & Jadwal' },
      { name: 'instagram_url', label: 'Alamat URL Instagram', placeholder: 'https://instagram.com/hifara.id', group: 'Sosial Media Resmi (Footer & Kontak)' },
      { name: 'tiktok_url', label: 'Alamat URL TikTok', placeholder: 'https://tiktok.com/@hifara.id', group: 'Sosial Media Resmi (Footer & Kontak)' },
      { name: 'facebook_url', label: 'Alamat URL Facebook', placeholder: 'https://facebook.com/hifara.id', group: 'Sosial Media Resmi (Footer & Kontak)' },
      { name: 'youtube_url', label: 'Alamat URL YouTube', placeholder: 'https://youtube.com/@hifara', group: 'Sosial Media Resmi (Footer & Kontak)' },
      { name: 'hero_title', label: 'Judul Utama Hero (Opsional)', placeholder: 'Perjalanan Berkelas. Tanpa Kompromi.', group: 'Teks Hero Beranda' },
      { name: 'hero_subtitle', label: 'Subjudul Hero (Opsional)', placeholder: 'Layanan Toyota Alphard & Hiace Premio VIP di Medan...', group: 'Teks Hero Beranda' },
      { name: 'bank_details', label: 'Instruksi Transfer Rekening Perusahaan', type: 'textarea', span: 2, group: 'Pembayaran & Rekening' },
    ],
  },
};
