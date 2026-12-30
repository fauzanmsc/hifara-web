import { configured, db } from './db';
import {
  normalizeR2RBusinessType,
  normalizeR2RPartnerStatus,
  normalizeR2RPaymentStage,
  normalizeR2RPaymentStatus,
  type R2RPartnerRecord,
  type R2RPaymentRecord,
} from './r2r';
import { saveCrmCustomer } from './ops-store';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

const PARTNER_SLUG_PREFIX = 'r2r-partner-';
const PAYMENT_SLUG_PREFIX = 'r2r-pay-';

function parseFallbackRows<T>(rows: Row[] | null | undefined): T[] {
  const out: T[] = [];
  for (const r of rows || []) {
    try {
      const parsed = JSON.parse(String(r.body || ''));
      if (parsed && typeof parsed === 'object') out.push(parsed as T);
    } catch {
      // ignore invalid JSON fallback
    }
  }
  return out;
}

const DEFAULT_R2R_DEMO_LOGO = '/images/r2r-logo-nusantara.png';

function defaultLogoForPartner(companyName: string, currentLogo?: string): string {
  const clean = String(currentLogo || '').trim();
  if (clean) return clean;
  if (/nusantara\s*trans/i.test(companyName || '')) return DEFAULT_R2R_DEMO_LOGO;
  return DEFAULT_R2R_DEMO_LOGO;
}

function mapPartnerRow(r: Row): R2RPartnerRecord {
  const companyName = String(r.company_name || '');
  return {
    id: String(r.id),
    userId: String(r.user_id),
    picName: String(r.pic_name || ''),
    picPosition: String(r.pic_position || 'Owner / PIC'),
    picKtpNumber: String(r.pic_ktp_number || ''),
    picAddress: String(r.pic_address || ''),
    picPhone: String(r.pic_phone || ''),
    picEmail: String(r.pic_email || ''),
    picPhotoUrl: String(r.pic_photo_url || ''),
    ktpUrl: String(r.ktp_url || ''),
    logoUrl: defaultLogoForPartner(companyName, r.logo_url),
    companyName,
    businessType: normalizeR2RBusinessType(r.business_type),
    officeAddress: String(r.office_address || ''),
    city: String(r.city || ''),
    npwpNumber: String(r.npwp_number || ''),
    npwpUrl: String(r.npwp_url || ''),
    deedNumber: String(r.deed_number || ''),
    deedUrl: String(r.deed_url || ''),
    notes: String(r.notes || ''),
    status: normalizeR2RPartnerStatus(r.status),
    paymentTermDays: Math.max(0, Number(r.payment_term_days ?? 7)),
    approvalNote: String(r.approval_note || ''),
    approvedBy: r.approved_by ? String(r.approved_by) : undefined,
    approvedAt: r.approved_at ? String(r.approved_at) : undefined,
    createdAt: String(r.created_at || ''),
    updatedAt: String(r.updated_at || r.created_at || ''),
  };
}

function mergePartnerExtras(base: R2RPartnerRecord, fb?: R2RPartnerRecord | null): R2RPartnerRecord {
  if (!fb) return base;
  return {
    ...base,
    logoUrl: fb.logoUrl || base.logoUrl || defaultLogoForPartner(base.companyName),
    picKtpNumber: base.picKtpNumber || fb.picKtpNumber || '',
    picAddress: base.picAddress || fb.picAddress || '',
    picPhotoUrl: base.picPhotoUrl || fb.picPhotoUrl || '',
    ktpUrl: base.ktpUrl || fb.ktpUrl || '',
    npwpNumber: base.npwpNumber || fb.npwpNumber || '',
    npwpUrl: base.npwpUrl || fb.npwpUrl || '',
    deedNumber: base.deedNumber || fb.deedNumber || '',
    deedUrl: base.deedUrl || fb.deedUrl || '',
  };
}

function stripStageTag(note: string): string {
  return String(note || '').replace(/^\[TAHAP:(DP|PELUNASAN|CICILAN)\]\s*/i, '').trim();
}

function mapPaymentRow(r: Row): R2RPaymentRecord {
  const rawNote = String(r.note || '');
  return {
    id: String(r.id),
    partnerId: String(r.partner_id || ''),
    userId: String(r.user_id || ''),
    bookingId: String(r.booking_id || ''),
    bookingCode: String(r.booking_code || ''),
    paymentType: normalizeR2RPaymentStage(r.payment_type, rawNote),
    amount: Math.max(0, Number(r.amount || 0)),
    proofUrl: String(r.proof_url || ''),
    paymentDate: String(r.payment_date || '').slice(0, 10),
    note: stripStageTag(rawNote),
    status: normalizeR2RPaymentStatus(r.status),
    validatedBy: r.validated_by ? String(r.validated_by) : undefined,
    validatedAt: r.validated_at ? String(r.validated_at) : undefined,
    validationNote: String(r.validation_note || ''),
    createdAt: String(r.created_at || ''),
  };
}

export async function listR2RPartners(): Promise<R2RPartnerRecord[]> {
  if (!configured()) return [];
  const s = await db();
  const [{ data: tableRows, error }, { data: fallbackRows }] = await Promise.all([
    s.from('r2r_partners').select('*').order('updated_at', { ascending: false }).limit(500),
    s
      .from('content')
      .select('slug, body, created_at')
      .like('slug', `${PARTNER_SLUG_PREFIX}%`)
      .order('created_at', { ascending: false })
      .limit(500),
  ]);

  const map = new Map<string, R2RPartnerRecord>();
  if (!error && Array.isArray(tableRows)) {
    for (const r of tableRows as Row[]) {
      const rec = mapPartnerRow(r);
      map.set(rec.userId, rec);
    }
  }
  for (const fb of parseFallbackRows<R2RPartnerRecord>(fallbackRows as Row[])) {
    if (!fb.userId) continue;
    const existing = map.get(fb.userId);
    if (!existing) {
      map.set(fb.userId, {
        ...fb,
        logoUrl: defaultLogoForPartner(fb.companyName, fb.logoUrl),
        status: normalizeR2RPartnerStatus(fb.status),
        businessType: normalizeR2RBusinessType(fb.businessType),
        paymentTermDays: Math.max(0, Number(fb.paymentTermDays ?? 7)),
      });
    } else {
      map.set(fb.userId, mergePartnerExtras(existing, fb));
    }
  }
  return Array.from(map.values()).sort((a, z) =>
    String(z.updatedAt || z.createdAt || '').localeCompare(String(a.updatedAt || a.createdAt || ''))
  );
}

export async function getR2RPartnerByUserId(userId: string): Promise<R2RPartnerRecord | null> {
  if (!configured() || !userId) return null;
  const s = await db();
  const { data: row, error } = await s
    .from('r2r_partners')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  const { data: fb } = await s
    .from('content')
    .select('body')
    .eq('slug', `${PARTNER_SLUG_PREFIX}${userId}`)
    .maybeSingle();
  let fbParsed: R2RPartnerRecord | null = null;
  if (fb?.body) {
    try {
      fbParsed = JSON.parse(String(fb.body)) as R2RPartnerRecord;
    } catch {
      fbParsed = null;
    }
  }
  if (!error && row) {
    return mergePartnerExtras(mapPartnerRow(row as Row), fbParsed);
  }
  if (fbParsed) {
    return {
      ...fbParsed,
      logoUrl: defaultLogoForPartner(fbParsed.companyName, fbParsed.logoUrl),
      status: normalizeR2RPartnerStatus(fbParsed.status),
      businessType: normalizeR2RBusinessType(fbParsed.businessType),
      paymentTermDays: Math.max(0, Number(fbParsed.paymentTermDays ?? 7)),
    };
  }
  return null;
}

export async function saveR2RPartner(
  record: R2RPartnerRecord
): Promise<{ ok: boolean; error?: string }> {
  if (!configured()) return { ok: false, error: 'Database belum dikonfigurasi.' };
  const s = await db();
  const nowIso = new Date().toISOString();
  const payload: R2RPartnerRecord = {
    ...record,
    status: normalizeR2RPartnerStatus(record.status),
    businessType: normalizeR2RBusinessType(record.businessType),
    paymentTermDays: Math.max(0, Math.min(90, Math.round(Number(record.paymentTermDays ?? 7)))),
    createdAt: record.createdAt || nowIso,
    updatedAt: nowIso,
  };

  const baseCols = {
    id: payload.id,
    user_id: payload.userId,
    pic_name: payload.picName,
    pic_position: payload.picPosition,
    pic_phone: payload.picPhone,
    pic_email: payload.picEmail,
    ktp_url: payload.ktpUrl,
    company_name: payload.companyName,
    business_type: payload.businessType,
    office_address: payload.officeAddress,
    city: payload.city,
    notes: payload.notes,
    status: payload.status,
    payment_term_days: payload.paymentTermDays,
    approval_note: payload.approvalNote,
    approved_by: payload.approvedBy || null,
    approved_at: payload.approvedAt || null,
    updated_at: nowIso,
  };

  let { error: tableErr } = await s
    .from('r2r_partners')
    .upsert(
      {
        ...baseCols,
        logo_url: payload.logoUrl || '',
        pic_ktp_number: payload.picKtpNumber || '',
        pic_address: payload.picAddress || '',
        pic_photo_url: payload.picPhotoUrl || '',
        npwp_number: payload.npwpNumber || '',
        npwp_url: payload.npwpUrl || '',
        deed_number: payload.deedNumber || '',
        deed_url: payload.deedUrl || '',
      },
      { onConflict: 'user_id' }
    );
  if (tableErr) {
    // Retry with core columns if migration 017 hasn't run yet
    ({ error: tableErr } = await s
      .from('r2r_partners')
      .upsert(baseCols, { onConflict: 'user_id' }));
  }

  // Always mirror full JSON to content fallback so legal docs & logo persist immediately
  await s.from('content').upsert(
    {
      slug: `${PARTNER_SLUG_PREFIX}${payload.userId}`,
      title: `Mitra R2R: ${payload.companyName}`,
      body: JSON.stringify(payload),
      published: false,
    },
    { onConflict: 'slug' }
  );

  // Sync ke CRM Database Pelanggan ketika disetujui
  if (payload.status === 'approved') {
    await saveCrmCustomer({
      id: `crm-r2r-${payload.userId}`,
      fullName: payload.picName,
      companyName: payload.companyName,
      category: 'Mitra R2R',
      phone: payload.picPhone,
      address: [payload.officeAddress, payload.city].filter(Boolean).join(', '),
      email: payload.picEmail,
      notes: `Mitra R2R Aktif (${payload.businessType}) · Termin H+${payload.paymentTermDays}`,
      createdAt: payload.createdAt,
      updatedAt: nowIso,
    });
  }

  if (!tableErr) return { ok: true };

  // Graceful fallback ke tabel content jika migrasi 015 belum dijalankan
  const { error: fbErr } = await s.from('content').upsert(
    {
      slug: `${PARTNER_SLUG_PREFIX}${payload.userId}`,
      title: `Mitra R2R: ${payload.companyName}`,
      body: JSON.stringify(payload),
      published: false,
    },
    { onConflict: 'slug' }
  );
  if (fbErr) return { ok: false, error: fbErr.message || tableErr.message };
  return { ok: true };
}

export async function listR2RPayments(filter?: {
  partnerId?: string;
  userId?: string;
}): Promise<R2RPaymentRecord[]> {
  if (!configured()) return [];
  const s = await db();
  let query = s.from('r2r_payments').select('*').order('created_at', { ascending: false }).limit(500);
  if (filter?.partnerId) query = query.eq('partner_id', filter.partnerId);
  if (filter?.userId) query = query.eq('user_id', filter.userId);

  const [{ data: tableRows, error }, { data: fallbackRows }] = await Promise.all([
    query,
    s
      .from('content')
      .select('slug, body, created_at')
      .like('slug', `${PAYMENT_SLUG_PREFIX}%`)
      .order('created_at', { ascending: false })
      .limit(500),
  ]);

  const map = new Map<string, R2RPaymentRecord>();
  if (!error && Array.isArray(tableRows)) {
    for (const r of tableRows as Row[]) {
      const rec = mapPaymentRow(r);
      map.set(rec.id, rec);
    }
  }
  for (const fb of parseFallbackRows<R2RPaymentRecord>(fallbackRows as Row[])) {
    if (!fb.id || map.has(fb.id)) continue;
    if (filter?.partnerId && fb.partnerId !== filter.partnerId) continue;
    if (filter?.userId && fb.userId !== filter.userId) continue;
    map.set(fb.id, {
      ...fb,
      status: normalizeR2RPaymentStatus(fb.status),
    });
  }
  return Array.from(map.values()).sort((a, z) =>
    String(z.createdAt || '').localeCompare(String(a.createdAt || ''))
  );
}

export async function saveR2RPayment(
  record: R2RPaymentRecord
): Promise<{ ok: boolean; error?: string }> {
  if (!configured()) return { ok: false, error: 'Database belum dikonfigurasi.' };
  const s = await db();
  const nowIso = new Date().toISOString();
  const stage = normalizeR2RPaymentStage(record.paymentType, record.note);
  const cleanNote = stripStageTag(record.note);
  const payload: R2RPaymentRecord = {
    ...record,
    paymentType: stage,
    note: cleanNote,
    status: normalizeR2RPaymentStatus(record.status),
    createdAt: record.createdAt || nowIso,
  };

  const taggedNote = `[TAHAP:${stage.toUpperCase()}]${cleanNote ? ' ' + cleanNote : ''}`;
  const basePayCols = {
    id: payload.id,
    partner_id: payload.partnerId,
    user_id: payload.userId,
    booking_id: payload.bookingId || null,
    booking_code: payload.bookingCode,
    amount: Math.max(0, Math.round(Number(payload.amount || 0))),
    proof_url: payload.proofUrl,
    payment_date: payload.paymentDate || nowIso.slice(0, 10),
    note: taggedNote,
    status: payload.status,
    validated_by: payload.validatedBy || null,
    validated_at: payload.validatedAt || null,
    validation_note: payload.validationNote || '',
  };

  let { error: tableErr } = await s
    .from('r2r_payments')
    .upsert({ ...basePayCols, payment_type: stage }, { onConflict: 'id' });
  if (tableErr) {
    ({ error: tableErr } = await s
      .from('r2r_payments')
      .upsert(basePayCols, { onConflict: 'id' }));
  }

  if (!tableErr) return { ok: true };

  // Fallback ke content jika migrasi 015 belum dijalankan
  const { error: fbErr } = await s.from('content').upsert(
    {
      slug: `${PAYMENT_SLUG_PREFIX}${payload.id}`,
      title: `Pembayaran R2R ${payload.bookingCode}`,
      body: JSON.stringify(payload),
      published: false,
    },
    { onConflict: 'slug' }
  );
  if (fbErr) return { ok: false, error: fbErr.message || tableErr.message };
  return { ok: true };
}
