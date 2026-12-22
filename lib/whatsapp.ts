export const DEFAULT_ADMIN_WA = '6281242099798';
export const DEFAULT_TIMEZONE_LABEL = 'WIB';

export function resolveAdminWa(settingsPhone?: string | null): string {
  const candidates = [
    settingsPhone,
    process.env.NEXT_PUBLIC_ADMIN_WHATSAPP,
    DEFAULT_ADMIN_WA,
  ];
  for (const c of candidates) {
    const digits = String(c || '').replace(/\D/g, '');
    if (!digits) continue;
    if (digits.startsWith('0') && digits.length >= 9) return '62' + digits.slice(1);
    if (digits.startsWith('62') && digits.length >= 10) return digits;
  }
  return DEFAULT_ADMIN_WA;
}

export function normalizeIndonesianWa(raw: string): string {
  const cleaned = raw.trim().replace(/[\s\-().]/g, '');
  if (!cleaned) return '';
  if (cleaned.startsWith('+62')) return '62' + cleaned.slice(3).replace(/\D/g, '');
  if (cleaned.startsWith('62')) return cleaned.replace(/\D/g, '');
  if (cleaned.startsWith('0')) return '62' + cleaned.slice(1).replace(/\D/g, '');
  return cleaned.replace(/\D/g, '');
}

export function isValidIndonesianWa(raw: string): boolean {
  const cleaned = raw.trim().replace(/[\s\-().]/g, '');
  if (!/^(\+62|62|0)8\d{7,12}$/.test(cleaned)) return false;
  return true;
}

export function isValidOptionalEmail(raw: string): boolean {
  const v = raw.trim();
  if (!v) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function formatDateIndo(ymd: string): string {
  const m = String(ymd || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return ymd || '—';
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  return `${d} ${MONTHS_ID[mo] || m[2]} ${y}`;
}

export function getTodayJakartaYmd(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
}

export function buildWaUrl(phone: string, message: string): string {
  const clean = resolveAdminWa(phone);
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

// 01. Katalog unit kendaraan — Chat untuk Info Harga
export function buildPriceInquiryMessage(unitName: string): string {
  return [
    'Halo Admin HIFARA!',
    '',
    'Saya tertarik untuk menyewa kendaraan berikut.',
    '',
    `Unit : ${unitName}`,
    '',
    'Mohon informasi mengenai harga sewa, fasilitas, dan ketentuan penyewaan unit tersebut.',
    '',
    'Terima kasih.',
  ].join('\n');
}

export function buildPriceInquiryUrl(phone: string, unitName: string): string {
  return buildWaUrl(phone, buildPriceInquiryMessage(unitName));
}

// 02. Rencanakan Perjalanan Anda — Konsultasikan Perjalanan via WhatsApp
export function buildTripConsultMessage(params: {
  pickup: string;
  destination: string;
  startDate: string;
  endDate: string;
}): string {
  return [
    'Halo Admin HIFARA!',
    '',
    'Saya ingin berkonsultasi mengenai kebutuhan transportasi untuk perjalanan saya.',
    '',
    '*DETAIL PERJALANAN*',
    '',
    '📍 Lokasi Penjemputan',
    params.pickup.trim(),
    '',
    '🏁 Tujuan Perjalanan',
    params.destination.trim(),
    '',
    '📅 Tanggal Mulai',
    formatDateIndo(params.startDate),
    '',
    '📅 Tanggal Selesai',
    formatDateIndo(params.endDate),
    '',
    'Mohon informasi mengenai rekomendasi unit, ketersediaan kendaraan, dan penawaran harga untuk perjalanan tersebut.',
    '',
    'Terima kasih.',
  ].join('\n');
}

export function buildTripConsultUrl(
  phone: string,
  params: {
    pickup: string;
    destination: string;
    startDate: string;
    endDate: string;
  }
): string {
  return buildWaUrl(phone, buildTripConsultMessage(params));
}

// 06. Integrasi WhatsApp untuk booking unit
export type UnitBookingWaPayload = {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  rentalType?: string;
  businessName?: string;
  unitName: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  timezone?: string;
  pickup: string;
  destination: string;
  additionalServices: string[];
  notes?: string;
};

export function buildUnitBookingMessage(p: UnitBookingWaPayload): string {
  const tz = p.timezone || DEFAULT_TIMEZONE_LABEL;
  const email = (p.customerEmail || '').trim();
  const notes = (p.notes || '').trim();

  const lines: string[] = [
    'Halo Admin HIFARA! 👋',
    '',
    'Saya ingin melakukan pengecekan ketersediaan kendaraan dengan detail berikut.',
    '',
    '*DATA CUSTOMER*',
    `Nama : ${p.customerName.trim()}`,
    `WhatsApp : ${p.customerPhone.trim()}`,
  ];

  if (email) {
    lines.push(`Email : ${email}`);
  }
  if (p.rentalType) {
    lines.push(`Jenis Penyewaan : ${p.rentalType.trim()}`);
  }
  if (p.businessName && p.businessName.trim()) {
    lines.push(`Nama Bisnis / Perusahaan : ${p.businessName.trim()}`);
  }

  lines.push(
    '',
    '*UNIT KENDARAAN*',
    `Unit : ${p.unitName.trim()}`,
    'Durasi Standar : 12 jam/hari',
    '',
    '*JADWAL PENYEWAAN*',
    `Tanggal Mulai : ${formatDateIndo(p.startDate)}`,
    `Jam Mulai : ${p.startTime} ${tz}`,
    '',
    `Tanggal Selesai : ${formatDateIndo(p.endDate)}`,
    `Jam Selesai : ${p.endTime} ${tz}`,
    '',
    '*DETAIL PERJALANAN*',
    `📍 Dari : ${p.pickup.trim()}`,
    `🏁 Ke : ${p.destination.trim()}`,
    '',
    '*LAYANAN TAMBAHAN*'
  );

  if (p.additionalServices.length > 0) {
    p.additionalServices.forEach((srv) => {
      lines.push(`✓ ${srv}`);
    });
  } else {
    lines.push('Tidak ada');
  }

  if (notes) {
    lines.push('', '*CATATAN TAMBAHAN*', notes);
  }

  lines.push(
    '',
    'Mohon informasi mengenai ketersediaan unit dan penawaran harga terbaik untuk kebutuhan perjalanan tersebut.',
    '',
    'Terima kasih.'
  );

  return lines.join('\n');
}

export function buildUnitBookingUrl(phone: string, payload: UnitBookingWaPayload): string {
  return buildWaUrl(phone, buildUnitBookingMessage(payload));
}
