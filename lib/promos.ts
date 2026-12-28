export type PromoCampaign = {
  id: string;
  slug: string;
  title: string;
  badge: string;
  discountLabel: string;
  subtitle: string;
  description: string;
  promoCode: string;
  validUntil: string; // YYYY-MM-DD
  imageUrl: string;
  ctaLabel: string;
  waMessage: string;
  terms: string[];
  active: boolean;
  showInHero: boolean;
  sortOrder: number;
};

export const DEFAULT_PROMOS: PromoCampaign[] = [
  {
    id: 'promo-seed-vip-exclusive',
    slug: 'promo-vip-exclusive',
    title: 'Promo Spesial Perjalanan VIP & Corporate',
    badge: 'PROMO TERSEDIA',
    discountLabel: 'Hemat hingga 15%',
    subtitle:
      'Nikmati tarif spesial untuk pemesanan multi-hari Alphard / Vellfire, Mercedes-Benz, dan Hiace Premio lengkap dengan driver profesional.',
    description:
      'Rencanakan perjalanan bisnis, kunjungan tamu VIP, maupun liburan keluarga dengan standar kenyamanan kelas utama. Pesan minimal 2 hari pemakaian dan dapatkan potongan harga spesial serta prioritas pilihan unit terbaru.',
    promoCode: 'HIFARAVIP15',
    validUntil: '2027-03-31',
    imageUrl: '/images/promo/promo-vip-campaign.jpg',
    ctaLabel: 'Klaim Promo via WA',
    waMessage:
      'Halo Admin HIFARA, saya ingin klaim *Promo Spesial Perjalanan VIP & Corporate (Kode: HIFARAVIP15)*. Mohon info detail ketersediaan unit dan tarif promonya.',
    terms: [
      'Berlaku untuk pemesanan minimal 2 hari pemakaian unit kendaraan.',
      'Tersedia untuk seluruh armada Alphard / Vellfire, Mercedes-Benz, Innova, dan Hiace Premio.',
      'Reservasi dilakukan maksimal H-3 sebelum tanggal pemakaian.',
      'Tidak dapat digabungkan dengan promo potongan harga lainnya.',
    ],
    active: true,
    showInHero: true,
    sortOrder: 1,
  },
  {
    id: 'promo-seed-wedding-luxury',
    slug: 'promo-wedding-luxury',
    title: 'Paket Luxury Wedding Car + Bonus Dekorasi Elegan',
    badge: 'EDISI WEDDING',
    discountLabel: 'Free Basic Floral Decor',
    subtitle:
      'Tampil berkesan di hari istimewa dengan Mercedes-Benz atau Alphard / Vellfire berhiasan wedding car elegan & chauffeur berseragam formal.',
    description:
      'Khusus untuk momen pernikahan Anda, HIFARA menghadirkan penawaran spesial Luxury Wedding Car lengkap dengan bonus dekorasi bunga elegan, driver berjas rapi, serta opsi penambahan dokumentasi Foto, Video, dan Drone dalam satu paket praktis.',
    promoCode: 'WEDDINGHIFARA',
    validUntil: '2027-06-30',
    imageUrl: '/images/promo/promo-wedding-bundle.jpg',
    ctaLabel: 'Tanya Promo Wedding',
    waMessage:
      'Halo Admin HIFARA, saya tertarik dengan *Promo Luxury Wedding Car + Bonus Dekorasi (Kode: WEDDINGHIFARA)*. Mohon informasi jadwal dan penawarannya.',
    terms: [
      'Berlaku untuk pemesanan unit Mercedes-Benz atau Alphard / Vellfire.',
      'Sudah termasuk driver berseragam formal & koordinasi jadwal bersama tim WO.',
      'Bonus dekorasi standar tersedia untuk konfirmasi DP minimal H-7 acara.',
    ],
    active: true,
    showInHero: false,
    sortOrder: 2,
  },
  {
    id: 'promo-seed-wisata-eksklusif',
    slug: 'promo-wisata-eksklusif',
    title: 'Promo Paket Wisata Eksklusif & Rombongan Hiace Premio',
    badge: 'BEST VALUE TOUR',
    discountLabel: 'Special Group Rate',
    subtitle:
      'Liburan keluarga besar, corporate outing, dan private tour makin hemat dengan armada Hiace Premio (9 Seat & 14 Seat) yang lega dan nyaman.',
    description:
      'Bepergian bersama keluarga maupun rombongan kantor kini lebih efisien dan menyenangkan. Dapatkan tarif khusus perjalanan wisata multi-hari dengan unit Hiace Premio bersih terawat, kabin luas, serta driver berpengalaman.',
    promoCode: 'TOURHIFARA',
    validUntil: '2027-06-30',
    imageUrl: '/images/promo/promo-group-tour.jpg',
    ctaLabel: 'Ambil Promo Wisata',
    waMessage:
      'Halo Admin HIFARA, saya ingin menanyakan *Promo Paket Wisata Eksklusif Hiace Premio (Kode: TOURHIFARA)*. Mohon info ketersediaan dan estimasi biayanya.',
    terms: [
      'Berlaku untuk paket wisata minimal 2 hari dengan armada Hiace Premio 9 Seat atau 14 Seat.',
      'Tersedia opsi bundling dokumentasi Foto, Video, dan Drone dengan harga spesial.',
      'Jadwal rute fleksibel menyesuaikan rencana perjalanan rombongan Anda.',
    ],
    active: true,
    showInHero: false,
    sortOrder: 3,
  },
];

export function parsePromoRow(row: Record<string, any>): PromoCampaign {
  let payload: Record<string, any> = {};
  try {
    if (row.body) {
      const parsed = JSON.parse(String(row.body));
      if (parsed && typeof parsed === 'object') payload = parsed;
    }
  } catch {
    payload = { description: String(row.body || '') };
  }
  const slug = String(row.slug || '');
  const fallback = DEFAULT_PROMOS.find((p) => p.slug === slug);
  const termsRaw = Array.isArray(payload.terms)
    ? payload.terms.map((x: unknown) => String(x || '').trim()).filter(Boolean)
    : typeof payload.terms === 'string'
    ? payload.terms
        .split('\n')
        .map((x: string) => x.trim())
        .filter(Boolean)
    : fallback?.terms || [];

  const rawBadge = String(payload.badge || fallback?.badge || 'PROMO TERSEDIA').trim();
  const normalizedBadge =
    rawBadge.toUpperCase() === 'PROMO TERPASANG' ? 'PROMO TERSEDIA' : rawBadge;

  return {
    id: String(row.id || slug),
    slug,
    title: String(row.title || payload.title || fallback?.title || 'Promo HIFARA'),
    badge: normalizedBadge,
    discountLabel: String(payload.discountLabel || fallback?.discountLabel || 'Penawaran Terbatas'),
    subtitle: String(payload.subtitle || fallback?.subtitle || ''),
    description: String(payload.description || fallback?.description || ''),
    promoCode: String(payload.promoCode || fallback?.promoCode || ''),
    validUntil: String(payload.validUntil || fallback?.validUntil || ''),
    imageUrl: String(row.image_url || payload.imageUrl || fallback?.imageUrl || '/images/promo/promo-vip-campaign.jpg'),
    ctaLabel: String(payload.ctaLabel || fallback?.ctaLabel || 'Klaim Promo via WA'),
    waMessage: String(
      payload.waMessage ||
        fallback?.waMessage ||
        `Halo Admin HIFARA, saya ingin menanyakan promo *${row.title || 'HIFARA'}*. Mohon informasinya.`
    ),
    terms: termsRaw,
    active: row.published !== undefined ? Boolean(row.published) : Boolean(payload.active ?? true),
    showInHero: Boolean(payload.showInHero ?? fallback?.showInHero ?? false),
    sortOrder: Number(payload.sortOrder ?? fallback?.sortOrder ?? 99),
  };
}

export function serializePromoBody(promo: Omit<PromoCampaign, 'id' | 'slug' | 'title' | 'imageUrl' | 'active'>) {
  return JSON.stringify({
    badge: promo.badge,
    discountLabel: promo.discountLabel,
    subtitle: promo.subtitle,
    description: promo.description,
    promoCode: promo.promoCode,
    validUntil: promo.validUntil,
    ctaLabel: promo.ctaLabel,
    waMessage: promo.waMessage,
    terms: promo.terms,
    showInHero: promo.showInHero,
    sortOrder: promo.sortOrder,
  });
}

export function extractPromosFromContent(contentRows: Record<string, any>[]): PromoCampaign[] {
  const promoRows = contentRows.filter((x) => {
    const sl = String(x.slug || '');
    return sl.startsWith('promo-');
  });
  if (!promoRows.length) return DEFAULT_PROMOS;
  return promoRows
    .map(parsePromoRow)
    .sort((a, b) => a.sortOrder - b.sortOrder || a.title.localeCompare(b.title));
}

export function formatPromoValidDate(ymd: string): string {
  if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return 'Selama persediaan tersedia';
  const [y, m, d] = ymd.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${d} ${months[(m || 1) - 1] || ''} ${y}`;
}
