import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidIndonesianWa,
  isValidOptionalEmail,
  normalizeIndonesianWa,
  resolveAdminWa,
  formatDateIndo,
  buildPriceInquiryUrl,
} from '../lib/whatsapp.ts';
import { checkRateLimit, getClientIp, resetRateLimitStore } from '../lib/rate-limit.ts';
import {
  buildFinancialLedger,
  evaluateSimStatus,
  findDispatchConflicts,
} from '../lib/ops-types.ts';
import {
  buildUnifiedCustomerDatabase,
  makeCustomerDedupKey,
} from '../lib/customers-crm.ts';
import {
  buildR2RBillingLedger,
  computeR2RDueDate,
  evaluateR2RBillStatus,
} from '../lib/r2r.ts';

test('Validasi dan normalisasi nomor WhatsApp Indonesia', () => {
  assert.equal(isValidIndonesianWa('081242099798'), true);
  assert.equal(isValidIndonesianWa('+62 812-4209-9798'), true);
  assert.equal(isValidIndonesianWa('6281242099798'), true);
  assert.equal(isValidIndonesianWa('0215551234'), false);
  assert.equal(isValidIndonesianWa('12345'), false);

  assert.equal(normalizeIndonesianWa('0812-4209-9798'), '6281242099798');
  assert.equal(normalizeIndonesianWa('+62 812 4209 9798'), '6281242099798');
  assert.equal(resolveAdminWa('081212345678'), '6281212345678');
});

test('Validasi email opsional dan format tanggal Indonesia', () => {
  assert.equal(isValidOptionalEmail(''), true);
  assert.equal(isValidOptionalEmail('user@hifara.id'), true);
  assert.equal(isValidOptionalEmail('invalid-email'), false);
  assert.equal(formatDateIndo('2026-12-22'), '22 Desember 2026');

  const url = buildPriceInquiryUrl('081242099798', 'Toyota Alphard HEV');
  assert.match(url, /^https:\/\/wa\.me\/6281242099798\?text=/);
  assert.match(decodeURIComponent(url), /Toyota Alphard HEV/);
});

test('Rate limiter membatasi request sesuai kuota dan reset setelah window habis', () => {
  resetRateLimitStore();
  const t0 = 1_700_000_000_000;
  const r1 = checkRateLimit('test:ip1', { limit: 2, windowMs: 60_000, now: t0 });
  const r2 = checkRateLimit('test:ip1', { limit: 2, windowMs: 60_000, now: t0 + 1000 });
  const r3 = checkRateLimit('test:ip1', { limit: 2, windowMs: 60_000, now: t0 + 2000 });
  const r4 = checkRateLimit('test:ip1', { limit: 2, windowMs: 60_000, now: t0 + 61_000 });

  assert.equal(r1.allowed, true);
  assert.equal(r1.remaining, 1);
  assert.equal(r2.allowed, true);
  assert.equal(r2.remaining, 0);
  assert.equal(r3.allowed, false);
  assert.ok(r3.retryAfterSeconds > 0);
  assert.equal(r4.allowed, true);
  assert.equal(r4.remaining, 1);
});

test('getClientIp mengekstrak IP pertama dari x-forwarded-for', () => {
  const req = new Request('https://hifara.id/api/places', {
    headers: { 'x-forwarded-for': '203.0.113.10, 10.0.0.1' },
  });
  assert.equal(getClientIp(req), '203.0.113.10');
});

test('evaluateSimStatus mendeteksi status SIM aktif, segera habis, dan tidak aktif', () => {
  const active = evaluateSimStatus('2027-06-01', '2026-12-23');
  assert.equal(active.status, 'aktif');
  assert.equal(active.isActive, true);

  const soon = evaluateSimStatus('2027-01-10', '2026-12-23');
  assert.equal(soon.status, 'segera_habis');
  assert.equal(soon.isActive, true);

  const expired = evaluateSimStatus('2026-12-01', '2026-12-23');
  assert.equal(expired.status, 'tidak_aktif');
  assert.equal(expired.isActive, false);
});

test('buildFinancialLedger menggabungkan pemasukan, upah driver dibayar, dan pengeluaran BBM', () => {
  const ledger = buildFinancialLedger({
    incomes: [
      {
        id: '1',
        date: '2026-12-22',
        detail: 'Pembayaran HFR-XII-26-001',
        recipient: 'Edi Rachmat',
        amount: 5000000,
        statusLabel: 'Lunas',
      },
    ],
    driverWages: [
      {
        id: 'w1',
        driverId: 'd1',
        driverName: 'Budi Santoso',
        vehicleName: 'Hiace Premio',
        bookingCode: 'HFR-1',
        startDate: '2026-12-20',
        endDate: '2026-12-22',
        days: 3,
        ratePerDay: 250000,
        totalAmount: 750000,
        paymentStatus: 'sudah_dibayar',
        paidAt: '2026-12-22T10:00:00Z',
        proofUrl: '',
        notes: '',
        createdAt: '2026-12-22T10:00:00Z',
      },
    ],
    fuelExpenses: [
      {
        id: 'f1',
        date: '2026-12-21',
        driverId: 'd1',
        driverName: 'Budi Santoso',
        vehicleName: 'Hiace Premio',
        bookingCode: 'HFR-1',
        amount: 350000,
        paymentStatus: 'terbayar',
        completionStatus: 'belum_selesai',
        receiptUrl: '',
        receiptUploadedAt: null,
        notes: 'Isi BBM awal',
        createdAt: '2026-12-21T08:00:00Z',
      },
    ],
  });

  assert.equal(ledger.length, 3);
  const totalIn = ledger.reduce((s, x) => s + x.income, 0);
  const totalOut = ledger.reduce((s, x) => s + x.expense, 0);
  assert.equal(totalIn, 5000000);
  assert.equal(totalOut, 1100000);
});

test('findDispatchConflicts mendeteksi bentrok driver dan nomor plat pada tanggal beririsan', () => {
  const conflicts = findDispatchConflicts(
    'HFR-NEW',
    '2026-12-24',
    '2026-12-26',
    [
      {
        id: 'u1',
        vehicleName: 'Hiace Premio',
        plateNumber: 'BK 1688 HF',
        driverId: 'd1',
        driverName: 'Budi Santoso',
        driverPhone: '081234567890',
        ratePerDay: 250000,
      },
    ],
    [
      {
        code: 'HFR-ACTIVE',
        startDate: '2026-12-23',
        endDate: '2026-12-25',
        status: 'berlangsung',
        units: [
          {
            id: 'u1',
            vehicleName: 'Hiace Premio',
            plateNumber: 'BK 1688 HF',
            driverId: 'd1',
            driverName: 'Budi Santoso',
            driverPhone: '081234567890',
            ratePerDay: 250000,
          },
        ],
      },
      {
        code: 'HFR-DONE',
        startDate: '2026-12-24',
        endDate: '2026-12-26',
        status: 'selesai',
        units: [
          {
            id: 'u2',
            vehicleName: 'Hiace Premio',
            plateNumber: 'BK 1688 HF',
            driverId: 'd1',
            driverName: 'Budi Santoso',
            driverPhone: '081234567890',
            ratePerDay: 250000,
          },
        ],
      },
    ]
  );

  assert.equal(conflicts.length, 2);
  assert.ok(conflicts.some((c) => c.includes('Budi Santoso') && c.includes('HFR-ACTIVE')));
  assert.ok(conflicts.some((c) => c.includes('BK 1688 HF') && c.includes('HFR-ACTIVE')));
});

test('buildUnifiedCustomerDatabase menggabungkan nama & nomor HP sama serta membedakan Pribadi, Perusahaan, dan Mitra R2R', () => {
  assert.equal(
    makeCustomerDedupKey('Syahril', '0812-4209-9798'),
    makeCustomerDedupKey('  syahril ', '+62 812 4209 9798')
  );

  const list = buildUnifiedCustomerDatabase({
    manualCustomers: [
      {
        id: 'c1',
        fullName: 'Andi Mitra',
        companyName: 'CV Trans Jaya R2R',
        category: 'Mitra R2R',
        phone: '081311112222',
        address: 'Jl. Ringroad Medan',
        email: 'andi@transjaya.id',
        notes: 'Mitra R2R tetap',
        createdAt: '2026-12-20T00:00:00Z',
      },
    ],
    profiles: [
      {
        name: 'Syahril',
        phone: '081242099798',
        email: 'syahril@mail.com',
        created_at: '2026-12-10T00:00:00Z',
      },
    ],
    requests: [
      {
        code: 'HFR-101',
        customer_name: 'syahril',
        customer_phone: '+62 812 4209 9798',
        customer_email: 'syahril@mail.com',
        pickup_location: 'Bandara Kualanamu',
        customer_notes: 'Kebutuhan Pribadi',
        created_at: '2026-12-22T00:00:00Z',
      },
      {
        code: 'HFR-102',
        customer_name: 'Rina Corp',
        customer_phone: '085299998888',
        customer_email: 'rina@ptmaju.co.id',
        pickup_location: 'Jl. Sudirman Medan',
        customer_notes: 'Kebutuhan Perusahaan | Nama Bisnis: PT Maju Sejahtera',
        created_at: '2026-12-23T00:00:00Z',
      },
    ],
    bookings: [
      {
        code: 'HFR-103',
        guest_name: 'Syahril',
        guest_phone: '081242099798',
        pickup: 'Medan Johor',
        total: 2500000,
        created_at: '2026-12-23T00:00:00Z',
      },
    ],
    invoices: {},
  });

  // Total 3 unique customers (Syahril merged across profile + request + booking!)
  assert.equal(list.length, 3);
  const syahril = list.find((c) => c.fullName.toLowerCase() === 'syahril');
  assert.ok(syahril);
  assert.equal(syahril.totalOrders, 2);
  assert.equal(syahril.hasUserAccount, true);
  assert.equal(syahril.address, 'Medan Johor');

  const rina = list.find((c) => c.fullName === 'Rina Corp');
  assert.ok(rina);
  assert.equal(rina.category, 'Perusahaan');
  assert.equal(rina.hasUserAccount, false);

  const andi = list.find((c) => c.fullName === 'Andi Mitra');
  assert.ok(andi);
  assert.equal(andi.category, 'Mitra R2R');
  assert.equal(andi.hasUserAccount, false);
});

test('Kemitraan R2R menghitung due date, status pending/menunggu_validasi/paid/overdue, dan ringkasan utang mitra', () => {
  assert.equal(computeR2RDueDate('2026-12-20T10:00:00+07:00', 7), '2026-12-27');
  assert.equal(
    evaluateR2RBillStatus({
      totalDue: 2000000,
      paidValidated: 2000000,
      hasPendingValidation: false,
      dueDate: '2026-12-25',
      todayYmd: '2026-12-30',
    }),
    'paid'
  );
  assert.equal(
    evaluateR2RBillStatus({
      totalDue: 2000000,
      paidValidated: 0,
      hasPendingValidation: true,
      dueDate: '2026-12-25',
      todayYmd: '2026-12-30',
    }),
    'menunggu_validasi'
  );
  assert.equal(
    evaluateR2RBillStatus({
      totalDue: 2000000,
      paidValidated: 500000,
      hasPendingValidation: false,
      dueDate: '2026-12-25',
      todayYmd: '2026-12-30',
    }),
    'overdue'
  );
  assert.equal(
    evaluateR2RBillStatus({
      totalDue: 2000000,
      paidValidated: 0,
      hasPendingValidation: false,
      dueDate: '2027-01-05',
      todayYmd: '2026-12-30',
    }),
    'pending'
  );

  const partner = {
    id: 'r2r-1',
    userId: 'u-partner-1',
    picName: 'Rizal',
    picPosition: 'Owner',
    picPhone: '081211112222',
    picEmail: 'rizal@nusantaratrans.id',
    ktpUrl: '',
    companyName: 'CV Nusantara Trans',
    businessType: 'CV',
    officeAddress: 'Jl. Gatot Subroto No. 10',
    city: 'Medan',
    notes: '',
    status: 'approved',
    paymentTermDays: 7,
    approvalNote: '',
    createdAt: '2026-12-01T00:00:00Z',
  };

  const { items, summary } = buildR2RBillingLedger({
    partners: [partner],
    bookings: [
      {
        id: 'b-1',
        code: 'HFR-R2R-01',
        customer_id: 'u-partner-1',
        partner_id: 'r2r-1',
        due_date: '2026-12-20',
        start_at: '2026-12-12T08:00:00+07:00',
        end_at: '2026-12-13T20:00:00+07:00',
        total: 3000000,
        status: 'selesai',
        snapshot: { fleet: 'Alphard / Vellfire', package: 'Executive' },
      },
      {
        id: 'b-2',
        code: 'HFR-R2R-02',
        customer_id: 'u-partner-1',
        partner_id: 'r2r-1',
        due_date: '2026-12-22',
        start_at: '2026-12-15T08:00:00+07:00',
        end_at: '2026-12-15T20:00:00+07:00',
        total: 2500000,
        status: 'berlangsung',
        snapshot: { fleet: 'Hiace Premio', package: 'VIP' },
      },
      {
        id: 'b-3',
        code: 'HFR-R2R-03',
        customer_id: 'u-partner-1',
        partner_id: 'r2r-1',
        due_date: '2027-01-10',
        start_at: '2027-01-02T08:00:00+07:00',
        end_at: '2027-01-03T20:00:00+07:00',
        total: 1800000,
        status: 'terkonfirmasi',
        snapshot: { fleet: 'Innova Reborn / Zenix', package: 'Reguler' },
      },
    ],
    payments: [
      {
        id: 'p-1',
        partnerId: 'r2r-1',
        userId: 'u-partner-1',
        bookingId: 'b-1',
        bookingCode: 'HFR-R2R-01',
        amount: 3000000,
        proofUrl: 'https://example.com/proof-1.jpg',
        paymentDate: '2026-12-18',
        note: 'Lunas BCA',
        status: 'paid',
        validationNote: '',
        createdAt: '2026-12-18T10:00:00Z',
      },
    ],
    invoices: {},
    todayYmd: '2026-12-31',
  });

  assert.equal(items.length, 3);
  assert.equal(items[0].bookingCode, 'HFR-R2R-02'); // overdue sorted first
  assert.equal(items[0].billStatus, 'overdue');
  assert.equal(summary.activeUnitsCount, 2);
  assert.equal(summary.totalTripsCount, 3);
  assert.equal(summary.paidAmount, 3000000);
  assert.equal(summary.overdueCount, 1);
  assert.equal(summary.overdueAmount, 2500000);
  assert.equal(summary.outstandingAmount, 4300000);
});
