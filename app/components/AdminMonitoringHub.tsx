'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import CurrencyInput from './CurrencyInput';
import ModernDatePicker from './ModernDatePicker';
import ModernFileUploadField from './ModernFileUploadField';
import WhatsAppIcon from './WhatsAppIcon';
import {
  SERVICE_STATUS_STEPS,
  evaluateSimStatus,
  findDispatchConflicts,
  nextServiceStatus,
  serviceStatusLabel,
  type ActiveTripWindow,
  type DriverRecord,
  type DriverWageRecord,
  type FuelExpenseRecord,
  type ServiceDispatchRecord,
  type ServiceDispatchUnit,
  type ServiceMonitoringStatus,
} from '../../lib/ops-types';
import {
  INVOICE_COMPANY,
  OFFICIAL_FLEET_NAMES,
  formatInvoiceDateShort,
  formatInvoiceRp,
} from '../../lib/invoice';
import { normalizeIndonesianWa } from '../../lib/whatsapp';

export type MonitoringOrderItem = {
  code: string;
  sourceType: 'booking' | 'request';
  sourceId: string;
  invoiceNumber: string;
  customerName: string;
  businessName: string;
  customerPhone: string;
  rentalType: string;
  orderedUnits: string[];
  unitSummary: string;
  pickupLocation: string;
  destination: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  days: number;
  pickupTime: string;
  grandTotal: number;
  paidAmount: number;
  remaining: number;
  paymentStatus: 'MENUNGGU PEMBAYARAN' | 'DP DITERIMA' | 'LUNAS';
  isReadyForDispatch: boolean;
  dispatch: ServiceDispatchRecord | null;
};

function SubmitBtn({
  label,
  pendingLabel = 'Menyimpan…',
  className = 'btn gold btn-shine btn-sm',
}: {
  label: string;
  pendingLabel?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  );
}

const STEP_INDEX: Record<ServiceMonitoringStatus, number> = {
  menunggu_penugasan: 0,
  siap_jalan: 1,
  penjemputan: 2,
  berlangsung: 3,
  selesai: 4,
  dibatalkan: -1,
};

function statusToneClass(st: ServiceMonitoringStatus) {
  if (st === 'menunggu_penugasan') return 'is-gold';
  if (st === 'siap_jalan') return 'is-sky';
  if (st === 'penjemputan') return 'is-sky';
  if (st === 'berlangsung') return 'is-emerald';
  if (st === 'selesai') return 'is-emerald';
  return 'is-rose';
}

function getInitials(name: string) {
  return (
    String(name || 'DR')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'DR'
  );
}

function resolveVehicleThumb(
  name: string,
  catalog?: Array<{ name: string; image: string; capacity?: number }>
): string {
  const clean = String(name || '').trim().toLowerCase();
  if (catalog?.length) {
    const exact = catalog.find((c) => c.name.toLowerCase() === clean && c.image);
    if (exact) return exact.image;
  }
  if (clean.includes('hiace') || clean.includes('premio')) return '/images/hiace-premio-vip.jpg';
  if (clean.includes('alphard') || clean.includes('vellfire') || clean.includes('villfier')) {
    return '/images/alphard-executive.jpg';
  }
  if (clean.includes('innova') || clean.includes('reborn') || clean.includes('zenix')) {
    return '/images/innova-reborn-zenix.jpg';
  }
  if (clean.includes('mercedes') || clean.includes('marcedes') || clean.includes('benz') || clean.includes('mercy')) {
    return '/images/mercedes-benz-sclass.jpg';
  }
  return '/images/alphard-executive.jpg';
}

export default function AdminMonitoringHub({
  orders,
  drivers,
  wages,
  fuelExpenses,
  fleetNames,
  fleetCatalog = [],
  action,
}: {
  orders: MonitoringOrderItem[];
  drivers: DriverRecord[];
  wages: DriverWageRecord[];
  fuelExpenses: FuelExpenseRecord[];
  fleetNames: string[];
  fleetCatalog?: Array<{ name: string; image: string; capacity?: number }>;
  action: (formData: FormData) => void | Promise<void>;
}) {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
  const unitOptions = useMemo(() => {
    const set = new Set<string>([...OFFICIAL_FLEET_NAMES, ...fleetNames]);
    return Array.from(set).filter(Boolean);
  }, [fleetNames]);

  const [tab, setTab] = useState<
    'active_queue' | 'menunggu_penugasan' | 'siap_jalan' | 'berlangsung' | 'selesai' | 'unpaid'
  >('active_queue');
  const [query, setQuery] = useState('');

  // Modal 1: Assign Units & Drivers
  const [assignOrder, setAssignOrder] = useState<MonitoringOrderItem | null>(null);
  const [draftUnits, setDraftUnits] = useState<ServiceDispatchUnit[]>([]);
  const [draftStatus, setDraftStatus] = useState<ServiceMonitoringStatus>('siap_jalan');
  const [draftPickupTime, setDraftPickupTime] = useState('');
  const [draftNotes, setDraftNotes] = useState('');
  const [openDriverMenuIdx, setOpenDriverMenuIdx] = useState<number | null>(null);
  const [editingUnitIdx, setEditingUnitIdx] = useState<number | null>(null);

  // Modal 2: Quick Fuel Expense from Monitoring
  const [fuelOrder, setFuelOrder] = useState<{
    order: MonitoringOrderItem;
    driverId: string;
    driverName: string;
    vehicleName: string;
  } | null>(null);
  const [fuelAmount, setFuelAmount] = useState(300000);

  const activeTripWindows = useMemo<ActiveTripWindow[]>(() => {
    return orders
      .filter((o) => o.dispatch && o.dispatch.units.length > 0)
      .map((o) => ({
        code: o.code,
        startDate: o.startDate,
        endDate: o.endDate,
        status: o.dispatch!.status,
        units: o.dispatch!.units,
      }));
  }, [orders]);

  const driverSimMap = useMemo(() => {
    const m = new Map<string, ReturnType<typeof evaluateSimStatus>>();
    for (const d of drivers) {
      m.set(d.fullName.toLowerCase(), evaluateSimStatus(d.simExpiresAt, today));
    }
    return m;
  }, [drivers, today]);

  const wagesByCode = useMemo(() => {
    const m = new Map<string, DriverWageRecord[]>();
    for (const w of wages) {
      const k = w.bookingCode.trim().toLowerCase();
      if (!k) continue;
      const arr = m.get(k) || [];
      arr.push(w);
      m.set(k, arr);
    }
    return m;
  }, [wages]);

  const fuelByCode = useMemo(() => {
    const m = new Map<string, FuelExpenseRecord[]>();
    for (const f of fuelExpenses) {
      const k = f.bookingCode.trim().toLowerCase();
      if (!k) continue;
      const arr = m.get(k) || [];
      arr.push(f);
      m.set(k, arr);
    }
    return m;
  }, [fuelExpenses]);

  const readyOrders = useMemo(
    () => orders.filter((o) => o.isReadyForDispatch || Boolean(o.dispatch)),
    [orders]
  );
  const unpaidOrders = useMemo(
    () => orders.filter((o) => !o.isReadyForDispatch && !o.dispatch),
    [orders]
  );

  const stats = useMemo(() => {
    let waiting = 0;
    let ready = 0;
    let ongoing = 0;
    let completed = 0;
    let unpaidDone = 0;
    let missingWages = 0;

    for (const o of readyOrders) {
      const st = o.dispatch?.status || 'menunggu_penugasan';
      if (st === 'menunggu_penugasan') waiting += 1;
      else if (st === 'siap_jalan') ready += 1;
      else if (st === 'penjemputan' || st === 'berlangsung') ongoing += 1;
      else if (st === 'selesai') {
        completed += 1;
        if (o.remaining > 0) unpaidDone += 1;
        const assignedDrivers = (o.dispatch?.units || []).filter((u) => u.driverName.trim());
        const existingW = wagesByCode.get(o.code.toLowerCase()) || [];
        const hasMissing = assignedDrivers.some(
          (u) => !existingW.some((w) => w.driverName.toLowerCase() === u.driverName.toLowerCase())
        );
        if (hasMissing) missingWages += 1;
      }
    }
    return { waiting, ready, ongoing, completed, unpaidDone, missingWages };
  }, [readyOrders, wagesByCode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = tab === 'unpaid' ? unpaidOrders : readyOrders;
    return base.filter((o) => {
      const st = o.dispatch?.status || 'menunggu_penugasan';
      if (tab === 'menunggu_penugasan' && st !== 'menunggu_penugasan') return false;
      if (tab === 'siap_jalan' && st !== 'siap_jalan') return false;
      if (tab === 'berlangsung' && st !== 'penjemputan' && st !== 'berlangsung') return false;
      if (tab === 'selesai' && st !== 'selesai') return false;
      if (!q) return true;
      const driverBlob = (o.dispatch?.units || [])
        .map((u) => `${u.driverName} ${u.plateNumber} ${u.vehicleName}`)
        .join(' ');
      return `${o.code} ${o.invoiceNumber} ${o.customerName} ${o.businessName} ${o.unitSummary} ${o.destination} ${driverBlob}`
        .toLowerCase()
        .includes(q);
    });
  }, [tab, query, readyOrders, unpaidOrders]);

  function openAssignModal(order: MonitoringOrderItem) {
    setOpenDriverMenuIdx(null);
    setEditingUnitIdx(null);
    setAssignOrder(order);
    const existing = order.dispatch;
    if (existing && existing.units.length > 0) {
      setDraftUnits(existing.units.map((u) => ({ ...u })));
      setDraftStatus(existing.status);
      setDraftPickupTime(existing.pickupTime || order.pickupTime || '08:00');
      setDraftNotes(existing.notes || '');
    } else {
      const seeded = (order.orderedUnits.length ? order.orderedUnits : [unitOptions[0] || 'Hiace Premio']).map(
        (vName, idx) => ({
          id: `u-${idx + 1}`,
          vehicleName: vName,
          plateNumber: '',
          driverId: '',
          driverName: '',
          driverPhone: '',
          ratePerDay: 250000,
        })
      );
      setDraftUnits(seeded);
      setDraftStatus('siap_jalan');
      setDraftPickupTime(order.pickupTime || '08:00');
      setDraftNotes('');
    }
  }

  function updateDraftUnit(idx: number, patch: Partial<ServiceDispatchUnit>) {
    setDraftUnits((prev) => prev.map((u, i) => (i === idx ? { ...u, ...patch } : u)));
  }

  function addDraftUnit() {
    setDraftUnits((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        vehicleName: unitOptions[0] || 'Hiace Premio',
        plateNumber: '',
        driverId: '',
        driverName: '',
        driverPhone: '',
        ratePerDay: 250000,
      },
    ]);
  }

  function removeDraftUnit(idx: number) {
    setDraftUnits((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
  }

  const draftConflicts = useMemo(() => {
    if (!assignOrder) return [];
    return findDispatchConflicts(
      assignOrder.code,
      assignOrder.startDate,
      assignOrder.endDate,
      draftUnits,
      activeTripWindows
    );
  }, [assignOrder, draftUnits, activeTripWindows]);

  const draftSimWarnings = useMemo(() => {
    const warns: string[] = [];
    for (const u of draftUnits) {
      if (!u.driverName) continue;
      const sim = driverSimMap.get(u.driverName.toLowerCase());
      if (sim && !sim.isActive) {
        warns.push(`SIM ${u.driverName} berstatus SUDAH TIDAK AKTIF (${sim.badgeText}).`);
      } else if (sim && sim.status === 'segera_habis') {
        warns.push(`SIM ${u.driverName} segera habis (${sim.badgeText}).`);
      }
    }
    return Array.from(new Set(warns));
  }, [draftUnits, driverSimMap]);

  function buildDriverWaUrl(order: MonitoringOrderItem, unit: ServiceDispatchUnit) {
    const wa = normalizeIndonesianWa(unit.driverPhone);
    const lines = [
      `Halo *${unit.driverName}*, berikut *SURAT TUGAS PERJALANAN* dari *${INVOICE_COMPANY.name}*:`,
      '',
      `• Kode Pesanan : *${order.code}*`,
      `• Tamu / PIC : *${order.customerName}*${order.businessName ? ` (${order.businessName})` : ''}`,
      `• No. WA Tamu : ${order.customerPhone || '-'}`,
      `• Unit Armada : *${unit.vehicleName}*${unit.plateNumber ? ` (${unit.plateNumber})` : ''}`,
      `• Jadwal Sewa : ${formatInvoiceDateShort(order.startDate)} – ${formatInvoiceDateShort(order.endDate)} (${order.days} hari)`,
      `• Jam Standby / Jemput : ${order.dispatch?.pickupTime || order.pickupTime || 'Sesuai koordinasi'} WIB`,
      `• Lokasi Jemput : ${order.pickupLocation || '-'}`,
      `• Tujuan : ${order.destination || '-'}`,
      ...(order.dispatch?.notes ? [`• Catatan Operasional : ${order.dispatch.notes}`] : []),
      '',
      'Mohon konfirmasi kesiapan & pastikan unit bersih, prima, serta standby 30 menit sebelum jadwal jemput. Terima kasih!',
    ];
    return `${wa ? `https://wa.me/${wa}` : 'https://wa.me/'}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function buildCustomerDispatchWaUrl(order: MonitoringOrderItem) {
    const wa = normalizeIndonesianWa(order.customerPhone);
    const assigned = order.dispatch?.units || [];
    const unitLines = assigned.map(
      (u, idx) =>
        `${idx + 1}. *${u.vehicleName}*${u.plateNumber ? ` (Plat: ${u.plateNumber})` : ''} — Driver: *${
          u.driverName || 'Menyusul'
        }*${u.driverPhone ? ` (${u.driverPhone})` : ''}`
    );
    const lines = [
      `Halo *${order.customerName}*, terima kasih telah mempercayakan perjalanan Anda bersama *${INVOICE_COMPANY.name}*.`,
      '',
      `Berikut informasi penugasan unit & driver untuk pesanan *${order.code}*:`,
      ...unitLines,
      '',
      `• Jadwal : ${formatInvoiceDateShort(order.startDate)} – ${formatInvoiceDateShort(order.endDate)}`,
      `• Jam Jemput : ${order.dispatch?.pickupTime || order.pickupTime || 'Sesuai jadwal'} WIB`,
      `• Lokasi Jemput : ${order.pickupLocation || '-'}`,
      `• Tujuan : ${order.destination || '-'}`,
      '',
      'Driver kami akan menghubungi Anda sebelum waktu penjemputan. Selamat menikmati perjalanan bersama HIFARA!',
    ];
    return `${wa ? `https://wa.me/${wa}` : 'https://wa.me/'}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  return (
    <div className="crud-manager inv-board-root">
      {/* ZERO-MISS ATTENTION BANNER */}
      {(stats.waiting > 0 || stats.unpaidDone > 0 || stats.missingWages > 0) && (
        <div className="mon-alert-strip" role="status">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <div className="mon-alert-copy">
            <strong>Pantauan Operasional (Zero-Miss):</strong>{' '}
            {stats.waiting > 0 && (
              <span>{stats.waiting} pesanan sudah DP/Lunas menunggu penugasan unit &amp; driver. </span>
            )}
            {stats.unpaidDone > 0 && (
              <span>{stats.unpaidDone} layanan selesai masih memiliki sisa tagihan belum lunas. </span>
            )}
            {stats.missingWages > 0 && (
              <span>{stats.missingWages} layanan selesai belum dibuatkan slip upah driver.</span>
            )}
          </div>
        </div>
      )}

      {/* 4 HERO MONITORING KPI CARDS */}
      <div className="inv-kpi-grid">
        <div className="inv-kpi-card is-gold">
          <div className="inv-kpi-ico is-gold" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15.5 14" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Perlu Penugasan</span>
            <strong className="inv-kpi-val is-gold">{stats.waiting}</strong>
            <span className="inv-kpi-sub">Sudah DP/Lunas, atur driver</span>
          </div>
        </div>

        <div className="inv-kpi-card is-sky">
          <div className="inv-kpi-ico is-sky" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
              <circle cx="7.5" cy="17.5" r="1.5" />
              <circle cx="16.5" cy="17.5" r="1.5" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Siap Jalan</span>
            <strong className="inv-kpi-val is-sky">{stats.ready}</strong>
            <span className="inv-kpi-sub">Unit &amp; driver sudah ditetapkan</span>
          </div>
        </div>

        <div className="inv-kpi-card is-emerald">
          <div className="inv-kpi-ico is-emerald" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Sedang Berlangsung</span>
            <strong className="inv-kpi-val is-emerald">{stats.ongoing}</strong>
            <span className="inv-kpi-sub">Penjemputan &amp; On Trip aktif</span>
          </div>
        </div>

        <div className="inv-kpi-card is-wallet">
          <div className="inv-kpi-ico is-wallet" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Selesai Layanan</span>
            <strong className="inv-kpi-val is-emerald">{stats.completed}</strong>
            <span className="inv-kpi-sub">Unit kembali &amp; trip tuntas</span>
          </div>
        </div>
      </div>

      {/* FILTER TOOLBAR */}
      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter monitoring layanan">
            {[
              { key: 'active_queue', label: 'Antrean Aktif', count: readyOrders.length },
              { key: 'menunggu_penugasan', label: 'Perlu Penugasan', count: stats.waiting },
              { key: 'siap_jalan', label: 'Siap Jalan', count: stats.ready },
              { key: 'berlangsung', label: 'Berlangsung', count: stats.ongoing },
              { key: 'selesai', label: 'Selesai', count: stats.completed },
              { key: 'unpaid', label: 'Belum DP', count: unpaidOrders.length },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                className={`crud-tab-btn ${tab === t.key ? 'active' : ''}`}
                onClick={() => setTab(t.key as typeof tab)}
              >
                <span>{t.label}</span>
                <span className="inv-tab-count">{t.count}</span>
              </button>
            ))}
          </div>

          <div className="crud-toolbar-right">
            <div className="crud-search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari kode, tamu, driver, plat..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* MONITORING OPERATIONS CARDS */}
      {filtered.length > 0 ? (
        <div className="mon-list">
          {filtered.map((order) => {
            const st: ServiceMonitoringStatus = order.dispatch?.status || 'menunggu_penugasan';
            const stepIdx = STEP_INDEX[st];
            const nextSt = nextServiceStatus(st);
            const assignedUnits = order.dispatch?.units || [];
            const hasDrivers = assignedUnits.some((u) => u.driverName.trim());
            const orderWages = wagesByCode.get(order.code.toLowerCase()) || [];
            const orderFuels = fuelByCode.get(order.code.toLowerCase()) || [];
            const pendingFuels = orderFuels.filter((f) => f.completionStatus !== 'selesai').length;
            const hasUncreatedWage =
              hasDrivers &&
              assignedUnits.some(
                (u) =>
                  u.driverName.trim() &&
                  !orderWages.some((w) => w.driverName.toLowerCase() === u.driverName.toLowerCase())
              );
            const conflicts = findDispatchConflicts(
              order.code,
              order.startDate,
              order.endDate,
              assignedUnits,
              activeTripWindows
            );

            return (
              <article key={order.code} className={`mon-card is-state-${st}`}>
                {/* TOP HEADER: Identity + Status Stepper + Quick Advance */}
                <div className="mon-card-top">
                  <div className="mon-identity">
                    <div className="mon-code-row">
                      <span className="dt-code-badge">{order.code}</span>
                      {order.invoiceNumber && (
                        <span className="inv-date-chip">{order.invoiceNumber}</span>
                      )}
                      <span
                        className={`inv-pay-pill ${
                          order.paymentStatus === 'LUNAS'
                            ? 'is-paid'
                            : order.paymentStatus === 'DP DITERIMA'
                            ? 'is-dp'
                            : 'is-unpaid'
                        }`}
                      >
                        <span className="inv-pay-dot" aria-hidden="true" />
                        {order.paymentStatus}
                      </span>
                    </div>
                    <h3>
                      {order.customerName}
                      {order.businessName ? <small> · {order.businessName}</small> : null}
                    </h3>
                    <div className="mon-sub-meta">
                      <span>{order.customerPhone || 'No. WA belum tercatat'}</span>
                      <span>·</span>
                      <span>{order.rentalType}</span>
                      <span>·</span>
                      <strong>
                        {formatInvoiceDateShort(order.startDate)} – {formatInvoiceDateShort(order.endDate)} ({order.days} hr)
                      </strong>
                      {(order.dispatch?.pickupTime || order.pickupTime) && (
                        <>
                          <span>·</span>
                          <span>Jemput {order.dispatch?.pickupTime || order.pickupTime} WIB</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Quick Status Switcher & Next Step CTA */}
                  <div className="mon-status-controls">
                    <form action={action} className="dt-status-form">
                      <input type="hidden" name="mode" value="update_service_status" />
                      <input type="hidden" name="code" value={order.code} />
                      <input type="hidden" name="back" value="/admin/monitoring" />
                      <div className={`dt-status-select-wrap ${statusToneClass(st)}`}>
                        <span className="dt-status-dot" aria-hidden="true" />
                        <select
                          name="status"
                          value={st}
                          aria-label={`Ubah status layanan ${order.code}`}
                          onChange={(e) => e.currentTarget.form?.requestSubmit()}
                        >
                          {SERVICE_STATUS_STEPS.map((s) => (
                            <option key={s.key} value={s.key}>
                              {s.label}
                            </option>
                          ))}
                          <option value="dibatalkan">Reschedule / Batal</option>
                        </select>
                      </div>
                    </form>

                    {nextSt && (
                      st === 'menunggu_penugasan' && !hasDrivers ? (
                        <button
                          type="button"
                          className="btn gold btn-xs"
                          onClick={() => openAssignModal(order)}
                        >
                          + Atur Unit &amp; Driver
                        </button>
                      ) : (
                        <form action={action} style={{ display: 'inline' }}>
                          <input type="hidden" name="mode" value="update_service_status" />
                          <input type="hidden" name="code" value={order.code} />
                          <input type="hidden" name="status" value={nextSt} />
                          <input type="hidden" name="back" value="/admin/monitoring" />
                          <SubmitBtn
                            label={`Lanjut: ${serviceStatusLabel(nextSt)} →`}
                            pendingLabel="Memperbarui…"
                            className="btn gold btn-xs"
                          />
                        </form>
                      )
                    )}
                  </div>
                </div>

                {/* 5-STEP VISUAL LIFECYCLE BAR */}
                {st !== 'dibatalkan' && (
                  <div className="mon-stepper" aria-label="Tahapan monitoring layanan">
                    {SERVICE_STATUS_STEPS.map((step, i) => {
                      const isDone = i < stepIdx;
                      const isCurrent = i === stepIdx;
                      return (
                        <div
                          key={step.key}
                          className={`mon-step ${isDone ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}`}
                        >
                          <span className="mon-step-dot">{isDone ? '✓' : i + 1}</span>
                          <span className="mon-step-lbl">{step.shortLabel}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* ROUTE & ASSIGNED UNITS GRID */}
                <div className="mon-body-grid">
                  <div className="mon-route-panel">
                    <span className="mon-mini-title">Rute &amp; Pesanan Unit</span>
                    <div className="dt-route-box" style={{ marginTop: 6 }}>
                      <span className="dt-route-line">
                        <i className="dt-route-dot is-from" aria-hidden="true" />
                        <span>Jemput: {order.pickupLocation || 'Sesuai koordinasi'}</span>
                      </span>
                      <span className="dt-route-line">
                        <i className="dt-route-dot is-to" aria-hidden="true" />
                        <span>Tujuan: {order.destination || '—'}</span>
                      </span>
                    </div>
                    <div className="mon-ordered-tag">Armada dipesan: {order.unitSummary}</div>
                    {order.dispatch?.notes && (
                      <div className="mon-note-chip">Catatan: {order.dispatch.notes}</div>
                    )}
                  </div>

                  <div className="mon-units-panel">
                    <div className="mon-units-head">
                      <span className="mon-mini-title">
                        Unit &amp; Driver Bertugas ({assignedUnits.length})
                      </span>
                      <button
                        type="button"
                        className="ops-inline-link"
                        onClick={() => openAssignModal(order)}
                      >
                        {assignedUnits.length > 0 ? 'Ubah Penugasan' : '+ Tetapkan Unit & Driver'}
                      </button>
                    </div>

                    {assignedUnits.length > 0 ? (
                      <div className="mon-unit-chips">
                        {assignedUnits.map((u) => {
                          const sim = u.driverName
                            ? driverSimMap.get(u.driverName.toLowerCase())
                            : undefined;
                          const matchedDrv = drivers.find(
                            (d) => d.id === u.driverId || d.fullName.toLowerCase() === u.driverName.toLowerCase()
                          );
                          const vehThumb = resolveVehicleThumb(u.vehicleName, fleetCatalog);
                          return (
                            <div key={u.id} className="mon-unit-pill">
                              <div className="mon-unit-pill-left">
                                <img
                                  src={vehThumb}
                                  alt={u.vehicleName}
                                  className="mon-unit-car-thumb"
                                />
                                <div className="mon-unit-pill-main">
                                  <strong>
                                    {u.vehicleName}
                                    {u.plateNumber ? (
                                      <span className="mon-plate-tag">{u.plateNumber}</span>
                                    ) : null}
                                  </strong>
                                  <div className="mon-driver-line">
                                    {matchedDrv?.photoUrl ? (
                                      <img
                                        src={matchedDrv.photoUrl}
                                        alt={u.driverName}
                                        className="mon-mini-drv-ava"
                                      />
                                    ) : u.driverName ? (
                                      <span className="mon-mini-drv-fallback" aria-hidden="true">
                                        {getInitials(u.driverName)}
                                      </span>
                                    ) : null}
                                    <span>
                                      <strong>{u.driverName || 'Driver belum dipilih'}</strong>
                                      {u.driverPhone ? ` · ${u.driverPhone}` : ''}
                                    </span>
                                    {sim && !sim.isActive && (
                                      <span className="dt-mini-tag is-rose">SIM Tidak Aktif!</span>
                                    )}
                                    {sim && sim.status === 'segera_habis' && (
                                      <span className="dt-mini-tag is-sky">SIM Segera Habis</span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="mon-unit-pill-actions">
                                {u.driverName && (
                                  <a
                                    href={buildDriverWaUrl(order, u)}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mon-mini-cta is-wa"
                                    title="Kirim Surat Tugas ke WA Driver"
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                                  >
                                    <WhatsAppIcon size={13} />
                                    <span>WA Driver</span>
                                  </a>
                                )}
                                {u.driverName && (
                                  <button
                                    type="button"
                                    className="mon-mini-cta is-bbm"
                                    title="Catat uang BBM untuk penugasan ini"
                                    onClick={() => {
                                      setFuelAmount(300000);
                                      setFuelOrder({
                                        order,
                                        driverId: u.driverId || u.driverName,
                                        driverName: u.driverName,
                                        vehicleName: u.vehicleName,
                                      });
                                    }}
                                  >
                                    + BBM
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="mon-unassigned-box">
                        <span>Belum ada plat unit &amp; driver yang ditetapkan untuk pesanan ini.</span>
                        <button
                          type="button"
                          className="btn gold btn-xs"
                          onClick={() => openAssignModal(order)}
                        >
                          Atur Unit &amp; Driver
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* WARNINGS (Conflicts or Unpaid Balance on Completed Trip) */}
                {(conflicts.length > 0 || (st === 'selesai' && order.remaining > 0)) && (
                  <div className="mon-warnings">
                    {st === 'selesai' && order.remaining > 0 && (
                      <div className="mon-warn-item is-gold">
                        <span>
                          ⚠ Layanan sudah selesai tetapi sisa tagihan{' '}
                          <strong>{formatInvoiceRp(order.remaining)}</strong> belum lunas.
                        </span>
                        <Link href="/admin/pembayaran" className="ops-inline-link">
                          Proses Pelunasan →
                        </Link>
                      </div>
                    )}
                    {conflicts.map((c) => (
                      <div key={c} className="mon-warn-item is-rose">
                        <span>⚠ Bentrok Jadwal: {c}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* CROSS-MODULE INTEGRATION FOOTER */}
                <div className="mon-card-foot">
                  <div className="mon-sync-pills">
                    <Link href="/admin/pembayaran" className="mon-sync-chip">
                      Tagihan:{' '}
                      <strong>
                        {order.remaining > 0
                          ? `Sisa ${formatInvoiceRp(order.remaining)}`
                          : 'Lunas Penuh'}
                      </strong>
                    </Link>

                    <Link href="/admin/kelola-bbm" className="mon-sync-chip">
                      BBM:{' '}
                      <strong>
                        {orderFuels.length === 0
                          ? 'Belum dicatat'
                          : pendingFuels > 0
                          ? `${orderFuels.length} (${pendingFuels} tunggu nota)`
                          : `${orderFuels.length} Nota Selesai`}
                      </strong>
                    </Link>

                    <Link href="/admin/upah-driver" className="mon-sync-chip">
                      Upah Driver:{' '}
                      <strong>
                        {orderWages.length > 0
                          ? `${orderWages.length} Slip Tercatat`
                          : 'Belum dibuat'}
                      </strong>
                    </Link>
                  </div>

                  <div className="mon-foot-actions">
                    {hasUncreatedWage && (
                      <form action={action} style={{ display: 'inline' }}>
                        <input type="hidden" name="mode" value="generate_dispatch_wages" />
                        <input type="hidden" name="code" value={order.code} />
                        <input type="hidden" name="start_date" value={order.startDate} />
                        <input type="hidden" name="end_date" value={order.endDate} />
                        <input type="hidden" name="days" value={order.days} />
                        <input type="hidden" name="back" value="/admin/monitoring" />
                        <SubmitBtn
                          label="+ Buat Slip Upah Driver"
                          pendingLabel="Membuat…"
                          className="btn outline btn-xs"
                        />
                      </form>
                    )}

                    {hasDrivers && order.customerPhone && (
                      <a
                        href={buildCustomerDispatchWaUrl(order)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn light btn-xs"
                      >
                        <WhatsAppIcon size={13} />
                        <span>WA Info Driver → Customer</span>
                      </a>
                    )}

                    <Link href={`/admin/invoice/${order.code}`} className="btn light btn-xs">
                      Invoice
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="blank inv-empty-state">
          <span>
            {tab === 'unpaid'
              ? 'Semua pesanan aktif sudah memiliki pembayaran DP/Lunas atau penugasan.'
              : 'Belum ada pesanan pada kategori monitoring ini. Pesanan otomatis masuk setelah DP/Pelunasan dicatat di menu Pembayaran.'}
          </span>
        </div>
      )}

      {/* MODAL 1: ATUR UNIT & DRIVER (MULTI-UNIT SUPPORT + SMART GUARDS) */}
      {assignOrder && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAssignOrder(null);
          }}
        >
          <div className="modal-card modal-crud-dark pay-manage-modal hfr-modal">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup modal penugasan"
              onClick={() => setAssignOrder(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="hfr-modal-head">
              <div className="hfr-modal-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
                  <circle cx="7.5" cy="17.5" r="1.5" />
                  <circle cx="16.5" cy="17.5" r="1.5" />
                </svg>
              </div>
              <div>
                <span className="eyebrow">Penugasan Unit &amp; Driver · {assignOrder.code}</span>
                <h3>
                  {assignOrder.customerName}
                  {assignOrder.businessName ? ` (${assignOrder.businessName})` : ''}
                </h3>
                <p className="crud-modal-sub" style={{ marginBottom: 0 }}>
                  {formatInvoiceDateShort(assignOrder.startDate)} – {formatInvoiceDateShort(assignOrder.endDate)} ({assignOrder.days} hari) · {assignOrder.destination || 'Sesuai rute'}
                </p>
              </div>
            </div>

            {(draftConflicts.length > 0 || draftSimWarnings.length > 0) && (
              <div className="mon-warnings" style={{ marginBottom: 12 }}>
                {draftSimWarnings.map((w) => (
                  <div key={w} className="mon-warn-item is-gold">
                    <span>⚠ {w}</span>
                  </div>
                ))}
                {draftConflicts.map((c) => (
                  <div key={c} className="mon-warn-item is-rose">
                    <span>⚠ Bentrok: {c}</span>
                  </div>
                ))}
              </div>
            )}

            <form action={action} className="form pay-modal-form hfr-modern-form">
              <input type="hidden" name="mode" value="save_service_dispatch" />
              <input type="hidden" name="code" value={assignOrder.code} />
              <input type="hidden" name="back" value="/admin/monitoring" />
              <input type="hidden" name="units_json" value={JSON.stringify(draftUnits)} />

              <div className="hfr-form-section">
                <div className="mon-units-head">
                  <span className="hfr-form-section-title">01 · Daftar Unit &amp; Driver Bertugas</span>
                  <button type="button" className="ops-inline-link" onClick={addDraftUnit}>
                    + Tambah Unit Tambahan
                  </button>
                </div>

                <div className="mon-draft-list">
                  {draftUnits.map((u, idx) => {
                    const vehThumb = resolveVehicleThumb(u.vehicleName, fleetCatalog);
                    const isFromInvoice = idx < assignOrder.orderedUnits.length;
                    const selectedDrv = drivers.find(
                      (d) => d.id === u.driverId || d.fullName.toLowerCase() === u.driverName.toLowerCase()
                    );
                    const selectedSim = selectedDrv
                      ? evaluateSimStatus(selectedDrv.simExpiresAt, today)
                      : null;
                    const isDrvMenuOpen = openDriverMenuIdx === idx;
                    const isEditingVeh = editingUnitIdx === idx;

                    return (
                      <div key={u.id} className="mon-draft-row">
                        {/* VISUAL VEHICLE BANNER WITH THUMBNAIL */}
                        <div className="mon-veh-banner">
                          <img src={vehThumb} alt={u.vehicleName} className="mon-veh-thumb" />
                          <div className="mon-veh-meta">
                            <div className="mon-veh-badges">
                              <span className="mon-veh-idx">Unit #{idx + 1}</span>
                              {isFromInvoice && (
                                <span className="dt-mini-tag is-gold">Sesuai Invoice</span>
                              )}
                            </div>
                            {isEditingVeh ? (
                              <select
                                value={u.vehicleName}
                                onChange={(e) => {
                                  updateDraftUnit(idx, { vehicleName: e.target.value });
                                  setEditingUnitIdx(null);
                                }}
                                aria-label={`Pilih unit kendaraan ${idx + 1}`}
                                style={{ marginTop: 4, minHeight: 36 }}
                              >
                                {unitOptions.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                                {u.vehicleName && !unitOptions.includes(u.vehicleName) && (
                                  <option value={u.vehicleName}>{u.vehicleName}</option>
                                )}
                              </select>
                            ) : (
                              <strong className="mon-veh-title">{u.vehicleName}</strong>
                            )}
                          </div>
                          <div className="mon-veh-actions">
                            <button
                              type="button"
                              className="ops-inline-link"
                              onClick={() => setEditingUnitIdx(isEditingVeh ? null : idx)}
                            >
                              {isEditingVeh ? 'Selesai' : 'Ganti Unit'}
                            </button>
                            {draftUnits.length > 1 && (
                              <button
                                type="button"
                                className="ops-inline-link"
                                style={{ color: '#fda4af' }}
                                onClick={() => removeDraftUnit(idx)}
                              >
                                Hapus
                              </button>
                            )}
                          </div>
                        </div>

                        {/* MODERN VISUAL DRIVER PROFILE SELECTOR */}
                        <div className="inv-field">
                          <span>Driver Ditugaskan *</span>
                          {drivers.length > 0 ? (
                            <div className={`mon-drv-picker ${isDrvMenuOpen ? 'is-open' : ''}`}>
                              <button
                                type="button"
                                className={`mon-drv-trigger ${selectedDrv ? 'has-driver' : ''}`}
                                onClick={() => setOpenDriverMenuIdx(isDrvMenuOpen ? null : idx)}
                                aria-expanded={isDrvMenuOpen}
                              >
                                {selectedDrv ? (
                                  <>
                                    {selectedDrv.photoUrl ? (
                                      <img
                                        src={selectedDrv.photoUrl}
                                        alt={selectedDrv.fullName}
                                        className="mon-drv-ava"
                                      />
                                    ) : (
                                      <span className="mon-drv-ava-fallback">
                                        {getInitials(selectedDrv.fullName)}
                                      </span>
                                    )}
                                    <div className="mon-drv-copy">
                                      <strong>{selectedDrv.fullName}</strong>
                                      <small>
                                        {selectedDrv.phone || 'No. WA belum diisi'}
                                        {selectedDrv.notes ? ` · ${selectedDrv.notes}` : ''}
                                      </small>
                                    </div>
                                    {selectedSim && (
                                      <span
                                        className={`dt-mini-tag ${
                                          selectedSim.status === 'aktif'
                                            ? 'is-emerald'
                                            : selectedSim.status === 'segera_habis'
                                            ? 'is-gold'
                                            : 'is-rose'
                                        }`}
                                      >
                                        {selectedSim.isActive ? 'SIM Aktif' : 'SIM Expired'}
                                      </span>
                                    )}
                                  </>
                                ) : (
                                  <>
                                    <span className="mon-drv-ava-empty" aria-hidden="true">
                                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                      </svg>
                                    </span>
                                    <div className="mon-drv-copy">
                                      <strong style={{ color: '#94a3b8' }}>Pilih Profil Driver Bertugas…</strong>
                                      <small>Klik untuk melihat daftar foto &amp; status SIM driver</small>
                                    </div>
                                  </>
                                )}
                                <span className="mon-drv-chevron" aria-hidden="true">
                                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6 9 12 15 18 9" />
                                  </svg>
                                </span>
                              </button>

                              {isDrvMenuOpen && (
                                <div className="mon-drv-menu" role="listbox" aria-label="Daftar profil driver">
                                  {drivers.map((d) => {
                                    const sim = evaluateSimStatus(d.simExpiresAt, today);
                                    const isChosen =
                                      d.id === u.driverId ||
                                      d.fullName.toLowerCase() === u.driverName.toLowerCase();
                                    const busyHits = findDispatchConflicts(
                                      assignOrder.code,
                                      assignOrder.startDate,
                                      assignOrder.endDate,
                                      [{ ...u, driverId: d.id, driverName: d.fullName }],
                                      activeTripWindows
                                    );
                                    return (
                                      <button
                                        key={d.id}
                                        type="button"
                                        role="option"
                                        aria-selected={isChosen}
                                        className={`mon-drv-option ${isChosen ? 'is-selected' : ''}`}
                                        onClick={() => {
                                          updateDraftUnit(idx, {
                                            driverId: d.id,
                                            driverName: d.fullName,
                                            driverPhone: d.phone || '',
                                          });
                                          setOpenDriverMenuIdx(null);
                                        }}
                                      >
                                        {d.photoUrl ? (
                                          <img src={d.photoUrl} alt={d.fullName} className="mon-drv-ava" />
                                        ) : (
                                          <span className="mon-drv-ava-fallback">
                                            {getInitials(d.fullName)}
                                          </span>
                                        )}
                                        <div className="mon-drv-copy">
                                          <div className="mon-drv-opt-head">
                                            <strong>{d.fullName}</strong>
                                            <span
                                              className={`dt-mini-tag ${
                                                sim.status === 'aktif'
                                                  ? 'is-emerald'
                                                  : sim.status === 'segera_habis'
                                                  ? 'is-gold'
                                                  : 'is-rose'
                                              }`}
                                            >
                                              {sim.isActive ? 'SIM Aktif' : 'SIM Expired'}
                                            </span>
                                            {busyHits.length > 0 && (
                                              <span className="dt-mini-tag is-rose">Sedang Bertugas</span>
                                            )}
                                          </div>
                                          <small>
                                            {d.phone || '—'}
                                            {d.notes ? ` · ${d.notes}` : ''}
                                          </small>
                                        </div>
                                        {isChosen && (
                                          <span className="mon-drv-check" aria-hidden="true">
                                            ✓
                                          </span>
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          ) : (
                            <input
                              type="text"
                              value={u.driverName}
                              onChange={(e) =>
                                updateDraftUnit(idx, {
                                  driverId: e.target.value,
                                  driverName: e.target.value,
                                })
                              }
                              placeholder="Nama lengkap driver"
                            />
                          )}
                        </div>

                        {/* PLAT NOMOR + TARIF UPAH/HARI */}
                        <div className="admin-form-grid">
                          <label className="inv-field">
                            <span>Nomor Polisi / Plat Unit</span>
                            <input
                              type="text"
                              value={u.plateNumber}
                              onChange={(e) =>
                                updateDraftUnit(idx, { plateNumber: e.target.value.toUpperCase() })
                              }
                              placeholder="Contoh: BK 1688 HF"
                            />
                          </label>

                          <div className="inv-field">
                            <span>Tarif Upah Driver / Hari (Rp)</span>
                            <CurrencyInput
                              name={`rate_ui_${idx}`}
                              value={u.ratePerDay}
                              onValueChange={(v) => updateDraftUnit(idx, { ratePerDay: v })}
                              ariaLabel={`Tarif upah driver unit ${idx + 1}`}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="hfr-form-section">
                <span className="hfr-form-section-title">02 · Status Monitoring &amp; Koordinasi Jemput</span>
                <div className="admin-form-grid">
                  <label className="inv-field">
                    <span>Status Layanan</span>
                    <select
                      name="status"
                      value={draftStatus}
                      onChange={(e) => setDraftStatus(e.target.value as ServiceMonitoringStatus)}
                    >
                      {SERVICE_STATUS_STEPS.map((s) => (
                        <option key={s.key} value={s.key}>
                          {s.label}
                        </option>
                      ))}
                      <option value="dibatalkan">Reschedule / Batal</option>
                    </select>
                  </label>

                  <label className="inv-field">
                    <span>Jam Standby / Jemput (WIB)</span>
                    <input
                      type="text"
                      name="pickup_time"
                      value={draftPickupTime}
                      onChange={(e) => setDraftPickupTime(e.target.value)}
                      placeholder="Contoh: 07:30"
                    />
                  </label>

                  <label className="inv-field field-span-2">
                    <span>Catatan Operasional untuk Driver</span>
                    <input
                      type="text"
                      name="notes"
                      value={draftNotes}
                      onChange={(e) => setDraftNotes(e.target.value)}
                      placeholder="Contoh: Tamu VIP bandara KNO, siapkan papan nama & air mineral"
                    />
                  </label>
                </div>
              </div>

              <div className="admin-form-actions hfr-modal-foot">
                <button type="button" className="btn light btn-sm" onClick={() => setAssignOrder(null)}>
                  Batal
                </button>
                <SubmitBtn label="Simpan Penugasan & Status" />
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: CATAT UANG BBM LANGSUNG DARI MONITORING */}
      {fuelOrder && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setFuelOrder(null);
          }}
        >
          <div className="modal-card modal-crud-dark pay-manage-modal hfr-modal">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup"
              onClick={() => setFuelOrder(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="hfr-modal-head">
              <div className="hfr-modal-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 22V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" />
                  <path d="M14 13h2a2 2 0 0 1 2 2v3a2 2 0 0 0 4 0v-7l-3-3" />
                </svg>
              </div>
              <div>
                <span className="eyebrow">Terhubung ke Kelola BBM &amp; Laporan Keuangan</span>
                <h3>Catat Uang BBM · {fuelOrder.driverName}</h3>
                <p className="crud-modal-sub" style={{ marginBottom: 0 }}>
                  Pesanan {fuelOrder.order.code} · {fuelOrder.vehicleName}
                </p>
              </div>
            </div>

            <form action={action} className="form pay-modal-form hfr-modern-form">
              <input type="hidden" name="mode" value="create_fuel_expense" />
              <input type="hidden" name="back" value="/admin/monitoring" />
              <input type="hidden" name="driver_id" value={fuelOrder.driverId} />
              <input type="hidden" name="driver_name" value={fuelOrder.driverName} />
              <input type="hidden" name="vehicle_name" value={fuelOrder.vehicleName} />
              <input type="hidden" name="booking_code" value={fuelOrder.order.code} />

              <div className="admin-form-grid">
                <div className="inv-field">
                  <span>Tanggal *</span>
                  <ModernDatePicker
                    name="expense_date"
                    required
                    defaultValue={today}
                    ariaLabel="Tanggal uang BBM"
                  />
                </div>
                <div className="inv-field">
                  <span>Nominal Uang BBM (Rp) *</span>
                  <CurrencyInput
                    name="amount"
                    value={fuelAmount}
                    onValueChange={setFuelAmount}
                    ariaLabel="Nominal uang BBM"
                  />
                </div>
                <div className="field-span-2">
                  <ModernFileUploadField
                    name="receipt_file"
                    label="Bukti Nota SPBU"
                    badgeText="Opsional"
                    hint="Bisa menyusul di menu Kelola BBM · JPG, PNG, PDF"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                  />
                </div>
                <label className="inv-field field-span-2">
                  <span>Keterangan / Rute</span>
                  <input
                    type="text"
                    name="notes"
                    defaultValue={`BBM operasional ${fuelOrder.order.destination || fuelOrder.order.code}`}
                  />
                </label>
              </div>

              <div className="admin-form-actions hfr-modal-foot">
                <button type="button" className="btn light btn-sm" onClick={() => setFuelOrder(null)}>
                  Batal
                </button>
                <SubmitBtn label="Catat Uang BBM" />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
