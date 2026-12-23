export type DriverRecord = {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  photoUrl: string;
  ktpUrl: string;
  simUrl: string;
  simExpiresAt: string; // YYYY-MM-DD
  notes: string;
  createdAt: string;
};

export type DriverWageRecord = {
  id: string;
  driverId: string;
  driverName: string;
  vehicleName: string;
  bookingCode: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  days: number;
  ratePerDay: number;
  totalAmount: number;
  paymentStatus: 'belum_dibayar' | 'sudah_dibayar';
  paidAt: string | null;
  proofUrl: string;
  notes: string;
  createdAt: string;
};

export type FuelExpenseRecord = {
  id: string;
  date: string; // YYYY-MM-DD
  driverId: string;
  driverName: string;
  vehicleName: string;
  bookingCode: string;
  amount: number;
  paymentStatus: 'terbayar';
  completionStatus: 'belum_selesai' | 'selesai';
  receiptUrl: string;
  receiptUploadedAt: string | null;
  notes: string;
  createdAt: string;
};

export type SimStatusEvaluation = {
  status: 'aktif' | 'segera_habis' | 'tidak_aktif';
  isActive: boolean;
  label: string;
  badgeText: string;
  daysRemaining: number | null;
};

export function evaluateSimStatus(
  simExpiresAt?: string | null,
  todayYmd?: string
): SimStatusEvaluation {
  const raw = String(simExpiresAt || '').trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(raw);
  if (!match) {
    return {
      status: 'tidak_aktif',
      isActive: false,
      label: 'Sudah Tidak Aktif',
      badgeText: 'Tanggal SIM belum diisi',
      daysRemaining: null,
    };
  }
  const today =
    todayYmd || new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
  const expMs = new Date(`${match[1]}-${match[2]}-${match[3]}T00:00:00+07:00`).getTime();
  const todayMs = new Date(`${today}T00:00:00+07:00`).getTime();
  const daysRemaining = Math.round((expMs - todayMs) / 86400000);

  if (daysRemaining < 0) {
    return {
      status: 'tidak_aktif',
      isActive: false,
      label: 'Sudah Tidak Aktif',
      badgeText: `Kedaluwarsa ${Math.abs(daysRemaining)} hari lalu`,
      daysRemaining,
    };
  }
  if (daysRemaining <= 30) {
    return {
      status: 'segera_habis',
      isActive: true,
      label: 'Aktif (Segera Habis)',
      badgeText: daysRemaining === 0 ? 'Berakhir hari ini!' : `Sisa ${daysRemaining} hari`,
      daysRemaining,
    };
  }
  return {
    status: 'aktif',
    isActive: true,
    label: 'Aktif',
    badgeText: `Aktif (${daysRemaining} hari lagi)`,
    daysRemaining,
  };
}

export type FinanceLedgerEntry = {
  id: string;
  date: string; // YYYY-MM-DD
  detail: string;
  recipient: string;
  expense: number;
  income: number;
  category: 'Pemasukan Sewa' | 'Upah Driver' | 'Pengeluaran BBM';
  statusLabel: string;
  referenceCode?: string;
};

export type FinanceIncomeInput = {
  id: string;
  date: string;
  detail: string;
  recipient: string;
  amount: number;
  statusLabel: string;
  referenceCode?: string;
};

export function buildFinancialLedger({
  incomes,
  driverWages,
  fuelExpenses,
}: {
  incomes: FinanceIncomeInput[];
  driverWages: DriverWageRecord[];
  fuelExpenses: FuelExpenseRecord[];
}): FinanceLedgerEntry[] {
  const entries: FinanceLedgerEntry[] = [];

  for (const inc of incomes) {
    if (inc.amount <= 0) continue;
    entries.push({
      id: `inc-${inc.id}`,
      date: inc.date,
      detail: inc.detail,
      recipient: inc.recipient,
      expense: 0,
      income: Math.round(inc.amount),
      category: 'Pemasukan Sewa',
      statusLabel: inc.statusLabel,
      referenceCode: inc.referenceCode,
    });
  }

  for (const w of driverWages) {
    if (w.paymentStatus !== 'sudah_dibayar' || w.totalAmount <= 0) continue;
    const payDate = w.paidAt ? w.paidAt.slice(0, 10) : w.endDate || w.startDate;
    entries.push({
      id: `wage-${w.id}`,
      date: payDate,
      detail: `Upah Driver — ${w.vehicleName} (${w.days} hari)${w.bookingCode ? ` · ${w.bookingCode}` : ''}`,
      recipient: w.driverName,
      expense: Math.round(w.totalAmount),
      income: 0,
      category: 'Upah Driver',
      statusLabel: 'Dibayar',
      referenceCode: w.bookingCode || undefined,
    });
  }

  for (const f of fuelExpenses) {
    if (f.amount <= 0) continue;
    entries.push({
      id: `fuel-${f.id}`,
      date: f.date,
      detail: `Pengeluaran BBM — ${f.vehicleName}${f.notes ? ` (${f.notes})` : ''}`,
      recipient: f.driverName,
      expense: Math.round(f.amount),
      income: 0,
      category: 'Pengeluaran BBM',
      statusLabel: f.completionStatus === 'selesai' ? 'Terbayar · Selesai' : 'Terbayar · Belum Selesai',
      referenceCode: f.bookingCode || undefined,
    });
  }

  entries.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  return entries;
}

// =============================
// SERVICE MONITORING / DISPATCH
// =============================
export type ServiceMonitoringStatus =
  | 'menunggu_penugasan'
  | 'siap_jalan'
  | 'penjemputan'
  | 'berlangsung'
  | 'selesai'
  | 'dibatalkan';

export type ServiceDispatchUnit = {
  id: string;
  vehicleName: string;
  plateNumber: string;
  driverId: string;
  driverName: string;
  driverPhone: string;
  ratePerDay: number;
};

export type ServiceDispatchRecord = {
  code: string;
  status: ServiceMonitoringStatus;
  units: ServiceDispatchUnit[];
  pickupTime: string;
  notes: string;
  startedAt: string | null;
  completedAt: string | null;
  updatedAt: string;
  createdAt: string;
};

export const SERVICE_STATUS_STEPS: Array<{
  key: ServiceMonitoringStatus;
  label: string;
  shortLabel: string;
  tone: 'gold' | 'sky' | 'indigo' | 'emerald' | 'rose';
}> = [
  { key: 'menunggu_penugasan', label: 'Menunggu Penugasan', shortLabel: 'Menunggu', tone: 'gold' },
  { key: 'siap_jalan', label: 'Siap Jalan', shortLabel: 'Siap Jalan', tone: 'sky' },
  { key: 'penjemputan', label: 'Penjemputan (OTW)', shortLabel: 'Jemput', tone: 'indigo' },
  { key: 'berlangsung', label: 'Sedang Berlangsung', shortLabel: 'Berlangsung', tone: 'emerald' },
  { key: 'selesai', label: 'Selesai Layanan', shortLabel: 'Selesai', tone: 'emerald' },
];

export function serviceStatusLabel(st: ServiceMonitoringStatus): string {
  if (st === 'dibatalkan') return 'Reschedule / Batal';
  return SERVICE_STATUS_STEPS.find((x) => x.key === st)?.label || 'Menunggu Penugasan';
}

export function nextServiceStatus(st: ServiceMonitoringStatus): ServiceMonitoringStatus | null {
  if (st === 'menunggu_penugasan') return 'siap_jalan';
  if (st === 'siap_jalan') return 'penjemputan';
  if (st === 'penjemputan') return 'berlangsung';
  if (st === 'berlangsung') return 'selesai';
  return null;
}

export type ActiveTripWindow = {
  code: string;
  startDate: string;
  endDate: string;
  status: ServiceMonitoringStatus;
  units: ServiceDispatchUnit[];
};

export function findDispatchConflicts(
  currentCode: string,
  startDate: string,
  endDate: string,
  candidateUnits: ServiceDispatchUnit[],
  otherTrips: ActiveTripWindow[]
): string[] {
  if (!startDate || !endDate) return [];
  const activeStatuses: ServiceMonitoringStatus[] = ['siap_jalan', 'penjemputan', 'berlangsung'];
  const warnings: string[] = [];

  for (const trip of otherTrips) {
    if (trip.code === currentCode) continue;
    if (!activeStatuses.includes(trip.status)) continue;
    if (!trip.startDate || !trip.endDate) continue;
    const overlaps = startDate <= trip.endDate && endDate >= trip.startDate;
    if (!overlaps) continue;

    for (const cu of candidateUnits) {
      const cDriver = cu.driverName.trim().toLowerCase();
      const cPlate = cu.plateNumber.trim().toUpperCase().replace(/\s+/g, '');
      for (const ou of trip.units) {
        const oDriver = ou.driverName.trim().toLowerCase();
        const oPlate = ou.plateNumber.trim().toUpperCase().replace(/\s+/g, '');
        if (cDriver && oDriver && cDriver === oDriver) {
          warnings.push(
            `Driver ${cu.driverName} sedang bertugas di pesanan ${trip.code} (${trip.startDate} s/d ${trip.endDate}).`
          );
        }
        if (cPlate && oPlate && cPlate === oPlate) {
          warnings.push(
            `Unit berplat ${cu.plateNumber} sedang digunakan pada pesanan ${trip.code} (${trip.startDate} s/d ${trip.endDate}).`
          );
        }
      }
    }
  }
  return Array.from(new Set(warnings));
}
