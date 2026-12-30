import type { InvoiceRecord } from './invoice';

function computeInvoiceSummary(inv: InvoiceRecord): { grandTotal: number; paidAmount: number } {
  const sub = (inv.items || []).reduce(
    (sum, it) => sum + Math.round((Number(it.qty) || 0) * (Number(it.price) || 0)),
    0
  );
  const disc = Math.round((sub * Math.max(0, Number(inv.discountPercent) || 0)) / 100);
  const afterDisc = Math.max(0, sub - disc);
  const tax = Math.round((afterDisc * Math.max(0, Number(inv.taxPercent) || 0)) / 100);
  const grandTotal = afterDisc + tax;
  const paidAmount = Math.max(0, Math.round(Number(inv.paidAmount) || 0));
  return { grandTotal, paidAmount };
}

export type R2RPartnerStatus = 'pending' | 'approved' | 'rejected' | 'suspended';
export type R2RBusinessType = 'Perorangan' | 'CV' | 'PT' | 'Usaha Rental';
export type R2RPaymentValidationStatus = 'menunggu_validasi' | 'paid' | 'ditolak';
export type R2RPaymentStage = 'dp' | 'pelunasan' | 'cicilan';
export type R2RBillStatus = 'pending' | 'menunggu_validasi' | 'paid' | 'overdue';

export type R2RPartnerRecord = {
  id: string;
  userId: string;
  picName: string;
  picPosition: string;
  picKtpNumber?: string;
  picAddress?: string;
  picPhone: string;
  picEmail: string;
  picPhotoUrl?: string;
  ktpUrl: string;
  logoUrl?: string;
  companyName: string;
  businessType: R2RBusinessType;
  officeAddress: string;
  city: string;
  npwpNumber?: string;
  npwpUrl?: string;
  deedNumber?: string;
  deedUrl?: string;
  notes: string;
  status: R2RPartnerStatus;
  paymentTermDays: number;
  approvalNote: string;
  approvedBy?: string;
  approvedAt?: string;
  createdAt: string;
  updatedAt?: string;
};

export type R2RPaymentRecord = {
  id: string;
  partnerId: string;
  userId: string;
  bookingId: string;
  bookingCode: string;
  paymentType?: R2RPaymentStage;
  amount: number;
  proofUrl: string;
  paymentDate: string;
  note: string;
  status: R2RPaymentValidationStatus;
  validatedBy?: string;
  validatedAt?: string;
  validationNote: string;
  createdAt: string;
};

export type R2RBillingItem = {
  bookingId: string;
  bookingCode: string;
  batchCode?: string;
  partnerId: string;
  partnerName: string;
  partnerCompany: string;
  partnerPhone: string;
  fleetName: string;
  packageName: string;
  startAt: string;
  endAt: string;
  scheduleTimeLabel?: string;
  addonsSummary?: string;
  days: number;
  pickup: string;
  destination: string;
  bookingStatus: string;
  totalDue: number;
  paidValidated: number;
  pendingValidationAmount: number;
  remainingAmount: number;
  dueDate: string;
  billStatus: R2RBillStatus;
  payments: R2RPaymentRecord[];
};

export type R2RPartnerSummary = {
  activeUnitsCount: number;
  totalTripsCount: number;
  outstandingAmount: number;
  paidAmount: number;
  overdueCount: number;
  overdueAmount: number;
  pendingValidationCount: number;
};

export function normalizeR2RPartnerStatus(raw?: string | null): R2RPartnerStatus {
  const s = String(raw || '').trim().toLowerCase();
  if (s === 'approved' || s === 'rejected' || s === 'suspended') return s;
  return 'pending';
}

export function normalizeR2RBusinessType(raw?: string | null): R2RBusinessType {
  const s = String(raw || '').trim();
  if (s === 'Perorangan' || s === 'CV' || s === 'PT' || s === 'Usaha Rental') return s;
  return 'CV';
}

export function normalizeR2RPaymentStatus(raw?: string | null): R2RPaymentValidationStatus {
  const s = String(raw || '').trim().toLowerCase();
  if (s === 'paid' || s === 'ditolak') return s;
  return 'menunggu_validasi';
}

export function normalizeR2RPaymentStage(raw?: string | null, noteFallback?: string): R2RPaymentStage {
  const s = String(raw || '').trim().toLowerCase();
  if (s === 'dp' || s === 'pelunasan' || s === 'cicilan') return s;
  const note = String(noteFallback || '');
  if (/\[TAHAP:DP\]|\bdown\s*payment\b|\bdp\b/i.test(note)) return 'dp';
  if (/\[TAHAP:CICILAN\]|\bcicilan\b/i.test(note)) return 'cicilan';
  return 'pelunasan';
}

export function r2rPaymentStageLabel(stage?: R2RPaymentStage | string): string {
  const s = normalizeR2RPaymentStage(stage);
  if (s === 'dp') return 'DP (Uang Muka)';
  if (s === 'cicilan') return 'Cicilan / Parsial';
  return 'Pelunasan';
}

export function r2rPartnerStatusLabel(status: R2RPartnerStatus): string {
  switch (status) {
    case 'approved':
      return 'Mitra Aktif';
    case 'rejected':
      return 'Ditolak';
    case 'suspended':
      return 'Ditangguhkan';
    default:
      return 'Menunggu Persetujuan';
  }
}

export function r2rBillStatusLabel(status: R2RBillStatus): string {
  switch (status) {
    case 'paid':
      return 'Paid (Lunas)';
    case 'overdue':
      return 'Overdue (Jatuh Tempo)';
    case 'menunggu_validasi':
      return 'Menunggu Validasi';
    default:
      return 'Pending';
  }
}

/**
 * Menghitung tanggal jatuh tempo (YYYY-MM-DD) berdasarkan tanggal selesai / mulai + termin (hari).
 */
export function computeR2RDueDate(anchorIso: string, termDays = 7): string {
  const safeDays = Math.max(0, Math.min(90, Math.round(Number(termDays) || 0)));
  const ymdMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(anchorIso || '').trim());
  let base: Date;
  if (ymdMatch) {
    base = new Date(Date.UTC(Number(ymdMatch[1]), Number(ymdMatch[2]) - 1, Number(ymdMatch[3])));
  } else {
    const parsed = new Date(anchorIso);
    base = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  }
  base.setUTCDate(base.getUTCDate() + safeDays);
  const y = base.getUTCFullYear();
  const m = String(base.getUTCMonth() + 1).padStart(2, '0');
  const d = String(base.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Menentukan status tagihan / beban biaya mitra R2R:
 * - paid: total pembayaran tervalidasi >= total tagihan (dan total tagihan > 0)
 * - menunggu_validasi: ada bukti bayar menunggu cek admin dan belum lunas
 * - overdue: belum lunas dan melewati due_date (todayYmd > dueDate)
 * - pending: belum lunas dan belum melewati due_date
 */
export function evaluateR2RBillStatus(params: {
  totalDue: number;
  paidValidated: number;
  hasPendingValidation: boolean;
  dueDate: string;
  todayYmd: string;
}): R2RBillStatus {
  const totalDue = Math.max(0, Math.round(Number(params.totalDue) || 0));
  const paidValidated = Math.max(0, Math.round(Number(params.paidValidated) || 0));

  if (totalDue > 0 && paidValidated >= totalDue) return 'paid';
  if (params.hasPendingValidation) return 'menunggu_validasi';
  if (totalDue > 0 && params.dueDate && params.todayYmd && params.todayYmd > params.dueDate) {
    return 'overdue';
  }
  return 'pending';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRow = Record<string, any>;

export function isBookingR2R(booking: AnyRow, partnerIdsByUser?: Set<string>): boolean {
  if (!booking) return false;
  if (booking.partner_id) return true;
  if (booking.snapshot?.r2r_partner || booking.snapshot?.partner_id) return true;
  const notes = String(booking.notes || '');
  if (/\br2r\b|rental\s*to\s*rental/i.test(notes)) return true;
  if (partnerIdsByUser && booking.customer_id && partnerIdsByUser.has(String(booking.customer_id))) {
    return true;
  }
  return false;
}

export function buildR2RBillingLedger({
  bookings = [],
  partners = [],
  payments = [],
  invoices = {},
  todayYmd,
}: {
  bookings?: AnyRow[];
  partners?: R2RPartnerRecord[];
  payments?: R2RPaymentRecord[];
  invoices?: Record<string, InvoiceRecord>;
  todayYmd: string;
}): { items: R2RBillingItem[]; summary: R2RPartnerSummary } {
  const partnerById = new Map<string, R2RPartnerRecord>();
  const partnerByUser = new Map<string, R2RPartnerRecord>();
  for (const p of partners) {
    partnerById.set(p.id, p);
    partnerByUser.set(p.userId, p);
  }

  const paymentsByCode = new Map<string, R2RPaymentRecord[]>();
  const paymentsByBookingId = new Map<string, R2RPaymentRecord[]>();
  for (const pay of payments) {
    const codeKey = String(pay.bookingCode || '').trim();
    if (codeKey) {
      const arr = paymentsByCode.get(codeKey) || [];
      arr.push(pay);
      paymentsByCode.set(codeKey, arr);
    }
    const idKey = String(pay.bookingId || '').trim();
    if (idKey) {
      const arr = paymentsByBookingId.get(idKey) || [];
      arr.push(pay);
      paymentsByBookingId.set(idKey, arr);
    }
  }

  const partnerUserSet = new Set(partners.map((p) => p.userId));
  const items: R2RBillingItem[] = [];

  for (const b of bookings) {
    const explicitPartnerId = String(b.partner_id || b.snapshot?.partner_id || '').trim();
    const matchedPartner =
      (explicitPartnerId ? partnerById.get(explicitPartnerId) : undefined) ||
      (b.customer_id ? partnerByUser.get(String(b.customer_id)) : undefined);

    if (!matchedPartner && !isBookingR2R(b, partnerUserSet)) continue;
    if (String(b.status || '') === 'dibatalkan' || String(b.status || '') === 'kedaluwarsa') {
      continue;
    }

    const code = String(b.code || '');
    const bookingId = String(b.id || '');
    const inv = invoices[code];
    const invTotals = inv ? computeInvoiceSummary(inv) : null;
    const totalDue = invTotals ? invTotals.grandTotal : Math.max(0, Number(b.total || 0));

    // Merge R2R payments tied to this booking
    const payMap = new Map<string, R2RPaymentRecord>();
    for (const p of paymentsByCode.get(code) || []) payMap.set(p.id, p);
    for (const p of paymentsByBookingId.get(bookingId) || []) payMap.set(p.id, p);
    const linkedPays = Array.from(payMap.values()).sort((a, z) =>
      String(z.createdAt || '').localeCompare(String(a.createdAt || ''))
    );

    const r2rValidatedPaid = linkedPays
      .filter((p) => p.status === 'paid')
      .reduce((sum, p) => sum + Math.max(0, Number(p.amount || 0)), 0);
    const invPaid = invTotals ? invTotals.paidAmount : 0;
    const paidValidated = Math.max(r2rValidatedPaid, invPaid);

    const pendingValidationAmount = linkedPays
      .filter((p) => p.status === 'menunggu_validasi')
      .reduce((sum, p) => sum + Math.max(0, Number(p.amount || 0)), 0);

    const termDays = matchedPartner?.paymentTermDays ?? 7;
    const dueDate =
      String(b.due_date || b.snapshot?.due_date || '').slice(0, 10) ||
      computeR2RDueDate(String(b.end_at || b.start_at || b.created_at || todayYmd), termDays);

    const billStatus = evaluateR2RBillStatus({
      totalDue,
      paidValidated,
      hasPendingValidation: pendingValidationAmount > 0,
      dueDate,
      todayYmd,
    });

    const startMs = new Date(b.start_at || '').getTime();
    const endMs = new Date(b.end_at || '').getTime();
    const computedDays =
      Number(b.snapshot?.days || 0) ||
      (Number.isFinite(startMs) && Number.isFinite(endMs) && endMs > startMs
        ? Math.max(1, Math.ceil((endMs - startMs) / 86400000))
        : 1);

    items.push({
      bookingId,
      bookingCode: code,
      batchCode: String(b.snapshot?.r2r_batch || ''),
      partnerId: matchedPartner?.id || explicitPartnerId || 'r2r-manual',
      partnerName: matchedPartner?.picName || String(b.guest_name || b.snapshot?.guest_name || 'Mitra R2R'),
      partnerCompany:
        matchedPartner?.companyName ||
        String(b.snapshot?.partner_company || inv?.businessName || 'Mitra Rental'),
      partnerPhone: matchedPartner?.picPhone || String(b.guest_phone || b.snapshot?.guest_phone || ''),
      fleetName: String(b.snapshot?.fleet || inv?.items?.[0]?.description || 'Armada HIFARA'),
      packageName: String(b.snapshot?.package || 'Paket R2R'),
      startAt: String(b.start_at || ''),
      endAt: String(b.end_at || ''),
      scheduleTimeLabel: String(b.snapshot?.time_label || ''),
      addonsSummary: String(b.snapshot?.addons_label || ''),
      days: computedDays,
      pickup: String(b.pickup || ''),
      destination: String(b.destination || ''),
      bookingStatus: String(b.status || 'menunggu_dp'),
      totalDue,
      paidValidated,
      pendingValidationAmount,
      remainingAmount: Math.max(0, totalDue - paidValidated),
      dueDate,
      billStatus,
      payments: linkedPays,
    });
  }

  items.sort((a, z) => {
    const rank = (st: R2RBillStatus) =>
      st === 'overdue' ? 0 : st === 'menunggu_validasi' ? 1 : st === 'pending' ? 2 : 3;
    const diff = rank(a.billStatus) - rank(z.billStatus);
    if (diff !== 0) return diff;
    return String(z.startAt || '').localeCompare(String(a.startAt || ''));
  });

  const activeStatuses = new Set([
    'menunggu_dp',
    'menunggu_verifikasi',
    'terkonfirmasi',
    'berlangsung',
    'menunggu_penawaran',
    'penawaran_tersedia',
  ]);

  const summary: R2RPartnerSummary = {
    activeUnitsCount: items.filter((i) => activeStatuses.has(i.bookingStatus)).length,
    totalTripsCount: items.length,
    outstandingAmount: items
      .filter((i) => i.billStatus !== 'paid')
      .reduce((sum, i) => sum + i.remainingAmount, 0),
    paidAmount: items.reduce((sum, i) => sum + i.paidValidated, 0),
    overdueCount: items.filter((i) => i.billStatus === 'overdue').length,
    overdueAmount: items
      .filter((i) => i.billStatus === 'overdue')
      .reduce((sum, i) => sum + i.remainingAmount, 0),
    pendingValidationCount: items.filter((i) => i.billStatus === 'menunggu_validasi').length,
  };

  return { items, summary };
}
