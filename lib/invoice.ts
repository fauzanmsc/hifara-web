import { normalizeIndonesianWa } from './whatsapp';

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
  customerPhone: string;
  billToAddress: string;
  billToCity: string;
  items: InvoiceLineItem[];
  dpPercent: number;
  discountPercent: number;
  taxPercent: number;
  paidAmount: number;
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

export function calcInvoiceTotals(inv: Pick<InvoiceRecord, 'items' | 'discountPercent' | 'taxPercent' | 'dpPercent' | 'paidAmount'>) {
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
  const paidAmount = Math.max(0, Math.round(Number(inv.paidAmount) || 0));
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
    paidAmount,
    totalPayment,
    paymentStatus,
  };
}

export function buildDefaultPaymentTerms(dpPercent: number): string {
  const pct = Math.max(0, Math.min(100, Math.round(Number(dpPercent) || INVOICE_COMPANY.defaultDpPercent)));
  return `Down Payment (DP) sebesar ${pct}% diperlukan untuk mengunci jadwal armada. Pelunasan paling lambat H-1 sebelum jadwal keberangkatan.`;
}

export function buildInvoiceShareWaUrl(inv: InvoiceRecord, publicInvoiceUrl?: string): string {
  const phone = normalizeIndonesianWa(inv.customerPhone);
  const t = calcInvoiceTotals(inv);
  const itemLines = inv.items
    .map(
      (it, idx) =>
        `${idx + 1}. ${it.description} (${it.qty} ${it.unit}) — ${formatInvoiceRp(
          Math.round((Number(it.qty) || 0) * (Number(it.price) || 0))
        )}`
    )
    .join('\n');

  const lines = [
    `Halo Bapak/Ibu *${inv.customerName || 'Pelanggan HIFARA'}*,`,
    '',
    `Berikut kami kirimkan rincian *INVOICE* resmi dari *${INVOICE_COMPANY.name} (${INVOICE_COMPANY.shortName})*:`,
    '',
    `• No. Invoice : *${inv.invoiceNumber}*`,
    `• Tanggal : ${formatInvoiceDateIndo(inv.invoiceDate)}`,
    `• Jatuh Tempo : ${formatInvoiceDateIndo(inv.dueDate)}`,
    '',
    '*Rincian Layanan:*',
    itemLines || '1. Layanan Armada HIFARA',
    '',
    `• Sub Total : ${formatInvoiceRp(t.subTotal)}`,
    ...(t.discountPct > 0 ? [`• Discount (${t.discountPct}%) : -${formatInvoiceRp(t.discountAmount)}`] : []),
    ...(t.taxPct > 0 ? [`• Tax (${t.taxPct}%) : ${formatInvoiceRp(t.taxAmount)}`] : []),
    `• Down Payment (${t.dpPct}%) : ${formatInvoiceRp(t.dpAmount)}`,
    ...(t.paidAmount > 0 ? [`• Paid / Terbayar : ${formatInvoiceRp(t.paidAmount)}`] : []),
    `• *Total Payment : ${formatInvoiceRp(t.totalPayment)}*`,
    '',
    '*Rekening Pembayaran:*',
    `Bank : ${inv.bankName || INVOICE_COMPANY.bankName}`,
    `No. Rekening : ${inv.bankAccount || INVOICE_COMPANY.bankAccount}`,
    `a.n. ${inv.bankHolder || INVOICE_COMPANY.bankHolder}`,
    ...(publicInvoiceUrl ? ['', '*Lihat & Download PDF Invoice (A5):*', publicInvoiceUrl] : []),
    '',
    'Mohon kirimkan bukti transfer setelah pembayaran agar jadwal armada segera kami kunci. Terima kasih atas kepercayaan Anda bersama HIFARA.',
  ];

  const base = phone ? `https://wa.me/${phone}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(lines.join('\n'))}`;
}
