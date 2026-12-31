import { createHmac } from 'crypto';
import { db } from './db';
import {
  INVOICE_COMPANY,
  type InvoiceLineItem,
  type InvoiceRecord,
  buildDefaultPaymentTerms,
  resolvePaymentTerms,
  extractRentalTypeFromNotes,
  extractSequenceForPrefix,
  formatInvoiceNumber,
  getInvoicePrefixForDate,
  parseBookedUnits,
} from './invoice';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

function getTokenSecret(): string {
  return (
    process.env.INVOICE_SHARE_SECRET ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    'hifara-invoice-secret-v1'
  );
}

export function createInvoiceShareToken(code: string): string {
  return createHmac('sha256', getTokenSecret())
    .update(`inv:${code.toUpperCase()}`)
    .digest('hex')
    .slice(0, 20);
}

export function verifyInvoiceShareToken(code: string, token: string): boolean {
  if (!code || !token) return false;
  const expected = createInvoiceShareToken(code);
  return expected === token.trim();
}

export function getPublicSiteOrigin(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://hifara-web.vercel.app').replace(/\/+$/, '');
}

export function buildPublicInvoiceUrl(code: string): string {
  const token = createInvoiceShareToken(code);
  return `${getPublicSiteOrigin()}/invoice/${encodeURIComponent(code)}?t=${token}`;
}

function todayYmdJakarta(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
}

function addDaysYmd(ymd: string, days: number): string {
  const dt = new Date(`${ymd}T00:00:00+07:00`);
  if (Number.isNaN(dt.getTime())) return ymd;
  dt.setDate(dt.getDate() + days);
  return dt.toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
}

function calcDaysBetween(startIso: string, endIso: string): number {
  const s = new Date(startIso).getTime();
  const e = new Date(endIso).getTime();
  if (!Number.isFinite(s) || !Number.isFinite(e) || e <= s) return 1;
  return Math.max(1, Math.ceil((e - s) / 86400000));
}

function contentSlugFor(code: string): string {
  return `inv-${code.toLowerCase().replace(/[^a-z0-9-_]/g, '')}`;
}

export async function listAllSavedInvoices(): Promise<Record<string, InvoiceRecord>> {
  const map: Record<string, InvoiceRecord> = {};
  try {
    const s = await db();
    const [{ data: invRows, error: invErr }, { data: contentRows }] = await Promise.all([
      s.from('invoices').select('*'),
      s.from('content').select('slug, body').like('slug', 'inv-%'),
    ]);

    if (!invErr && Array.isArray(invRows)) {
      for (const r of invRows as Row[]) {
        const payload = (r.payload || {}) as Partial<InvoiceRecord>;
        const code = String(r.source_code || payload.sourceCode || '');
        if (!code) continue;
        map[code] = {
          sourceType: (r.source_type === 'request' ? 'request' : 'booking'),
          sourceCode: code,
          sourceId: String(r.source_id || payload.sourceId || ''),
          invoiceNumber: String(r.invoice_number || payload.invoiceNumber || ''),
          invoiceDate: String(payload.invoiceDate || todayYmdJakarta()),
          dueDate: String(payload.dueDate || addDaysYmd(todayYmdJakarta(), 3)),
          customerName: String(payload.customerName || ''),
          businessName: String(payload.businessName || ''),
          customerPhone: String(payload.customerPhone || ''),
          billToAddress: String(payload.billToAddress || ''),
          billToCity: String(payload.billToCity || 'Medan, Sumatera Utara'),
          rentalType: String(payload.rentalType || ''),
          rentalStartDate: String(payload.rentalStartDate || ''),
          rentalEndDate: String(payload.rentalEndDate || ''),
          rentalDestination: String(payload.rentalDestination || ''),
          items: Array.isArray(payload.items) ? payload.items : [],
          dpPercent: Number(r.dp_percent ?? payload.dpPercent ?? INVOICE_COMPANY.defaultDpPercent),
          discountPercent: Number(payload.discountPercent ?? 0),
          taxPercent: Number(payload.taxPercent ?? 0),
          paidAmount: Number(payload.paidAmount ?? 0),
          dpPaid: payload.dpPaid !== undefined ? Number(payload.dpPaid) : undefined,
          settlementPaid: payload.settlementPaid !== undefined ? Number(payload.settlementPaid) : undefined,
          dpProofUrl: payload.dpProofUrl ? String(payload.dpProofUrl) : '',
          settlementProofUrl: payload.settlementProofUrl ? String(payload.settlementProofUrl) : '',
          paymentNote: payload.paymentNote ? String(payload.paymentNote) : '',
          paymentUpdatedAt: payload.paymentUpdatedAt ? String(payload.paymentUpdatedAt) : null,
          bankName: String(payload.bankName || INVOICE_COMPANY.bankName),
          bankAccount: String(payload.bankAccount || INVOICE_COMPANY.bankAccount),
          bankHolder: String(payload.bankHolder || INVOICE_COMPANY.bankHolder),
          paymentTerms: resolvePaymentTerms(String(payload.paymentTerms || '')),
          notes: String(payload.notes || ''),
          forwardedToCustomer: Boolean(r.forwarded ?? payload.forwardedToCustomer),
          forwardedAt: r.forwarded_at ? String(r.forwarded_at) : payload.forwardedAt || null,
          updatedAt: r.updated_at ? String(r.updated_at) : payload.updatedAt,
        };
      }
    }

    if (Array.isArray(contentRows)) {
      for (const r of contentRows as Row[]) {
        try {
          const parsed = JSON.parse(String(r.body || '{}')) as InvoiceRecord;
          if (parsed && parsed.sourceCode && !map[parsed.sourceCode]) {
            map[parsed.sourceCode] = {
              ...parsed,
              paymentTerms: resolvePaymentTerms(parsed.paymentTerms),
            };
          }
        } catch {
          // ignore malformed fallback json
        }
      }
    }
  } catch {
    // ignore
  }
  return map;
}

export async function generateNextInvoiceNumber(dateYmd: string): Promise<{
  invoiceNumber: string;
  monthKey: string;
  seqNum: number;
}> {
  const { prefix, monthKey } = getInvoicePrefixForDate(dateYmd);
  const existing = await listAllSavedInvoices();
  let maxSeq = 0;
  for (const inv of Object.values(existing)) {
    const seq = extractSequenceForPrefix(inv.invoiceNumber || '', prefix);
    if (seq > maxSeq) maxSeq = seq;
  }
  const seqNum = maxSeq + 1;
  return {
    invoiceNumber: formatInvoiceNumber(dateYmd, seqNum),
    monthKey,
    seqNum,
  };
}

export async function saveInvoiceRecord(inv: InvoiceRecord): Promise<{ ok: boolean; error?: string }> {
  const s = await db();
  const { prefix, monthKey } = getInvoicePrefixForDate(inv.invoiceDate || todayYmdJakarta());
  const seqNum = extractSequenceForPrefix(inv.invoiceNumber, prefix) || 1;
  const nowIso = new Date().toISOString();
  const cleanRecord: InvoiceRecord = {
    ...inv,
    updatedAt: nowIso,
  };

  // Try saving to dedicated public.invoices table first
  const { error: invErr } = await s.from('invoices').upsert(
    {
      source_type: cleanRecord.sourceType,
      source_code: cleanRecord.sourceCode,
      source_id: cleanRecord.sourceId,
      invoice_number: cleanRecord.invoiceNumber,
      month_key: monthKey,
      seq_num: seqNum,
      dp_percent: Math.max(0, Math.min(100, Math.round(Number(cleanRecord.dpPercent) || 20))),
      forwarded: Boolean(cleanRecord.forwardedToCustomer),
      forwarded_at: cleanRecord.forwardedAt || null,
      payload: cleanRecord,
      updated_at: nowIso,
    },
    { onConflict: 'source_code' }
  );

  // Always keep content fallback synced (also serves seamlessly if migration 007 isn't run yet)
  const slug = contentSlugFor(cleanRecord.sourceCode);
  const { error: contentErr } = await s.from('content').upsert(
    {
      slug,
      title: `Invoice ${cleanRecord.invoiceNumber}`,
      body: JSON.stringify(cleanRecord),
      published: false,
    },
    { onConflict: 'slug' }
  );

  if (invErr && contentErr) {
    return { ok: false, error: contentErr.message || invErr.message };
  }
  return { ok: true };
}

export async function loadOrBuildInvoiceByCode(code: string): Promise<{
  invoice: InvoiceRecord;
  isSaved: boolean;
  bookingRow: Row | null;
  requestRow: Row | null;
} | null> {
  const s = await db();
  const savedMap = await listAllSavedInvoices();
  const existing = savedMap[code] || null;

  const [{ data: bookingRow }, { data: requestRow }] = await Promise.all([
    s.from('bookings').select('*').eq('code', code).maybeSingle(),
    s.from('booking_requests').select('*').eq('code', code).maybeSingle(),
  ]);

  if (!bookingRow && !requestRow && !existing) return null;

  // Fetch verified payments if this is a booking
  let verifiedPaid = 0;
  let customerProfile: Row | null = null;
  if (bookingRow) {
    const { data: payRows } = await s
      .from('payments')
      .select('amount')
      .eq('booking_id', bookingRow.id)
      .eq('status', 'diterima');
    verifiedPaid = (payRows || []).reduce((sum, x) => sum + Number(x.amount || 0), 0);

    if (bookingRow.customer_id) {
      const { data: prof } = await s
        .from('profiles')
        .select('name, phone')
        .eq('id', bookingRow.customer_id)
        .maybeSingle();
      customerProfile = prof as Row | null;
    }
  }

  if (existing) {
    // Keep verifiedPaid & trip metadata fresh if older saved invoices didn't store them yet
    const bookingMeta = bookingRow
      ? {
          parsedNotes: extractRentalTypeFromNotes(String(bookingRow.notes || '')),
          startYmd: bookingRow.start_at
            ? new Date(bookingRow.start_at).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
            : '',
          endYmd: bookingRow.end_at
            ? new Date(bookingRow.end_at).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
            : '',
          dest: String(bookingRow.destination || ''),
        }
      : null;
    const reqMeta = requestRow
      ? {
          parsedNotes: extractRentalTypeFromNotes(String(requestRow.customer_notes || '')),
          startYmd: String(requestRow.start_date || ''),
          endYmd: String(requestRow.end_date || ''),
          dest: String(requestRow.destination || ''),
        }
      : null;
    const fallbackMeta = bookingMeta || reqMeta;

    const synced: InvoiceRecord = {
      ...existing,
      paidAmount: existing.paidAmount > 0 ? existing.paidAmount : verifiedPaid,
      businessName: existing.businessName || fallbackMeta?.parsedNotes.businessName || '',
      rentalType: existing.rentalType || fallbackMeta?.parsedNotes.rentalType || 'Kebutuhan Pribadi',
      rentalStartDate: existing.rentalStartDate || fallbackMeta?.startYmd || existing.invoiceDate,
      rentalEndDate: existing.rentalEndDate || fallbackMeta?.endYmd || existing.dueDate,
      rentalDestination: existing.rentalDestination || fallbackMeta?.dest || '',
    };
    return {
      invoice: synced,
      isSaved: true,
      bookingRow: (bookingRow as Row) || null,
      requestRow: (requestRow as Row) || null,
    };
  }

  const today = todayYmdJakarta();
  const { invoiceNumber } = await generateNextInvoiceNumber(today);

  if (bookingRow) {
    const days = calcDaysBetween(String(bookingRow.start_at || ''), String(bookingRow.end_at || ''));
    const totalNum = Number(bookingRow.total || 0);
    const dpNum = Number(bookingRow.dp || 0);
    const inferredDpPct =
      bookingRow.dp_percent !== undefined && bookingRow.dp_percent !== null
        ? Number(bookingRow.dp_percent)
        : totalNum > 0 && dpNum > 0
        ? Math.max(0, Math.min(100, Math.round((dpNum / totalNum) * 100)))
        : INVOICE_COMPANY.defaultDpPercent;

    const unitPrice = days > 0 ? Math.round(totalNum / days) : totalNum;
    const fleetName = String(bookingRow.snapshot?.fleet || 'Armada HIFARA');
    const pkgName = String(bookingRow.snapshot?.package || '');
    const dest = String(bookingRow.destination || '');
    const desc = [fleetName, pkgName && `(${pkgName})`, dest && `- ${dest}`].filter(Boolean).join(' ');

    const rawMultiItems = Array.isArray(bookingRow.snapshot?.multi_items)
      ? (bookingRow.snapshot.multi_items as Row[])
      : [];
    const rawAddonsMeta = Array.isArray(bookingRow.snapshot?.addons_meta)
      ? (bookingRow.snapshot.addons_meta as Row[])
      : [];

    const items: InvoiceLineItem[] =
      rawMultiItems.length > 0
        ? [
            ...rawMultiItems.map((it, idx) => {
              const uCount = Math.max(1, Number(it.unitCount || 1));
              const uDays = Math.max(1, Number(it.days || days || 1));
              const uPrice = Math.max(0, Number(it.unitPrice || 0));
              const uFleet = String(it.fleetName || 'Armada HIFARA');
              const uPkg = String(it.packageName || '');
              const uRoute = [String(it.pickup || '').trim(), String(it.destination || '').trim()]
                .filter(Boolean)
                .join(' -> ');
              const uDates =
                it.startDate && it.endDate
                  ? `${it.startDate} ${it.startTime || ''} s/d ${it.endDate} ${it.endTime || ''}`.trim()
                  : '';
              const lineDesc = [
                `${uCount > 1 ? `${uCount} Unit ` : ''}${uFleet}`,
                uPkg ? `(${uPkg})` : '',
                uDates ? `· ${uDates}` : '',
                uRoute ? `- ${uRoute}` : '',
              ]
                .filter(Boolean)
                .join(' ');
              return {
                id: `item-${idx + 1}`,
                description: lineDesc,
                qty: uDays * uCount,
                unit: uCount > 1 ? 'unit·hari' : 'hari',
                price: uPrice,
              };
            }),
            ...rawAddonsMeta.map((ad, idx) => ({
              id: `addon-${idx + 1}`,
              description: `Layanan Tambahan: ${String(ad.name || 'Add-on')}`,
              qty: 1,
              unit: 'paket',
              price: Math.max(0, Number(ad.price || 0)),
            })),
          ]
        : [
            {
              id: 'item-1',
              description: desc || 'Layanan Sewa Armada HIFARA',
              qty: days,
              unit: 'hari',
              price: unitPrice,
            },
          ];

    const customerName = String(
      bookingRow.guest_name ||
        bookingRow.snapshot?.guest_name ||
        customerProfile?.name ||
        'Pelanggan HIFARA'
    );
    const customerPhone = String(
      bookingRow.guest_phone ||
        bookingRow.snapshot?.guest_phone ||
        customerProfile?.phone ||
        ''
    );

    const startYmd = bookingRow.start_at
      ? new Date(bookingRow.start_at).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
      : addDaysYmd(today, 3);
    const endYmd = bookingRow.end_at
      ? new Date(bookingRow.end_at).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
      : startYmd;
    const { rentalType, businessName, cleanNotes } = extractRentalTypeFromNotes(String(bookingRow.notes || ''));

    const invoice: InvoiceRecord = {
      sourceType: 'booking',
      sourceCode: String(bookingRow.code),
      sourceId: String(bookingRow.id),
      invoiceNumber,
      invoiceDate: today,
      dueDate: startYmd >= today ? startYmd : addDaysYmd(today, 2),
      customerName,
      businessName,
      customerPhone,
      billToAddress: String(bookingRow.snapshot?.guest_address || bookingRow.pickup || 'Kota Medan'),
      billToCity: 'Medan, Sumatera Utara',
      rentalType,
      rentalStartDate: startYmd,
      rentalEndDate: endYmd,
      rentalDestination: String(bookingRow.destination || ''),
      items,
      dpPercent: inferredDpPct,
      discountPercent: 0,
      taxPercent: 0,
      paidAmount: verifiedPaid,
      bankName: INVOICE_COMPANY.bankName,
      bankAccount: INVOICE_COMPANY.bankAccount,
      bankHolder: INVOICE_COMPANY.bankHolder,
      paymentTerms: buildDefaultPaymentTerms(inferredDpPct),
      notes:
        cleanNotes ||
        'Sudah termasuk unit armada terawat & driver resmi HIFARA. Mohon konfirmasi bukti transfer via WhatsApp Admin.',
      forwardedToCustomer: false,
      forwardedAt: null,
    };

    return {
      invoice,
      isSaved: false,
      bookingRow: bookingRow as Row,
      requestRow: null,
    };
  }

  // Build from booking_requests row
  const req = requestRow as Row;
  const days =
    req.start_date && req.end_date
      ? Math.max(
          1,
          Math.round(
            (new Date(`${req.end_date}T00:00:00+07:00`).getTime() -
              new Date(`${req.start_date}T00:00:00+07:00`).getTime()) /
              86400000
          ) + 1
        )
      : 1;

  const parsedUnits = parseBookedUnits(String(req.vehicle_name || 'Armada HIFARA'));
  const routeSuffix = `${req.pickup_location || 'Medan'} ke ${req.destination || 'Tujuan'}`;
  const items: InvoiceLineItem[] = parsedUnits.map((u, idx) => ({
    id: `item-${idx + 1}`,
    description: `${u.count > 1 ? `${u.count} Unit ` : ''}${u.name} - ${routeSuffix}`,
    qty: days * u.count,
    unit: u.count > 1 ? 'unit·hari' : 'hari',
    price: 0,
  }));
  if (Array.isArray(req.additional_services)) {
    req.additional_services.forEach((svc: string, idx: number) => {
      items.push({
        id: `addon-${idx + 1}`,
        description: `Layanan Tambahan: ${svc}`,
        qty: 1,
        unit: 'paket',
        price: 0,
      });
    });
  }

  const {
    rentalType: reqRentalType,
    businessName: reqBusinessName,
    cleanNotes: reqCleanNotes,
  } = extractRentalTypeFromNotes(String(req.customer_notes || ''));

  const invoice: InvoiceRecord = {
    sourceType: 'request',
    sourceCode: String(req.code),
    sourceId: String(req.booking_id),
    invoiceNumber,
    invoiceDate: today,
    dueDate: req.start_date && req.start_date >= today ? String(req.start_date) : addDaysYmd(today, 2),
    customerName: String(req.customer_name || 'Pelanggan HIFARA'),
    businessName: reqBusinessName,
    customerPhone: String(req.customer_phone || ''),
    billToAddress: String(req.pickup_location || 'Kota Medan'),
    billToCity: 'Medan, Sumatera Utara',
    rentalType: reqRentalType,
    rentalStartDate: String(req.start_date || today),
    rentalEndDate: String(req.end_date || req.start_date || today),
    rentalDestination: String(req.destination || ''),
    items,
    dpPercent: INVOICE_COMPANY.defaultDpPercent,
    discountPercent: 0,
    taxPercent: 0,
    paidAmount: 0,
    bankName: INVOICE_COMPANY.bankName,
    bankAccount: INVOICE_COMPANY.bankAccount,
    bankHolder: INVOICE_COMPANY.bankHolder,
    paymentTerms: buildDefaultPaymentTerms(INVOICE_COMPANY.defaultDpPercent),
    notes:
      reqCleanNotes ||
      'Sudah termasuk unit armada terawat & driver resmi HIFARA. Mohon konfirmasi bukti transfer via WhatsApp Admin.',
    forwardedToCustomer: false,
    forwardedAt: null,
  };

  return {
    invoice,
    isSaved: false,
    bookingRow: null,
    requestRow: req,
  };
}
