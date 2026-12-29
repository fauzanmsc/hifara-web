import { normalizeIndonesianWa } from './whatsapp';

export const OFFICIAL_FLEET_NAMES = [
  'Hiace Premio',
  'Alphard / Vellfire',
  'Innova Reborn / Zenix',
  'Mercedes-Benz',
] as const;

export const INVOICE_SERVICE_PRESETS = [
  { label: 'Overtime Driver & Unit', unit: 'jam' },
  { label: 'Paket BBM & Tol All-In', unit: 'hari' },
  { label: 'Antar-Jemput Bandara Kualanamu (KNO)', unit: 'trip' },
  { label: 'Fotografi Dokumentasi Perjalanan', unit: 'paket' },
  { label: 'Videografi Sinematik & Reels', unit: 'paket' },
  { label: 'Aerial Drone 4K', unit: 'paket' },
  { label: 'Dekorasi Bunga Wedding Car', unit: 'paket' },
  { label: 'Akomodasi & Makan Driver Luar Kota', unit: 'malam' },
] as const;

export function parseBookedUnits(rawVehicleName: string): Array<{ name: string; count: number }> {
  const clean = String(rawVehicleName || '').trim();
  if (!clean) return [{ name: 'Armada HIFARA', count: 1 }];
  const parts = clean
    .split(/\s*\+\s*/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length <= 1) {
    const m = /^(\d+)\s*[x×]\s*(.+)$/i.exec(parts[0] || clean);
    if (m) return [{ name: m[2].trim(), count: Math.max(1, Number(m[1]) || 1) }];
    return [{ name: clean, count: 1 }];
  }
  return parts.map((part) => {
    const m = /^(\d+)\s*[x×]\s*(.+)$/i.exec(part);
    if (m) return { name: m[2].trim(), count: Math.max(1, Number(m[1]) || 1) };
    return { name: part, count: 1 };
  });
}

export const RENTAL_TYPES = [
  'Kebutuhan Pribadi',
  'Kebutuhan R2R (Rental to Rental)',
  'Kebutuhan Company',
] as const;

export type RentalType = (typeof RENTAL_TYPES)[number];

export function isBusinessRentalType(rentalType?: string): boolean {
  const t = String(rentalType || '').trim();
  return t === 'Kebutuhan R2R (Rental to Rental)' || t === 'Kebutuhan Company';
}

export function extractRentalTypeFromNotes(rawNotes: string): {
  rentalType: string;
  businessName: string;
  cleanNotes: string;
} {
  const txt = String(rawNotes || '');
  const m = /^\[Jenis Sewa:\s*([^\]|]+?)(?:\s*\|\s*Bisnis:\s*([^\]]+))?\]\s*\n?/i.exec(txt.trim());
  if (!m) {
    return { rentalType: 'Kebutuhan Pribadi', businessName: '', cleanNotes: txt.trim() };
  }
  const found = m[1].trim();
  const biz = (m[2] || '').trim();
  const clean = txt.trim().replace(/^\[Jenis Sewa:\s*[^\]]+\]\s*\n?/i, '').trim();
  return { rentalType: found || 'Kebutuhan Pribadi', businessName: biz, cleanNotes: clean };
}

export function attachRentalTypeToNotes(
  rentalType: string,
  rawNotes: string,
  businessName = ''
): string {
  const cleanType = (rentalType || 'Kebutuhan Pribadi').trim();
  const cleanBiz = isBusinessRentalType(cleanType) ? String(businessName || '').trim() : '';
  const { cleanNotes } = extractRentalTypeFromNotes(rawNotes);
  const tag = cleanBiz
    ? `[Jenis Sewa: ${cleanType} | Bisnis: ${cleanBiz}]`
    : `[Jenis Sewa: ${cleanType}]`;
  return cleanNotes ? `${tag}\n${cleanNotes}` : tag;
}

export type InvoiceLineItem = {
  id: string;
  description: string;
  qty: number;
  unit: string;
  price: number;
};

export type InvoiceRecord = {
  sourceType: 'booking' | 'request';
  sourceCode: string;
  sourceId: string;
  invoiceNumber: string;
  invoiceDate: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
  customerName: string;
  businessName?: string;
  customerPhone: string;
  billToAddress: string;
  billToCity: string;
  rentalType?: string;
  rentalStartDate?: string;
  rentalEndDate?: string;
  rentalDestination?: string;
  items: InvoiceLineItem[];
  dpPercent: number;
  discountPercent: number;
  taxPercent: number;
  paidAmount: number;
  dpPaid?: number;
  settlementPaid?: number;
  dpProofUrl?: string;
  settlementProofUrl?: string;
  paymentNote?: string;
  paymentUpdatedAt?: string | null;
  bankName: string;
  bankAccount: string;
  bankHolder: string;
  paymentTerms: string;
  notes: string;
  forwardedToCustomer: boolean;
  forwardedAt: string | null;
  updatedAt?: string;
};

export const INVOICE_COMPANY = {
  name: 'PT. HILYA FATHIYAH RACHMAT GROUP',
  shortName: 'HIFARA',
  address: 'Medan Resort City Cluster Holland Blok ZZ No 8-9, Medan Johor',
  website: 'hifara-web.vercel.app',
  socialHandle: '@hifaraindonesia',
  bankName: 'MANDIRI',
  bankAccount: '1050555097777',
  bankHolder: 'PT. HILYA FATHIYAH RACHMAT GROUP',
  defaultDpPercent: 20,
};

const ROMAN_MONTHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

export function toRomanMonth(month1Based: number): string {
  const idx = Math.max(0, Math.min(11, Math.floor(month1Based) - 1));
  return ROMAN_MONTHS[idx] || 'I';
}

export function getInvoicePrefixForDate(dateYmd: string): { prefix: string; monthKey: string } {
  const match = /^(\d{4})-(\d{2})/.exec(dateYmd);
  const now = new Date();
  const year = match ? Number(match[1]) : now.getFullYear();
  const month = match ? Number(match[2]) : now.getMonth() + 1;
  const roman = toRomanMonth(month);
  const yy = String(year).slice(-2);
  const monthKey = `${year}-${String(month).padStart(2, '0')}`;
  return {
    prefix: `HFR-${roman}-${yy}-`,
    monthKey,
  };
}

export function formatInvoiceNumber(dateYmd: string, sequence: number): string {
  const { prefix } = getInvoicePrefixForDate(dateYmd);
  return `${prefix}${String(Math.max(1, sequence)).padStart(3, '0')}`;
}

export function extractSequenceForPrefix(invoiceNumber: string, prefix: string): number {
  if (!invoiceNumber.startsWith(prefix)) return 0;
  const tail = invoiceNumber.slice(prefix.length);
  const num = parseInt(tail, 10);
  return Number.isFinite(num) && num > 0 ? num : 0;
}

export function formatInvoiceRp(amount: number): string {
  const safe = Math.round(Number(amount) || 0);
  const formatted = new Intl.NumberFormat('id-ID').format(Math.abs(safe));
  return safe < 0 ? `-Rp. ${formatted}` : `Rp. ${formatted}`;
}

export function formatInvoiceDateIndo(ymd: string): string {
  if (!ymd) return '-';
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(ymd);
  if (!m) return ymd;
  const months = [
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
  const d = Number(m[3]);
  const mo = months[Number(m[2]) - 1] || m[2];
  return `${d} ${mo} ${m[1]}`;
}

export function calcInvoiceTotals(
  inv: Pick<
    InvoiceRecord,
    'items' | 'discountPercent' | 'taxPercent' | 'dpPercent' | 'paidAmount' | 'dpPaid' | 'settlementPaid'
  >
) {
  const subTotal = (inv.items || []).reduce((sum, it) => {
    const qty = Math.max(0, Number(it.qty) || 0);
    const price = Math.max(0, Number(it.price) || 0);
    return sum + Math.round(qty * price);
  }, 0);

  const discountPct = Math.max(0, Math.min(100, Number(inv.discountPercent) || 0));
  const discountAmount = Math.round((subTotal * discountPct) / 100);
  const afterDiscount = Math.max(0, subTotal - discountAmount);

  const taxPct = Math.max(0, Math.min(100, Number(inv.taxPercent) || 0));
  const taxAmount = Math.round((afterDiscount * taxPct) / 100);

  const grandTotal = afterDiscount + taxAmount;
  const dpPct = Math.max(0, Math.min(100, Number(inv.dpPercent ?? INVOICE_COMPANY.defaultDpPercent)));
  const dpAmount = Math.round((grandTotal * dpPct) / 100);

  const hasSplit = inv.dpPaid !== undefined || inv.settlementPaid !== undefined;
  const rawPaid = Math.max(0, Math.round(Number(inv.paidAmount) || 0));
  const dpPaid = hasSplit
    ? Math.max(0, Math.round(Number(inv.dpPaid) || 0))
    : grandTotal > 0 && rawPaid >= grandTotal
    ? Math.min(rawPaid, dpAmount)
    : rawPaid;
  const settlementPaid = hasSplit
    ? Math.max(0, Math.round(Number(inv.settlementPaid) || 0))
    : grandTotal > 0 && rawPaid >= grandTotal
    ? Math.max(0, rawPaid - Math.min(rawPaid, dpAmount))
    : 0;
  const paidAmount = hasSplit ? dpPaid + settlementPaid : rawPaid;
  const totalPayment = Math.max(0, grandTotal - paidAmount);

  const paymentStatus: 'LUNAS' | 'DP DITERIMA' | 'MENUNGGU PEMBAYARAN' =
    grandTotal > 0 && totalPayment === 0
      ? 'LUNAS'
      : paidAmount > 0
      ? 'DP DITERIMA'
      : 'MENUNGGU PEMBAYARAN';

  return {
    subTotal,
    discountPct,
    discountAmount,
    taxPct,
    taxAmount,
    grandTotal,
    dpPct,
    dpAmount,
    dpPaid,
    settlementPaid,
    paidAmount,
    totalPayment,
    paymentStatus,
  };
}

export const DEFAULT_PAYMENT_TERMS_LIST = [
  'Transaksi anda tidak dianggap sah jika dilakukan transaksi diluar Rekening a.n. PT HIFARA GROUP.',
  'Down Payment (DP) harus dibayarkan maksimal H-3 dari tanggal pemakaian unit kendaraan.',
  'Down Payment (DP) yang dibayarkan setelah melewati H-3 (Pembayaran dilakukan pada H-2 / H-1) maka pihak Travel dapat membatalkan pesanan jika unit yang dibooking tidak tersedia pada tanggal pemesanan.',
  'Pelunasan Invoice wajib dibayarkan maksimal pada tanggal terakhir pemakaian unit kendaraan.',
];

export const DEFAULT_PAYMENT_TERMS = DEFAULT_PAYMENT_TERMS_LIST.join('\n');

const LEGACY_DEFAULT_TERMS_RE =
  /^Down Payment \(DP\) sebesar \d+% diperlukan untuk mengunci jadwal armada\. Pelunasan paling lambat H-1 sebelum jadwal keberangkatan\.$/i;

const LEGACY_SINGLE_LINE_TERMS_RE =
  /^(?:\d+[.)]\s*)?Transaksi anda tidak dianggap sah jika dilakukan transaksi diluar Rekening a\.n\. PT\.?\s*HIFARA GROUP\.?$/i;

export function buildDefaultPaymentTerms(_dpPercent?: number): string {
  return DEFAULT_PAYMENT_TERMS;
}

export function resolvePaymentTerms(raw?: string | null): string {
  const cleaned = String(raw || '').trim();
  if (
    !cleaned ||
    LEGACY_DEFAULT_TERMS_RE.test(cleaned) ||
    LEGACY_SINGLE_LINE_TERMS_RE.test(cleaned)
  ) {
    return DEFAULT_PAYMENT_TERMS;
  }
  return cleaned;
}

export function parsePaymentTermPoints(raw?: string | null): string[] {
  const resolved = resolvePaymentTerms(raw);
  const points = resolved
    .split(/\r?\n/)
    .map((s) => s.replace(/^(?:\d+[.)]\s*|[-•*]\s*)/, '').trim())
    .filter(Boolean);
  return points.length > 0 ? points : [...DEFAULT_PAYMENT_TERMS_LIST];
}

export function formatInvoiceDateShort(ymd?: string): string {
  if (!ymd) return '-';
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(ymd).trim());
  if (!m) return String(ymd);
  const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const day = m[3];
  const mo = shortMonths[Number(m[2]) - 1] || m[2];
  return `${day}-${mo}-${m[1]}`;
}

export function formatRentalDateRange(startYmd?: string, endYmd?: string): string {
  const s = (startYmd || '').trim();
  const e = (endYmd || '').trim();
  if (!s && !e) return '-';
  if (s && (!e || s === e)) return `Dari : ${formatInvoiceDateShort(s)}`;
  if (!s && e) return `Sampai : ${formatInvoiceDateShort(e)}`;
  return `Dari : ${formatInvoiceDateShort(s)} | Sampai : ${formatInvoiceDateShort(e)}`;
}

function buildSafeWaSendUrl(phone: string, text: string): string {
  const queryParts: string[] = [];
  if (phone) queryParts.push(`phone=${encodeURIComponent(phone)}`);
  queryParts.push(`text=${encodeURIComponent(text)}`);
  return `https://api.whatsapp.com/send?${queryParts.join('&')}`;
}

export function buildCustomerGreetingWaUrl(
  customerName?: string | null,
  customerPhone?: string | null
): string {
  const phone = normalizeIndonesianWa(String(customerPhone || ''));
  const name = String(customerName || '').trim();
  const greeting = name ? `Halo Bapak/Ibu *${name}* 👋` : 'Halo Bapak/Ibu 👋';
  const text = [
    greeting,
    '',
    'Perkenalkan, saya Admin dari *HIFARA Car Rental & Travel* 🚗',
    'Ada yang bisa kami bantu terkait layanan perjalanan Anda? 🙏',
  ].join('\n');
  return buildSafeWaSendUrl(phone, text);
}

export function buildInvoiceShareWaUrl(inv: InvoiceRecord, publicInvoiceUrl?: string): string {
  const phone = normalizeIndonesianWa(inv.customerPhone);
  const t = calcInvoiceTotals(inv);
  const itemLines = inv.items
    .map(
      (it, idx) =>
        `${idx + 1}. ${it.description} (${it.qty} ${it.unit}) - ${formatInvoiceRp(
          Math.round((Number(it.qty) || 0) * (Number(it.price) || 0))
        )}`
    )
    .join('\n');

  const rentalRange = formatRentalDateRange(inv.rentalStartDate, inv.rentalEndDate);

  const lines = [
    `Halo Bapak/Ibu *${inv.customerName || 'Pelanggan HIFARA'}* 👋`,
    '',
    `Berikut kami kirimkan rincian *INVOICE* resmi dari *${INVOICE_COMPANY.name} (${INVOICE_COMPANY.shortName})* 📄`,
    '',
    `📄 No. Invoice : *${inv.invoiceNumber}*`,
    `📅 Tanggal Invoice : ${formatInvoiceDateIndo(inv.invoiceDate)}`,
    `⏳ Jatuh Tempo : ${formatInvoiceDateIndo(inv.dueDate)}`,
    ...(inv.rentalType ? [`✨ Jenis Kebutuhan : ${inv.rentalType}`] : []),
    ...(inv.businessName ? [`🏢 Nama Bisnis / Perusahaan : ${inv.businessName}`] : []),
    ...(rentalRange !== '-' ? [`📆 Tanggal Sewa : ${rentalRange}`] : []),
    ...(inv.rentalDestination ? [`📍 Tujuan Perjalanan : ${inv.rentalDestination}`] : []),
    '',
    '🚗 *Rincian Layanan:*',
    itemLines || '1. Layanan Armada HIFARA',
    '',
    '💰 *Ringkasan Tagihan:*',
    `• Sub Total : ${formatInvoiceRp(t.subTotal)}`,
    ...(t.discountPct > 0 ? [`• Discount (${t.discountPct}%) : -${formatInvoiceRp(t.discountAmount)}`] : []),
    ...(t.taxPct > 0 ? [`• Tax (${t.taxPct}%) : ${formatInvoiceRp(t.taxAmount)}`] : []),
    `• Down Payment (${t.dpPct}%) : ${formatInvoiceRp(t.dpAmount)}`,
    ...(t.paidAmount > 0 ? [`• Sudah Dibayar : ${formatInvoiceRp(t.paidAmount)}`] : []),
    `• *Sisa / Total Pembayaran : ${formatInvoiceRp(t.totalPayment)}*`,
    '',
    '🏦 *Rekening Pembayaran Resmi:*',
    `Bank : ${inv.bankName || INVOICE_COMPANY.bankName}`,
    `No. Rekening : ${inv.bankAccount || INVOICE_COMPANY.bankAccount}`,
    `a.n. ${inv.bankHolder || INVOICE_COMPANY.bankHolder}`,
    ...(publicInvoiceUrl ? ['', '🔗 *Lihat Invoice:*', publicInvoiceUrl] : []),
    '',
    'Mohon kirimkan bukti transfer setelah pembayaran agar jadwal armada segera kami kunci. Terima kasih atas kepercayaan Anda bersama *HIFARA* 🙏',
  ];

  return buildSafeWaSendUrl(phone, lines.join('\n'));
}
