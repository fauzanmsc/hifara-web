import type { InvoiceRecord } from './invoice';

function normalizePhoneDigits(raw?: string | null): string {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

function parseNoteMeta(rawNotes?: string | null): { rentalType: string; businessName: string } {
  const txt = String(rawNotes || '');
  const typeMatch = /Jenis\s*Kebutuhan\s*:\s*([^|\n]+)/i.exec(txt);
  const bizMatch = /Nama\s*Bisnis\s*(?:\/\s*Perusahaan)?\s*:\s*([^|\n]+)/i.exec(txt);
  return {
    rentalType: typeMatch ? typeMatch[1].trim() : txt,
    businessName: bizMatch ? bizMatch[1].trim() : '',
  };
}

function computeInvoiceGrandTotal(inv: InvoiceRecord): number {
  const sub = (inv.items || []).reduce(
    (sum, it) => sum + Math.round((Number(it.qty) || 0) * (Number(it.price) || 0)),
    0
  );
  const disc = Math.round((sub * Math.max(0, Number(inv.discountPercent) || 0)) / 100);
  const afterDisc = Math.max(0, sub - disc);
  const tax = Math.round((afterDisc * Math.max(0, Number(inv.taxPercent) || 0)) / 100);
  return afterDisc + tax;
}

export type CustomerCategory = 'Pribadi' | 'Perusahaan' | 'Mitra R2R';

export type CrmCustomerRecord = {
  id: string;
  fullName: string;
  companyName: string;
  category: CustomerCategory;
  phone: string;
  address: string;
  email: string;
  notes: string;
  createdAt: string;
  updatedAt?: string;
};

export type UnifiedCustomerRow = {
  key: string;
  manualId: string | null;
  fullName: string;
  companyName: string;
  category: CustomerCategory;
  phone: string;
  address: string;
  email: string;
  notes: string;
  hasUserAccount: boolean;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  sources: string[];
};

export function normalizeCustomerNameKey(name?: string | null): string {
  return String(name || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

export function normalizeCustomerPhoneKey(phone?: string | null): string {
  return normalizePhoneDigits(phone);
}

/**
 * Deduplication rule:
 * Jika Nama dan No. Handphone sama -> dianggap SATU database pelanggan.
 */
export function makeCustomerDedupKey(
  name?: string | null,
  phone?: string | null,
  email?: string | null
): string {
  const n = normalizeCustomerNameKey(name);
  const p = normalizeCustomerPhoneKey(phone);
  if (n && p) return `${n}::${p}`;
  if (n && email) return `${n}::email:${String(email).trim().toLowerCase()}`;
  if (p) return `phone::${p}`;
  if (n) return `name::${n}`;
  return '';
}

export function inferCustomerCategory(
  rentalType?: string | null,
  businessName?: string | null,
  notes?: string | null
): CustomerCategory {
  const blob = `${rentalType || ''} ${businessName || ''} ${notes || ''}`.toLowerCase();
  if (/\br2r\b|rental\s*to\s*rental|mitra\s*rental|partner\s*rental/.test(blob)) {
    return 'Mitra R2R';
  }
  if (
    String(businessName || '').trim() ||
    /perusahaan|bisnis|korporat|corporate|instansi|kantor|dinas|\bpt\.?\b|\bcv\.?\b/.test(blob)
  ) {
    return 'Perusahaan';
  }
  return 'Pribadi';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRow = Record<string, any>;

export function buildUnifiedCustomerDatabase({
  manualCustomers = [],
  profiles = [],
  bookings = [],
  requests = [],
  invoices = {},
}: {
  manualCustomers?: CrmCustomerRecord[];
  profiles?: AnyRow[];
  bookings?: AnyRow[];
  requests?: AnyRow[];
  invoices?: Record<string, InvoiceRecord>;
}): UnifiedCustomerRow[] {
  const map = new Map<string, UnifiedCustomerRow>();
  const countedOrderCodes = new Set<string>();

  const ensureEntry = (input: {
    name?: string;
    phone?: string;
    email?: string;
    address?: string;
    companyName?: string;
    category?: CustomerCategory;
    notes?: string;
    hasUserAccount?: boolean;
    manualId?: string | null;
    sourceLabel?: string;
    dateYmd?: string;
    orderCode?: string;
    orderAmount?: number;
    preferOverwrite?: boolean;
  }) => {
    const cleanName = String(input.name || '').trim();
    const cleanPhone = String(input.phone || '').trim();
    const cleanEmail = String(input.email || '').trim();
    const key = makeCustomerDedupKey(cleanName, cleanPhone, cleanEmail);
    if (!key) return;

    const existing = map.get(key);
    const shouldCountOrder = Boolean(input.orderCode && !countedOrderCodes.has(input.orderCode));
    if (shouldCountOrder && input.orderCode) {
      countedOrderCodes.add(input.orderCode);
    }

    if (!existing) {
      map.set(key, {
        key,
        manualId: input.manualId ?? null,
        fullName: cleanName || 'Pelanggan HIFARA',
        companyName: String(input.companyName || '').trim(),
        category: input.category || 'Pribadi',
        phone: cleanPhone,
        address: String(input.address || '').trim(),
        email: cleanEmail,
        notes: String(input.notes || '').trim(),
        hasUserAccount: Boolean(input.hasUserAccount),
        totalOrders: shouldCountOrder ? 1 : 0,
        totalSpent: shouldCountOrder ? Math.max(0, Number(input.orderAmount || 0)) : 0,
        lastOrderDate: input.dateYmd || '',
        sources: input.sourceLabel ? [input.sourceLabel] : [],
      });
      return;
    }

    // Merge into existing single customer record (same Nama + No. HP)
    if (input.preferOverwrite) {
      if (cleanName) existing.fullName = cleanName;
      if (cleanPhone) existing.phone = cleanPhone;
      if (input.address) existing.address = input.address.trim();
      if (cleanEmail) existing.email = cleanEmail;
      if (input.companyName !== undefined) existing.companyName = input.companyName.trim();
      if (input.category) existing.category = input.category;
      if (input.notes) existing.notes = input.notes.trim();
      if (input.manualId) existing.manualId = input.manualId;
    } else {
      if (!existing.address && input.address) existing.address = input.address.trim();
      if (!existing.email && cleanEmail) existing.email = cleanEmail;
      if (!existing.phone && cleanPhone) existing.phone = cleanPhone;
      if (!existing.companyName && input.companyName) {
        existing.companyName = input.companyName.trim();
      }
      if (!existing.notes && input.notes) existing.notes = input.notes.trim();
      // Upgrade category only if currently Pribadi and manual record didn't lock it
      if (!existing.manualId && existing.category === 'Pribadi' && input.category && input.category !== 'Pribadi') {
        existing.category = input.category;
      }
    }

    if (input.hasUserAccount) existing.hasUserAccount = true;
    if (input.sourceLabel && !existing.sources.includes(input.sourceLabel)) {
      existing.sources.push(input.sourceLabel);
    }
    if (shouldCountOrder) {
      existing.totalOrders += 1;
      existing.totalSpent += Math.max(0, Number(input.orderAmount || 0));
    }
    if (input.dateYmd && (!existing.lastOrderDate || input.dateYmd > existing.lastOrderDate)) {
      existing.lastOrderDate = input.dateYmd;
    }
  };

  // 1. Manual / Enriched CRM records take highest precedence for metadata (Category, Address, Email, Company)
  for (const c of manualCustomers) {
    ensureEntry({
      manualId: c.id,
      name: c.fullName,
      companyName: c.companyName,
      category: c.category,
      phone: c.phone,
      address: c.address,
      email: c.email,
      notes: c.notes,
      sourceLabel: 'Database CRM',
      dateYmd: (c.updatedAt || c.createdAt || '').slice(0, 10),
      preferOverwrite: true,
    });
  }

  // 2. Registered Customer Profiles (User Akses)
  for (const pr of profiles) {
    ensureEntry({
      name: String(pr.name || ''),
      phone: String(pr.phone || ''),
      email: String(pr.email || ''),
      address: String(pr.address || ''),
      hasUserAccount: true,
      sourceLabel: 'User Portal',
      dateYmd: String(pr.created_at || '').slice(0, 10),
    });
  }

  // 3. Portal & Offline Bookings
  for (const b of bookings) {
    const code = String(b.code || '');
    const inv = invoices[code];
    const parsed = parseNoteMeta(String(b.notes || ''));
    const name = inv?.customerName || String(b.guest_name || b.snapshot?.guest_name || '');
    const phone = inv?.customerPhone || String(b.guest_phone || b.snapshot?.guest_phone || '');
    const email = String(b.guest_email || b.snapshot?.guest_email || '');
    const address = inv?.billToAddress || String(b.snapshot?.guest_address || b.pickup || '');
    const companyName = inv?.businessName || parsed.businessName;
    const category = inferCustomerCategory(inv?.rentalType || parsed.rentalType, companyName, b.notes);
    const amount = inv ? computeInvoiceGrandTotal(inv) : Number(b.total || 0);

    ensureEntry({
      name,
      phone,
      email,
      address,
      companyName,
      category,
      hasUserAccount: Boolean(b.customer_id),
      sourceLabel: b.customer_id ? 'Booking Portal' : 'Booking Offline',
      dateYmd: String(b.created_at || '').slice(0, 10),
      orderCode: code,
      orderAmount: amount,
    });
  }

  // 4. Web / WhatsApp Booking Requests (Non-User Customers!)
  for (const r of requests) {
    const code = String(r.code || '');
    const inv = invoices[code];
    const parsed = parseNoteMeta(String(r.customer_notes || ''));
    const name = inv?.customerName || String(r.customer_name || '');
    const phone = inv?.customerPhone || String(r.customer_phone || '');
    const email = String(r.customer_email || '');
    const address = inv?.billToAddress || String(r.pickup_location || '');
    const companyName = inv?.businessName || parsed.businessName;
    const category = inferCustomerCategory(
      inv?.rentalType || parsed.rentalType,
      companyName,
      r.customer_notes
    );
    const amount = inv ? computeInvoiceGrandTotal(inv) : 0;

    ensureEntry({
      name,
      phone,
      email,
      address,
      companyName,
      category,
      sourceLabel: 'Booking Web',
      dateYmd: String(r.created_at || r.start_date || '').slice(0, 10),
      orderCode: code,
      orderAmount: amount,
    });
  }

  // 5. Any standalone saved Invoices not already counted
  for (const [code, inv] of Object.entries(invoices)) {
    const category = inferCustomerCategory(inv.rentalType, inv.businessName, inv.notes);
    const amount = computeInvoiceGrandTotal(inv);
    ensureEntry({
      name: inv.customerName,
      phone: inv.customerPhone,
      address: inv.billToAddress,
      companyName: inv.businessName,
      category,
      sourceLabel: 'Invoice',
      dateYmd: inv.invoiceDate || (inv.updatedAt || '').slice(0, 10),
      orderCode: code,
      orderAmount: amount,
    });
  }

  return Array.from(map.values()).sort(
    (a, b) =>
      b.totalOrders - a.totalOrders ||
      b.totalSpent - a.totalSpent ||
      (b.lastOrderDate || '').localeCompare(a.lastOrderDate || '') ||
      a.fullName.localeCompare(b.fullName)
  );
}
