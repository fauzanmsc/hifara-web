import { configured, db } from './db';
import type {
  DriverRecord,
  DriverWageRecord,
  FuelExpenseRecord,
  ServiceDispatchRecord,
  ServiceDispatchUnit,
  ServiceMonitoringStatus,
} from './ops-types';
import { showcaseFaqs } from './showcase';
import { DEFAULT_PROMOS, serializePromoBody } from './promos';
import type { CrmCustomerRecord, CustomerCategory } from './customers-crm';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

const DRIVER_SLUG_PREFIX = 'ops-driver-';
const WAGE_SLUG_PREFIX = 'ops-wage-';
const FUEL_SLUG_PREFIX = 'ops-fuel-';
const DISPATCH_SLUG_PREFIX = 'ops-dispatch-';
const CUSTOMER_SLUG_PREFIX = 'ops-customer-';
const SEED_DRIVERS_SENTINEL = 'ops-seed-drivers-v1';
const SEED_FUEL_SENTINEL = 'ops-seed-fuel-v1';

const DEFAULT_SEED_DRIVERS: DriverRecord[] = [
  {
    id: '10000000-0000-4000-8000-000000000001',
    fullName: 'Budi Santoso',
    phone: '0812-6101-4421',
    address: 'Jl. Karya Wisata No. 24, Medan Johor',
    photoUrl: '/images/drivers/driver-1.jpg',
    ktpUrl: '/images/drivers/doc-ktp-sample.svg',
    simUrl: '/images/drivers/doc-sim-sample.svg',
    simExpiresAt: '2028-08-14',
    notes: 'Spesialis VVIP Alphard / Vellfire & Protokoler Bandara KNO',
    createdAt: '2026-12-10T08:00:00+07:00',
  },
  {
    id: '10000000-0000-4000-8000-000000000002',
    fullName: 'Hendra Wijaya',
    phone: '0813-7022-8815',
    address: 'Jl. Ringroad Gagak Hitam Blok C-12, Medan Sunggal',
    photoUrl: '/images/drivers/driver-2.jpg',
    ktpUrl: '/images/drivers/doc-ktp-sample.svg',
    simUrl: '/images/drivers/doc-sim-sample.svg',
    simExpiresAt: '2027-11-20',
    notes: 'Spesialis Hiace Premio rombongan korporat & wisata Danau Toba',
    createdAt: '2026-12-11T08:00:00+07:00',
  },
  {
    id: '10000000-0000-4000-8000-000000000003',
    fullName: 'Dedi Kurniawan',
    phone: '0852-9710-3349',
    address: 'Jl. Sisingamangaraja Km 6,5 No. 18, Medan Amplas',
    photoUrl: '/images/drivers/driver-3.jpg',
    ktpUrl: '/images/drivers/doc-ktp-sample.svg',
    simUrl: '/images/drivers/doc-sim-sample.svg',
    simExpiresAt: '2027-01-12',
    notes: 'Spesialis Innova Reborn / Zenix & perjalanan dinas luar kota',
    createdAt: '2026-12-12T08:00:00+07:00',
  },
  {
    id: '10000000-0000-4000-8000-000000000004',
    fullName: 'Rizky Pratama',
    phone: '0811-6450-9102',
    address: 'Jl. Setia Budi Pasar II No. 9, Medan Selayang',
    photoUrl: '/images/drivers/driver-4.jpg',
    ktpUrl: '/images/drivers/doc-ktp-sample.svg',
    simUrl: '/images/drivers/doc-sim-sample.svg',
    simExpiresAt: '2028-04-05',
    notes: 'Spesialis Mercedes-Benz VIP, direksi & wedding car',
    createdAt: '2026-12-13T08:00:00+07:00',
  },
  {
    id: '10000000-0000-4000-8000-000000000005',
    fullName: 'Agus Salim Harahap',
    phone: '0821-6844-5520',
    address: 'Jl. Marelan Raya Pasar III No. 41, Medan Marelan',
    photoUrl: '/images/drivers/driver-5.jpg',
    ktpUrl: '/images/drivers/doc-ktp-sample.svg',
    simUrl: '/images/drivers/doc-sim-sample.svg',
    simExpiresAt: '2026-11-30',
    notes: 'Spesialis Hiace Premio & rute Berastagi / Samosir',
    createdAt: '2026-12-14T08:00:00+07:00',
  },
];

const DEFAULT_SEED_FUEL_EXPENSES: FuelExpenseRecord[] = [
  {
    id: '20000000-0000-4000-8000-000000000001',
    date: '2026-12-22',
    driverId: '10000000-0000-4000-8000-000000000001',
    driverName: 'Budi Santoso',
    vehicleName: 'Alphard / Vellfire',
    bookingCode: 'HFR-XII-26-001',
    amount: 450000,
    paymentStatus: 'terbayar',
    completionStatus: 'selesai',
    receiptUrl: '/images/receipts/nota-bbm-1.svg',
    receiptUploadedAt: '2026-12-22T09:10:00+07:00',
    notes: 'SPBU 14.201.104 Jl. Sudirman Medan · Pertamax Turbo 30L (BK 1688 HF)',
    createdAt: '2026-12-22T08:45:00+07:00',
  },
  {
    id: '20000000-0000-4000-8000-000000000002',
    date: '2026-12-21',
    driverId: '10000000-0000-4000-8000-000000000002',
    driverName: 'Hendra Wijaya',
    vehicleName: 'Hiace Premio',
    bookingCode: 'HFR-XII-26-002',
    amount: 650000,
    paymentStatus: 'terbayar',
    completionStatus: 'selesai',
    receiptUrl: '/images/receipts/nota-bbm-2.svg',
    receiptUploadedAt: '2026-12-21T12:00:00+07:00',
    notes: 'SPBU 14.206.188 Rest Area Tol Tebing Tinggi · Pertamina Dex 43,3L (Trip Danau Toba)',
    createdAt: '2026-12-21T11:20:00+07:00',
  },
  {
    id: '20000000-0000-4000-8000-000000000003',
    date: '2026-12-20',
    driverId: '10000000-0000-4000-8000-000000000003',
    driverName: 'Dedi Kurniawan',
    vehicleName: 'Innova Reborn / Zenix',
    bookingCode: 'HFR-B02331DC',
    amount: 350000,
    paymentStatus: 'terbayar',
    completionStatus: 'selesai',
    receiptUrl: '/images/receipts/nota-bbm-3.svg',
    receiptUploadedAt: '2026-12-20T16:40:00+07:00',
    notes: 'SPBU 14.205.132 Arteri Bandara Kualanamu · Dexlite 25L (Antar-Jemput KNO)',
    createdAt: '2026-12-20T16:10:00+07:00',
  },
];

function parseFallbackRows<T>(rows: Row[] | null | undefined): T[] {
  const out: T[] = [];
  for (const r of rows || []) {
    try {
      const parsed = JSON.parse(String(r.body || '{}')) as T;
      if (parsed && typeof parsed === 'object') out.push(parsed);
    } catch {
      // ignore invalid JSON
    }
  }
  return out;
}

async function upsertContentFallback(slug: string, title: string, payload: unknown) {
  const s = await db();
  const body = JSON.stringify(payload);
  const { data: existing } = await s
    .from('content')
    .select('id')
    .eq('slug', slug)
    .maybeSingle();
  if (existing?.id) {
    const { error } = await s
      .from('content')
      .update({ title, body, published: false })
      .eq('id', existing.id);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }
  const { error } = await s.from('content').insert({
    slug,
    title,
    body,
    published: false,
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

async function deleteContentFallback(slug: string) {
  const s = await db();
  await s.from('content').delete().eq('slug', slug);
}

// =============================
// 1. DRIVERS DATABASE
// =============================
export async function listDrivers(): Promise<DriverRecord[]> {
  if (!configured()) return [];
  const s = await db();
  const [{ data: tableRows, error }, { data: fallbackRows }] = await Promise.all([
    s.from('drivers').select('*').order('created_at', { ascending: false }).limit(200),
    s
      .from('content')
      .select('slug, body, created_at')
      .like('slug', `${DRIVER_SLUG_PREFIX}%`)
      .order('created_at', { ascending: false })
      .limit(200),
  ]);

  const map = new Map<string, DriverRecord>();
  if (!error && Array.isArray(tableRows)) {
    for (const r of tableRows as Row[]) {
      map.set(String(r.id), {
        id: String(r.id),
        fullName: String(r.full_name || ''),
        phone: String(r.phone || ''),
        address: String(r.address || ''),
        photoUrl: String(r.photo_url || ''),
        ktpUrl: String(r.ktp_url || ''),
        simUrl: String(r.sim_url || ''),
        simExpiresAt: r.sim_expires_at ? String(r.sim_expires_at).slice(0, 10) : '',
        notes: String(r.notes || ''),
        createdAt: String(r.created_at || ''),
      });
    }
  }
  for (const fb of parseFallbackRows<DriverRecord>(fallbackRows as Row[])) {
    if (fb.id && !map.has(fb.id)) map.set(fb.id, fb);
  }
  if (map.size === 0) {
    const { data: sentinel } = await s
      .from('content')
      .select('id')
      .eq('slug', SEED_DRIVERS_SENTINEL)
      .maybeSingle();
    if (!sentinel) {
      for (const drv of DEFAULT_SEED_DRIVERS) {
        await saveDriver(drv);
        map.set(drv.id, drv);
      }
      await upsertContentFallback(SEED_DRIVERS_SENTINEL, 'Seed Drivers v1', { seeded: true });
    }
  }
  return Array.from(map.values()).sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export async function saveDriver(record: DriverRecord): Promise<{ ok: boolean; error?: string }> {
  if (!configured()) return { ok: false, error: 'Database belum dikonfigurasi.' };
  const s = await db();
  const { error } = await s.from('drivers').upsert(
    {
      id: record.id,
      full_name: record.fullName,
      phone: record.phone,
      address: record.address,
      photo_url: record.photoUrl,
      ktp_url: record.ktpUrl,
      sim_url: record.simUrl,
      sim_expires_at: record.simExpiresAt || null,
      notes: record.notes,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );
  if (!error) {
    await deleteContentFallback(`${DRIVER_SLUG_PREFIX}${record.id}`);
    return { ok: true };
  }
  return upsertContentFallback(`${DRIVER_SLUG_PREFIX}${record.id}`, `Driver ${record.fullName}`, record);
}

export async function deleteDriver(id: string): Promise<{ ok: boolean; error?: string }> {
  if (!configured()) return { ok: false, error: 'Database belum dikonfigurasi.' };
  const s = await db();
  await Promise.all([
    s.from('drivers').delete().eq('id', id),
    deleteContentFallback(`${DRIVER_SLUG_PREFIX}${id}`),
  ]);
  return { ok: true };
}

// =============================
// 2. DRIVER WAGES (UPAH DRIVER)
// =============================
export async function listDriverWages(): Promise<DriverWageRecord[]> {
  if (!configured()) return [];
  const s = await db();
  const [{ data: tableRows, error }, { data: fallbackRows }] = await Promise.all([
    s.from('driver_wages').select('*').order('start_date', { ascending: false }).limit(300),
    s
      .from('content')
      .select('slug, body, created_at')
      .like('slug', `${WAGE_SLUG_PREFIX}%`)
      .order('created_at', { ascending: false })
      .limit(300),
  ]);

  const map = new Map<string, DriverWageRecord>();
  if (!error && Array.isArray(tableRows)) {
    for (const r of tableRows as Row[]) {
      map.set(String(r.id), {
        id: String(r.id),
        driverId: String(r.driver_id || ''),
        driverName: String(r.driver_name || ''),
        vehicleName: String(r.vehicle_name || ''),
        bookingCode: String(r.booking_code || ''),
        startDate: String(r.start_date || '').slice(0, 10),
        endDate: String(r.end_date || '').slice(0, 10),
        days: Number(r.days || 1),
        ratePerDay: Number(r.rate_per_day || 0),
        totalAmount: Number(r.total_amount || 0),
        paymentStatus: r.payment_status === 'sudah_dibayar' ? 'sudah_dibayar' : 'belum_dibayar',
        paidAt: r.paid_at ? String(r.paid_at) : null,
        proofUrl: String(r.proof_url || ''),
        notes: String(r.notes || ''),
        createdAt: String(r.created_at || ''),
      });
    }
  }
  for (const fb of parseFallbackRows<DriverWageRecord>(fallbackRows as Row[])) {
    if (fb.id && !map.has(fb.id)) map.set(fb.id, fb);
  }
  return Array.from(map.values()).sort((a, b) => (b.startDate || '').localeCompare(a.startDate || ''));
}

export async function saveDriverWage(
  record: DriverWageRecord
): Promise<{ ok: boolean; error?: string }> {
  if (!configured()) return { ok: false, error: 'Database belum dikonfigurasi.' };
  const s = await db();
  const { error } = await s.from('driver_wages').upsert(
    {
      id: record.id,
      driver_id: record.driverId,
      driver_name: record.driverName,
      vehicle_name: record.vehicleName,
      booking_code: record.bookingCode,
      start_date: record.startDate,
      end_date: record.endDate,
      days: record.days,
      rate_per_day: record.ratePerDay,
      total_amount: record.totalAmount,
      payment_status: record.paymentStatus,
      paid_at: record.paidAt,
      proof_url: record.proofUrl,
      notes: record.notes,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );
  if (!error) {
    await deleteContentFallback(`${WAGE_SLUG_PREFIX}${record.id}`);
    return { ok: true };
  }
  return upsertContentFallback(
    `${WAGE_SLUG_PREFIX}${record.id}`,
    `Upah ${record.driverName} (${record.vehicleName})`,
    record
  );
}

export async function deleteDriverWage(id: string): Promise<{ ok: boolean; error?: string }> {
  if (!configured()) return { ok: false, error: 'Database belum dikonfigurasi.' };
  const s = await db();
  await Promise.all([
    s.from('driver_wages').delete().eq('id', id),
    deleteContentFallback(`${WAGE_SLUG_PREFIX}${id}`),
  ]);
  return { ok: true };
}

// =============================
// 3. FUEL EXPENSES (KELOLA BBM)
// =============================
export async function listFuelExpenses(): Promise<FuelExpenseRecord[]> {
  if (!configured()) return [];
  const s = await db();
  const [{ data: tableRows, error }, { data: fallbackRows }] = await Promise.all([
    s.from('fuel_expenses').select('*').order('expense_date', { ascending: false }).limit(300),
    s
      .from('content')
      .select('slug, body, created_at')
      .like('slug', `${FUEL_SLUG_PREFIX}%`)
      .order('created_at', { ascending: false })
      .limit(300),
  ]);

  const map = new Map<string, FuelExpenseRecord>();
  if (!error && Array.isArray(tableRows)) {
    for (const r of tableRows as Row[]) {
      map.set(String(r.id), {
        id: String(r.id),
        date: String(r.expense_date || '').slice(0, 10),
        driverId: String(r.driver_id || ''),
        driverName: String(r.driver_name || ''),
        vehicleName: String(r.vehicle_name || ''),
        bookingCode: String(r.booking_code || ''),
        amount: Number(r.amount || 0),
        paymentStatus: 'terbayar',
        completionStatus: r.completion_status === 'selesai' ? 'selesai' : 'belum_selesai',
        receiptUrl: String(r.receipt_url || ''),
        receiptUploadedAt: r.receipt_uploaded_at ? String(r.receipt_uploaded_at) : null,
        notes: String(r.notes || ''),
        createdAt: String(r.created_at || ''),
      });
    }
  }
  for (const fb of parseFallbackRows<FuelExpenseRecord>(fallbackRows as Row[])) {
    if (fb.id && !map.has(fb.id)) map.set(fb.id, fb);
  }
  if (map.size === 0) {
    const { data: sentinel } = await s
      .from('content')
      .select('id')
      .eq('slug', SEED_FUEL_SENTINEL)
      .maybeSingle();
    if (!sentinel) {
      for (const fuel of DEFAULT_SEED_FUEL_EXPENSES) {
        await saveFuelExpense(fuel);
        map.set(fuel.id, fuel);
      }
      await upsertContentFallback(SEED_FUEL_SENTINEL, 'Seed Fuel v1', { seeded: true });
    }
  }
  return Array.from(map.values()).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

export async function saveFuelExpense(
  record: FuelExpenseRecord
): Promise<{ ok: boolean; error?: string }> {
  if (!configured()) return { ok: false, error: 'Database belum dikonfigurasi.' };
  const s = await db();
  const { error } = await s.from('fuel_expenses').upsert(
    {
      id: record.id,
      expense_date: record.date,
      driver_id: record.driverId,
      driver_name: record.driverName,
      vehicle_name: record.vehicleName,
      booking_code: record.bookingCode,
      amount: record.amount,
      payment_status: 'terbayar',
      completion_status: record.completionStatus,
      receipt_url: record.receiptUrl,
      receipt_uploaded_at: record.receiptUploadedAt,
      notes: record.notes,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );
  if (!error) {
    await deleteContentFallback(`${FUEL_SLUG_PREFIX}${record.id}`);
    return { ok: true };
  }
  return upsertContentFallback(
    `${FUEL_SLUG_PREFIX}${record.id}`,
    `BBM ${record.driverName} (${record.vehicleName})`,
    record
  );
}

export async function deleteFuelExpense(id: string): Promise<{ ok: boolean; error?: string }> {
  if (!configured()) return { ok: false, error: 'Database belum dikonfigurasi.' };
  const s = await db();
  await Promise.all([
    s.from('fuel_expenses').delete().eq('id', id),
    deleteContentFallback(`${FUEL_SLUG_PREFIX}${id}`),
  ]);
  return { ok: true };
}

// =============================
// 4. SERVICE MONITORING / DISPATCH
// =============================
function normalizeMonitoringStatus(raw: unknown): ServiceMonitoringStatus {
  const v = String(raw || '').trim();
  if (
    v === 'menunggu_penugasan' ||
    v === 'siap_jalan' ||
    v === 'penjemputan' ||
    v === 'berlangsung' ||
    v === 'selesai' ||
    v === 'dibatalkan'
  ) {
    return v;
  }
  return 'menunggu_penugasan';
}

function normalizeDispatchUnits(raw: unknown): ServiceDispatchUnit[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((u: Row, idx: number) => ({
      id: String(u?.id || `u-${idx + 1}`),
      vehicleName: String(u?.vehicleName || u?.vehicle_name || ''),
      plateNumber: String(u?.plateNumber || u?.plate_number || ''),
      driverId: String(u?.driverId || u?.driver_id || ''),
      driverName: String(u?.driverName || u?.driver_name || ''),
      driverPhone: String(u?.driverPhone || u?.driver_phone || ''),
      ratePerDay: Math.max(0, Number(u?.ratePerDay ?? u?.rate_per_day ?? 250000) || 0),
    }))
    .filter((u) => Boolean(u.vehicleName || u.driverName));
}

function dispatchSlug(code: string) {
  return `${DISPATCH_SLUG_PREFIX}${String(code || '').trim().toLowerCase()}`;
}

export async function listServiceDispatches(): Promise<Record<string, ServiceDispatchRecord>> {
  if (!configured()) return {};
  const s = await db();
  const [{ data: tableRows, error }, { data: fallbackRows }] = await Promise.all([
    s.from('service_dispatches').select('*').order('updated_at', { ascending: false }).limit(300),
    s
      .from('content')
      .select('slug, body, created_at')
      .like('slug', `${DISPATCH_SLUG_PREFIX}%`)
      .order('created_at', { ascending: false })
      .limit(300),
  ]);

  const map: Record<string, ServiceDispatchRecord> = {};
  if (!error && Array.isArray(tableRows)) {
    for (const r of tableRows as Row[]) {
      const code = String(r.booking_code || '').trim();
      if (!code) continue;
      map[code] = {
        code,
        status: normalizeMonitoringStatus(r.status),
        units: normalizeDispatchUnits(r.units),
        pickupTime: String(r.pickup_time || ''),
        notes: String(r.notes || ''),
        startedAt: r.started_at ? String(r.started_at) : null,
        completedAt: r.completed_at ? String(r.completed_at) : null,
        updatedAt: String(r.updated_at || r.created_at || ''),
        createdAt: String(r.created_at || ''),
      };
    }
  }
  for (const fb of parseFallbackRows<ServiceDispatchRecord>(fallbackRows as Row[])) {
    const code = String(fb.code || '').trim();
    if (code && !map[code]) {
      map[code] = {
        ...fb,
        code,
        status: normalizeMonitoringStatus(fb.status),
        units: normalizeDispatchUnits(fb.units),
      };
    }
  }
  return map;
}

export async function getServiceDispatch(code: string): Promise<ServiceDispatchRecord | null> {
  const clean = String(code || '').trim();
  if (!clean || !configured()) return null;
  const all = await listServiceDispatches();
  return all[clean] || null;
}

export async function saveServiceDispatch(
  record: ServiceDispatchRecord
): Promise<{ ok: boolean; error?: string }> {
  if (!configured()) return { ok: false, error: 'Database belum dikonfigurasi.' };
  const s = await db();
  const nowIso = new Date().toISOString();
  const payload: ServiceDispatchRecord = {
    ...record,
    updatedAt: nowIso,
    createdAt: record.createdAt || nowIso,
  };
  const { error } = await s.from('service_dispatches').upsert(
    {
      booking_code: payload.code,
      status: payload.status,
      units: payload.units,
      pickup_time: payload.pickupTime,
      notes: payload.notes,
      started_at: payload.startedAt,
      completed_at: payload.completedAt,
      updated_at: payload.updatedAt,
    },
    { onConflict: 'booking_code' }
  );
  if (!error) {
    await deleteContentFallback(dispatchSlug(payload.code));
    return { ok: true };
  }
  return upsertContentFallback(
    dispatchSlug(payload.code),
    `Monitoring Layanan ${payload.code}`,
    payload
  );
}

export async function deleteServiceDispatch(code: string): Promise<{ ok: boolean }> {
  if (!configured()) return { ok: false };
  const s = await db();
  await Promise.all([
    s.from('service_dispatches').delete().eq('booking_code', code),
    deleteContentFallback(dispatchSlug(code)),
  ]);
  return { ok: true };
}

// =============================
// 5. CRM CUSTOMERS (NON-USER, COMPANY & MITRA R2R)
// =============================
function normalizeCustomerCategory(raw: unknown): CustomerCategory {
  const v = String(raw || '').trim();
  if (v === 'Perusahaan' || v === 'Mitra R2R') return v;
  return 'Pribadi';
}

export async function listCrmCustomers(): Promise<CrmCustomerRecord[]> {
  if (!configured()) return [];
  const s = await db();
  const [{ data: tableRows, error }, { data: fallbackRows }] = await Promise.all([
    s.from('crm_customers').select('*').order('updated_at', { ascending: false }).limit(500),
    s
      .from('content')
      .select('slug, body, created_at')
      .like('slug', `${CUSTOMER_SLUG_PREFIX}%`)
      .order('created_at', { ascending: false })
      .limit(500),
  ]);

  const map = new Map<string, CrmCustomerRecord>();
  if (!error && Array.isArray(tableRows)) {
    for (const r of tableRows as Row[]) {
      map.set(String(r.id), {
        id: String(r.id),
        fullName: String(r.full_name || ''),
        companyName: String(r.company_name || ''),
        category: normalizeCustomerCategory(r.category),
        phone: String(r.phone || ''),
        address: String(r.address || ''),
        email: String(r.email || ''),
        notes: String(r.notes || ''),
        createdAt: String(r.created_at || ''),
        updatedAt: String(r.updated_at || r.created_at || ''),
      });
    }
  }
  for (const fb of parseFallbackRows<CrmCustomerRecord>(fallbackRows as Row[])) {
    if (fb.id && !map.has(fb.id)) {
      map.set(fb.id, {
        ...fb,
        category: normalizeCustomerCategory(fb.category),
      });
    }
  }
  return Array.from(map.values());
}

export async function saveCrmCustomer(
  record: CrmCustomerRecord
): Promise<{ ok: boolean; error?: string }> {
  if (!configured()) return { ok: false, error: 'Database belum dikonfigurasi.' };
  const s = await db();
  const nowIso = new Date().toISOString();
  const payload: CrmCustomerRecord = {
    ...record,
    updatedAt: nowIso,
    createdAt: record.createdAt || nowIso,
  };
  const { error } = await s.from('crm_customers').upsert(
    {
      id: payload.id,
      full_name: payload.fullName,
      company_name: payload.companyName,
      category: payload.category,
      phone: payload.phone,
      address: payload.address,
      email: payload.email,
      notes: payload.notes,
      updated_at: payload.updatedAt,
    },
    { onConflict: 'id' }
  );
  if (!error) {
    await deleteContentFallback(`${CUSTOMER_SLUG_PREFIX}${payload.id}`);
    return { ok: true };
  }
  return upsertContentFallback(
    `${CUSTOMER_SLUG_PREFIX}${payload.id}`,
    `Pelanggan ${payload.fullName}`,
    payload
  );
}

export async function deleteCrmCustomer(id: string): Promise<{ ok: boolean }> {
  if (!configured()) return { ok: false };
  const s = await db();
  await Promise.all([
    s.from('crm_customers').delete().eq('id', id),
    deleteContentFallback(`${CUSTOMER_SLUG_PREFIX}${id}`),
  ]);
  return { ok: true };
}

// =============================
// 6. ONE-TIME LEGACY FLEET CLEANUP (KEEP ONLY 4 OFFICIAL UNITS)
// =============================
const LEGACY_FLEET_SLUGS = [
  'toyota-hiace-premio-executive-12',
  'toyota-alphard-hev-executive',
  'toyota-hiace-premio-luxury-vip',
  'toyota-alphard-pearl-vip',
  'hiace',
];

const OFFICIAL_FLEET_ROWS = [
  {
    slug: 'hiace-premio',
    name: 'Hiace Premio',
    capacity: 14,
    active: true,
    description:
      'Toyota Hiace Premio dengan pilihan konfigurasi 9 Seat VIP & 14 Seat yang lega dan nyaman untuk rombongan eksekutif, keluarga, maupun perjalanan wisata.',
    image_url: '/images/hiace-premio-vip.jpg',
  },
  {
    slug: 'alphard-vellfire',
    name: 'Alphard / Vellfire',
    capacity: 6,
    active: true,
    description:
      'Toyota Alphard & Vellfire kelas satu dengan kursi Ottoman kulit premium, kabin ultra-senyap, dan privasi penuh.',
    image_url: '/images/alphard-executive.jpg',
  },
  {
    slug: 'innova-reborn-zenix',
    name: 'Innova Reborn / Zenix',
    capacity: 7,
    active: true,
    description:
      'Toyota Kijang Innova Reborn & Zenix Hybrid serbaguna yang tangguh dan nyaman untuk dinas, bandara, dan keluarga.',
    image_url: '/images/innova-zenix-vip.jpg',
  },
  {
    slug: 'mercedes-benz',
    name: 'Mercedes-Benz',
    capacity: 4,
    active: true,
    description:
      'Sedan mewah Mercedes-Benz Executive Class untuk tamu VVIP, pimpinan perusahaan, protokoler, dan wedding car.',
    image_url: '/images/mercedes-benz-sclass.jpg',
  },
];

export async function cleanupLegacyFleetRecords(): Promise<void> {
  if (!configured()) return;
  const s = await db();
  const { data: allFleet, error } = await s.from('fleet').select('id, slug, name, capacity');
  if (error || !Array.isArray(allFleet)) return;

  // Ensure Hiace Premio capacity reflects 14 (supports 9 & 14 Seat)
  for (const row of allFleet as Row[]) {
    if (String(row.slug || '').toLowerCase() === 'hiace-premio' && Number(row.capacity) === 12) {
      await s.from('fleet').update({ capacity: 14 }).eq('id', String(row.id));
    }
  }

  const legacyRows = (allFleet as Row[]).filter((f) =>
    LEGACY_FLEET_SLUGS.includes(String(f.slug || '').trim().toLowerCase())
  );
  if (legacyRows.length === 0) return;

  // 1. Ensure the 4 official canonical units exist before remapping foreign keys
  const existingSlugs = new Set((allFleet as Row[]).map((f) => String(f.slug || '').toLowerCase()));
  const missingOfficial = OFFICIAL_FLEET_ROWS.filter((u) => !existingSlugs.has(u.slug));
  if (missingOfficial.length > 0) {
    await s.from('fleet').upsert(missingOfficial, { onConflict: 'slug' });
  }

  const { data: refreshed } = await s.from('fleet').select('id, slug');
  const bySlug = new Map<string, string>();
  for (const r of (refreshed || []) as Row[]) {
    bySlug.set(String(r.slug || '').toLowerCase(), String(r.id));
  }
  const hiaceTargetId = bySlug.get('hiace-premio');
  const alphardTargetId = bySlug.get('alphard-vellfire');

  // 2. Safely remap any historical bookings/slots referencing legacy fleet IDs, then delete legacy fleet rows
  for (const leg of legacyRows) {
    const legId = String(leg.id);
    const legSlug = String(leg.slug || '').toLowerCase();
    const targetId = legSlug.includes('alphard') ? alphardTargetId || hiaceTargetId : hiaceTargetId || alphardTargetId;
    if (targetId && targetId !== legId) {
      await s.from('bookings').update({ fleet_id: targetId }).eq('fleet_id', legId);
      await s.from('slots').update({ fleet_id: targetId }).eq('fleet_id', legId);
    }
    await s.from('fleet').delete().eq('id', legId);
  }
}

// =============================
// 7. ONE-TIME CANONICAL SINGLE ADDON SYNC
// =============================
const SEED_ADDONS_SENTINEL = 'ops-sync-addons-single-v2';

const CANONICAL_ADDONS = [
  {
    id: '30000000-0000-4000-8000-000000000001',
    name: 'Foto, Video, dan Drone',
    description:
      'Satu layanan dokumentasi lengkap bersama tim kreatif profesional (Fotografer, Videografer Cinematik & Pilot Aerial Drone 4K) untuk mengabadikan perjalanan, acara bisnis, maupun wedding Anda.',
    price: 4500000,
    active: true,
  },
];

export async function syncCanonicalAddons(): Promise<void> {
  if (!configured()) return;
  const s = await db();
  const { data: sentinel } = await s
    .from('content')
    .select('id')
    .eq('slug', SEED_ADDONS_SENTINEL)
    .maybeSingle();
  if (sentinel) return;

  const { data: existing, error } = await s.from('addons').select('id, name');
  if (error) return;

  const canonicalIds = new Set(CANONICAL_ADDONS.map((a) => a.id));
  await s.from('addons').upsert(CANONICAL_ADDONS, { onConflict: 'id' });

  for (const row of (existing || []) as Row[]) {
    const rid = String(row.id);
    if (!canonicalIds.has(rid)) {
      await s.from('addons').delete().eq('id', rid);
    }
  }

  await upsertContentFallback(SEED_ADDONS_SENTINEL, 'Sync Single Addon v2', { synced: true });
}

// =============================
// 8. ONE-TIME INITIAL FAQ SEED INTO CONTENT TABLE
// =============================
const SEED_FAQS_SENTINEL = 'ops-seed-faqs-v1';

export async function ensureInitialFaqsSeeded(): Promise<void> {
  if (!configured()) return;
  const s = await db();
  const [{ data: sentinel }, { data: existingFaqs }] = await Promise.all([
    s.from('content').select('id').eq('slug', SEED_FAQS_SENTINEL).maybeSingle(),
    s.from('content').select('id').like('slug', 'faq-%').limit(1),
  ]);
  if (sentinel || (existingFaqs && existingFaqs.length > 0)) return;

  const rows = showcaseFaqs.map((item, idx) => ({
    slug: `faq-seed-${String(idx + 1).padStart(2, '0')}`,
    title: `${item.category || 'Umum'} | ${item.q}`,
    body: item.a,
    published: true,
  }));
  await s.from('content').upsert(rows, { onConflict: 'slug' });
  await upsertContentFallback(SEED_FAQS_SENTINEL, 'Seed FAQs v1', { seeded: true });
}

// =============================
// 9. ONE-TIME INITIAL PROMOS SEED INTO CONTENT TABLE
// =============================
const SEED_PROMOS_SENTINEL = 'ops-seed-promos-v1';

export async function ensureInitialPromosSeeded(): Promise<void> {
  if (!configured()) return;
  try {
    const s = await db();
    const [{ data: sentinel }, { data: existing }] = await Promise.all([
      s.from('content').select('id').eq('slug', SEED_PROMOS_SENTINEL).maybeSingle(),
      s.from('content').select('id').like('slug', 'promo-%').limit(1),
    ]);
    if (sentinel || (existing && existing.length > 0)) return;

    const rows = DEFAULT_PROMOS.map((p) => ({
      slug: p.slug,
      title: p.title,
      image_url: p.imageUrl,
      published: p.active,
      body: serializePromoBody(p),
    }));
    await s.from('content').upsert(rows, { onConflict: 'slug' });
    await upsertContentFallback(SEED_PROMOS_SENTINEL, 'Seed Promos v1', { seeded: true });
  } catch {
    // non-fatal on read-only / preview environments
  }
}

// =============================
// 10. ONE-TIME OFFICIAL FLEET VISUAL SYNC (MERCEDES & INNOVA BEST ANGLE)
// =============================
const SEED_MERCEDES_VISUAL_SENTINEL = 'ops-sync-catalog-visuals-v2';

export async function syncOfficialMercedesVisual(): Promise<void> {
  if (!configured()) return;
  try {
    const s = await db();
    const { data: sentinel } = await s
      .from('content')
      .select('id')
      .eq('slug', SEED_MERCEDES_VISUAL_SENTINEL)
      .maybeSingle();
    if (sentinel) return;

    const { data: rows } = await s.from('fleet').select('id, slug, name');
    for (const r of (rows || []) as Row[]) {
      const hay = `${r.slug || ''} ${r.name || ''}`.toLowerCase();
      if (hay.includes('mercedes') || hay.includes('marcedes') || hay.includes('benz') || hay.includes('mercy')) {
        await s
          .from('fleet')
          .update({ image_url: '/images/mercedes-benz-sclass.jpg' })
          .eq('id', String(r.id));
      } else if (hay.includes('innova') || hay.includes('reborn') || hay.includes('zenix')) {
        await s
          .from('fleet')
          .update({ image_url: '/images/innova-zenix-vip.jpg' })
          .eq('id', String(r.id));
      }
    }
    await upsertContentFallback(SEED_MERCEDES_VISUAL_SENTINEL, 'Sync Official Catalog Visuals v2', {
      synced: true,
    });
  } catch {
    // non-fatal
  }
}
