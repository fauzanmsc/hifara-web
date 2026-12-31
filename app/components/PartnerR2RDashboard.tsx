'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useFormStatus } from 'react-dom';
import ModernDatePicker from './ModernDatePicker';
import LuxuryTimePicker from './LuxuryTimePicker';
import CurrencyInput from './CurrencyInput';
import WhatsAppIcon from './WhatsAppIcon';
import { MediaPreviewModal, type MediaPreviewItem } from './MediaPreviewModal';
import FileDropPreviewField from './FileDropPreviewField';
import {
  normalizeR2RPaymentStage,
  r2rBillStatusLabel,
  r2rPaymentStageLabel,
  type R2RBillStatus,
  type R2RBillingItem,
  type R2RPartnerRecord,
  type R2RPartnerSummary,
  type R2RPaymentStage,
} from '../../lib/r2r';
import type {
  OfflineAddonOption,
  OfflineFleetOption,
  OfflinePackageOption,
} from './AdminOfflineBookingForm';

export type PartnerDispatchInfo = {
  driverName: string;
  driverPhone: string;
  plateNumber: string;
  monitoringStatus: string;
};

type MultiBookingRow = {
  key: string;
  fleetId: string;
  packageId: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  pickup: string;
  destination: string;
  passengers: number;
  addons: string[];
  note: string;
};

const TIME_SLOTS = [
  '05:00',
  '06:00',
  '07:00',
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
  '23:00',
];

function fmtRp(n: number) {
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.max(0, Math.round(n)));
}

function fmtDateShort(iso: string) {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  });
}

function resolveFleetImage(name: string, fleetList: OfflineFleetOption[]): string {
  const n = String(name || '').toLowerCase();
  const exact = fleetList.find(
    (f) => f.name.toLowerCase() === n || n.includes(f.name.toLowerCase()) || f.name.toLowerCase().includes(n)
  );
  if (exact?.image) return exact.image;
  if (n.includes('hiace') && n.includes('9')) return '/images/hiace-premio-vip-9.jpg';
  if (n.includes('hiace')) return '/images/hiace-premio-14.jpg';
  if (n.includes('mercy') || n.includes('mercedes') || n.includes('benz')) return '/images/mercedes-benz-s-class.jpg';
  if (n.includes('zenix') || n.includes('innova')) return '/images/innova-zenix-hybrid.jpg';
  if (n.includes('fortuner')) return '/images/fortuner-gr.jpg';
  if (n.includes('pajero')) return '/images/pajero-sport.jpg';
  if (n.includes('vellfire')) return '/images/vellfire-executive.jpg';
  return fleetList[0]?.image || '/images/alphard-executive.jpg';
}

function calcInclusiveDays(startYmd: string, endYmd: string): number {
  const s = new Date(`${startYmd}T00:00:00+07:00`).getTime();
  const e = new Date(`${endYmd}T00:00:00+07:00`).getTime();
  if (!Number.isFinite(s) || !Number.isFinite(e) || e < s) return 1;
  return Math.max(1, Math.round((e - s) / 86400000) + 1);
}

function addDaysYmd(baseYmd: string, days: number): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(baseYmd);
  const dt = m
    ? new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])))
    : new Date();
  dt.setUTCDate(dt.getUTCDate() + days);
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(
    dt.getUTCDate()
  ).padStart(2, '0')}`;
}

function SubmitR2RBookBtn({ count }: { count: number }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn gold btn-shine" disabled={pending}>
      {pending
        ? 'Memproses Booking R2R...'
        : count > 1
        ? `+ Konfirmasi Booking ${count} Unit R2R`
        : '+ Booking Unit R2R Sekarang'}
    </button>
  );
}

function SubmitR2RPayBtn({ stage }: { stage: R2RPaymentStage }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn gold btn-shine" disabled={pending}>
      {pending
        ? 'Mengunggah Bukti...'
        : stage === 'dp'
        ? 'Kirim Bukti DP ke Admin'
        : 'Kirim Bukti Pelunasan ke Admin'}
    </button>
  );
}

export default function PartnerR2RDashboard({
  partner,
  summary,
  billingItems,
  fleet,
  packages,
  addons,
  dispatchesByCode = {},
  bankDetails = '',
  adminWa = '6281242099798',
  view = 'booking',
  action,
}: {
  partner: R2RPartnerRecord;
  summary: R2RPartnerSummary;
  billingItems: R2RBillingItem[];
  fleet: OfflineFleetOption[];
  packages: OfflinePackageOption[];
  addons: OfflineAddonOption[];
  dispatchesByCode?: Record<string, PartnerDispatchInfo>;
  bankDetails?: string;
  adminWa?: string;
  view?: 'booking' | 'unit' | 'tagihan';
  action: (formData: FormData) => void | Promise<void>;
}) {
  const tab = view;

  const todayYmd = useMemo(
    () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }),
    []
  );
  const tomorrowYmd = useMemo(() => addDaysYmd(todayYmd, 1), [todayYmd]);

  const makeBlankRow = (idx: number): MultiBookingRow => ({
    key: `row-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
    fleetId: fleet[idx % Math.max(1, fleet.length)]?.id || fleet[0]?.id || '',
    packageId: packages[0]?.id || '',
    startDate: tomorrowYmd,
    startTime: '08:00',
    endDate: tomorrowYmd,
    endTime: '20:00',
    pickup: partner.officeAddress || '',
    destination: '',
    passengers: Math.min(4, fleet[idx % Math.max(1, fleet.length)]?.capacity || 4),
    addons: [],
    note: '',
  });

  // Multi-Unit Booking State
  const [rows, setRows] = useState<MultiBookingRow[]>(() => [makeBlankRow(0)]);
  const [globalNotes, setGlobalNotes] = useState('');

  // Filters & Quick Search (Unit & Riwayat Sewa)
  const [unitFilter, setUnitFilter] = useState<'all' | 'aktif' | 'selesai'>('all');
  const [unitQuery, setUnitQuery] = useState('');
  const [unitFleetFilter, setUnitFleetFilter] = useState('all');
  const [unitDateFrom, setUnitDateFrom] = useState('');
  const [unitDateTo, setUnitDateTo] = useState('');
  const [billFilter, setBillFilter] = useState<'all' | R2RBillStatus>('all');

  // Payment upload modal state (DP / Pelunasan)
  const [payingBill, setPayingBill] = useState<R2RBillingItem | null>(null);
  const [payStage, setPayStage] = useState<R2RPaymentStage>('dp');
  const [payDate, setPayDate] = useState<string>(todayYmd);

  // Popup media preview (Images & PDF/Files - NO new tab)
  const [mediaPreview, setMediaPreview] = useState<MediaPreviewItem | null>(null);

  const fleetMap = useMemo(() => {
    const m = new Map<string, OfflineFleetOption>();
    for (const f of fleet) m.set(f.id, f);
    return m;
  }, [fleet]);

  const pkgMap = useMemo(() => {
    const m = new Map<string, OfflinePackageOption>();
    for (const p of packages) m.set(p.id, p);
    return m;
  }, [packages]);

  const addonMap = useMemo(() => {
    const m = new Map<string, OfflineAddonOption>();
    for (const a of addons) m.set(a.id, a);
    return m;
  }, [addons]);

  const updateRow = (key: string, patch: Partial<MultiBookingRow>) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.key !== key) return r;
        const next = { ...r, ...patch };
        if (patch.startDate && next.endDate < patch.startDate) {
          next.endDate = patch.startDate;
        }
        return next;
      })
    );
  };

  const toggleRowAddon = (key: string, addonId: string) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.key !== key) return r;
        const has = r.addons.includes(addonId);
        return {
          ...r,
          addons: has ? r.addons.filter((id) => id !== addonId) : [...r.addons, addonId],
        };
      })
    );
  };

  const addBookingRow = () => {
    setRows((prev) => [...prev, makeBlankRow(prev.length)]);
  };

  const duplicateBookingRow = (row: MultiBookingRow) => {
    setRows((prev) => [
      ...prev,
      {
        ...row,
        key: `row-${Date.now()}-${prev.length}-${Math.random().toString(36).slice(2, 6)}`,
      },
    ]);
  };

  const removeBookingRow = (key: string) => {
    setRows((prev) => (prev.length <= 1 ? prev : prev.filter((r) => r.key !== key)));
  };

  const serializedItems = useMemo(() => {
    return JSON.stringify(
      rows.map((r) => ({
        fleetId: r.fleetId,
        packageId: r.packageId,
        startDate: r.startDate,
        startTime: r.startTime,
        endDate: r.endDate,
        endTime: r.endTime,
        pickup: r.pickup,
        destination: r.destination,
        passengers: r.passengers,
        addons: r.addons,
        addonsLabel: r.addons
          .map((id) => addonMap.get(id)?.name || '')
          .filter(Boolean)
          .join(', '),
        note: r.note,
      }))
    );
  }, [rows, addonMap]);

  const unitFleetOptions = useMemo(() => {
    const set = new Set<string>();
    for (const item of billingItems) {
      if (item.fleetName) set.add(item.fleetName);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [billingItems]);

  const hasActiveUnitSearch = Boolean(
    unitQuery.trim() || unitFleetFilter !== 'all' || unitDateFrom || unitDateTo || unitFilter !== 'all'
  );

  const resetUnitFilters = () => {
    setUnitFilter('all');
    setUnitQuery('');
    setUnitFleetFilter('all');
    setUnitDateFrom('');
    setUnitDateTo('');
  };

  const filteredUnits = useMemo(() => {
    const q = unitQuery.trim().toLowerCase();
    return billingItems.filter((i) => {
      if (unitFilter === 'selesai' && i.bookingStatus !== 'selesai') return false;
      if (unitFilter === 'aktif' && i.bookingStatus === 'selesai') return false;
      if (unitFleetFilter !== 'all' && i.fleetName !== unitFleetFilter) return false;

      const startYmd = String(i.startAt || '').slice(0, 10);
      const endYmd = String(i.endAt || i.startAt || '').slice(0, 10);
      if (unitDateFrom && endYmd && endYmd < unitDateFrom) return false;
      if (unitDateTo && startYmd && startYmd > unitDateTo) return false;

      if (q) {
        const dispatch = dispatchesByCode[i.bookingCode];
        const invAlias = `inv-${i.bookingCode}`;
        const haystack = [
          i.bookingCode,
          invAlias,
          i.batchCode || '',
          i.fleetName,
          i.packageName,
          i.pickup,
          i.destination,
          dispatch?.driverName || '',
          dispatch?.plateNumber || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    billingItems,
    dispatchesByCode,
    unitFilter,
    unitQuery,
    unitFleetFilter,
    unitDateFrom,
    unitDateTo,
  ]);

  const filteredBills = useMemo(() => {
    if (billFilter === 'all') return billingItems;
    return billingItems.filter((i) => i.billStatus === billFilter);
  }, [billingItems, billFilter]);

  const adminWaUrl = `https://wa.me/${adminWa}?text=${encodeURIComponent(
    `Halo Admin HIFARA, saya ${partner.picName} dari Mitra R2R ${partner.companyName}. Saya ingin koordinasi mengenai ketersediaan unit / tagihan R2R.`
  )}`;

  const openPayModal = (item: R2RBillingItem, stage: R2RPaymentStage = 'dp') => {
    setPayingBill(item);
    setPayStage(stage);
    setPayDate(todayYmd);
  };

  const suggestedPayAmount = useMemo(() => {
    if (!payingBill) return 0;
    if (payStage === 'dp') {
      if (payingBill.paidValidated > 0) return payingBill.remainingAmount;
      return Math.round((payingBill.totalDue || 0) * 0.3);
    }
    return payingBill.remainingAmount || payingBill.totalDue || 0;
  }, [payingBill, payStage]);

  const partnerInitials = (partner.companyName || 'MR')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  return (
    <div className="r2r-dash">
      {/* Partner Executive Banner (Clean, Zero Redundant Nav Buttons) */}
      <div className="r2r-hero-banner">
        <div className="r2r-hero-brand-wrap">
          <Link
            href="/akun/profil"
            className="r2r-biz-logo-box is-editable"
            title="Ubah Logo Bisnis R2R"
          >
            {partner.logoUrl ? (
              <img src={partner.logoUrl} alt={`Logo ${partner.companyName}`} />
            ) : (
              <span>{partnerInitials}</span>
            )}
            <span className="r2r-logo-edit-badge" aria-hidden="true">
              ✎
            </span>
          </Link>
          <div className="r2r-hero-copy">
            <div className="r2r-hero-badges">
              <span className="r2r-live-badge">
                <span className="r2r-live-dot" aria-hidden="true" />
                Mitra Rental (R2R) Aktif
              </span>
              <span className="r2r-term-badge">Termin Pembayaran: H+{partner.paymentTermDays}</span>
              <span className="r2r-type-badge">{partner.businessType}</span>
            </div>
            <h1>{partner.companyName}</h1>
            <p>
              PIC: <strong>{partner.picName}</strong> ({partner.picPosition}) ·{' '}
              {partner.officeAddress}
              {partner.city ? `, ${partner.city}` : ''}
            </p>
          </div>
        </div>

        <div className="r2r-hero-actions">
          <a href={adminWaUrl} target="_blank" rel="noreferrer" className="btn r2r-hero-btn-wa btn-sm">
            <WhatsAppIcon size={15} />
            <span>Koordinasi WA Admin</span>
          </a>
        </div>
      </div>

      {/* Overdue Alert Banner */}
      {summary.overdueCount > 0 && tab !== 'tagihan' && (
        <div className="r2r-overdue-alert" role="alert">
          <div>
            <strong>
              Perhatian: {summary.overdueCount} Tagihan Melewati Jatuh Tempo (Overdue)
            </strong>
            <p>
              Total tunggakan jatuh tempo sebesar <strong>{fmtRp(summary.overdueAmount)}</strong>.
              Segera unggah bukti DP / pelunasan ke rekening resmi PT HIFARA GROUP untuk validasi
              admin.
            </p>
          </div>
          <Link href="/akun/mitra/tagihan" className="btn gold btn-sm">
            Lihat Tagihan Overdue →
          </Link>
        </div>
      )}

      {/* 5-Card KPI Strip */}
      <div className="r2r-kpi-grid">
        <div className="r2r-kpi-card">
          <span className="r2r-kpi-ico is-blue" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 17h2a1 1 0 0 0 1-1v-3a2 2 0 0 0-1.4-1.9L18 10l-2.4-3.6A2 2 0 0 0 14 5.5H8.5a2 2 0 0 0-1.7 1L4.6 10l-1.9.9A2 2 0 0 0 2 12.7V16a1 1 0 0 0 1 1h2" />
              <circle cx="7.5" cy="17" r="2" />
              <circle cx="16.5" cy="17" r="2" />
            </svg>
          </span>
          <div>
            <small>Unit Sedang Dirental</small>
            <strong>{summary.activeUnitsCount} Unit</strong>
          </div>
        </div>

        <div className="r2r-kpi-card">
          <span className="r2r-kpi-ico is-gold" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          </span>
          <div>
            <small>Total Riwayat Pemakaian</small>
            <strong>{summary.totalTripsCount} Transaksi</strong>
          </div>
        </div>

        <div className="r2r-kpi-card">
          <span className="r2r-kpi-ico is-amber" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </span>
          <div>
            <small>Utang / Tagihan Berjalan</small>
            <strong>{fmtRp(summary.outstandingAmount)}</strong>
          </div>
        </div>

        <div className="r2r-kpi-card">
          <span className="r2r-kpi-ico is-green" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </span>
          <div>
            <small>Sudah Divalidasi (Paid)</small>
            <strong>{fmtRp(summary.paidAmount)}</strong>
          </div>
        </div>

        <div className={`r2r-kpi-card ${summary.overdueCount > 0 ? 'is-danger-ring' : ''}`}>
          <span className="r2r-kpi-ico is-red" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </span>
          <div>
            <small>Jatuh Tempo (Overdue)</small>
            <strong>
              {summary.overdueCount} ({fmtRp(summary.overdueAmount)})
            </strong>
          </div>
        </div>
      </div>

      {/* TAB 1: DIRECT MULTI-UNIT / MULTI-SERVICE R2R BOOKING */}
      {tab === 'booking' && (
        <section className="dash-card r2r-panel">
          <div className="r2r-panel-head">
            <div>
              <span className="eyebrow">Multi-Unit &amp; Multi-Layanan R2R</span>
              <h2>Booking Langsung Unit Tersedia HIFARA</h2>
              <p>
                Anda dapat memesan <strong>1 atau lebih unit sekaligus</strong> dengan tanggal
                mulai, tanggal selesai, jam operasional, dan rute (dari mana ke mana) masing-masing.
              </p>
            </div>
          </div>

          {fleet.length === 0 || packages.length === 0 ? (
            <p className="muted">Belum ada armada atau paket aktif yang tersedia saat ini.</p>
          ) : (
            <form className="offline-booking-form r2r-book-form" action={action}>
              <input type="hidden" name="mode" value="r2r_book" />
              <input type="hidden" name="items_json" value={serializedItems} />
              <input type="hidden" name="global_notes" value={globalNotes} />

              <div className="r2r-multi-stack">
                {rows.map((row, idx) => {
                  const pickedFleet = fleetMap.get(row.fleetId) || fleet[0];
                  const rowDays = calcInclusiveDays(row.startDate, row.endDate);

                  return (
                    <div key={row.key} className="r2r-multi-item-card">
                      <div className="r2r-multi-item-head">
                        <div className="r2r-multi-item-title">
                          <span className="r2r-step-num">#{idx + 1}</span>
                          <div>
                            <strong>
                              Unit / Layanan #{idx + 1}
                              {pickedFleet ? ` - ${pickedFleet.name}` : ''}
                            </strong>
                            <small>
                              {fmtDateShort(row.startDate)} ({row.startTime}) s/d{' '}
                              {fmtDateShort(row.endDate)} ({row.endTime} WIB) · {rowDays} Hari
                            </small>
                          </div>
                        </div>
                        <div className="r2r-multi-item-tools">
                          <button
                            type="button"
                            className="btn r2r-btn-soft btn-xs"
                            onClick={() => duplicateBookingRow(row)}
                          >
                            Duplikat
                          </button>
                          {rows.length > 1 && (
                            <button
                              type="button"
                              className="btn danger-soft btn-xs"
                              onClick={() => removeBookingRow(row.key)}
                            >
                              Hapus
                            </button>
                          )}
                        </div>
                      </div>

                      {/* 1. Pilih Mobil */}
                      <div className="offline-sec">
                        <div className="offline-sec-head">
                          <span className="offline-sec-label">
                            1. Pilih Unit Armada HIFARA ({fleet.length} Unit Aktif)
                          </span>
                          {pickedFleet && (
                            <small className="offline-sec-picked">
                              Dipilih: <strong>{pickedFleet.name}</strong> · Maks.{' '}
                              {pickedFleet.capacity} Seat
                            </small>
                          )}
                        </div>

                        <div
                          className="offline-fleet-grid"
                          role="radiogroup"
                          aria-label={`Pilih Unit Armada Item ${idx + 1}`}
                        >
                          {fleet.map((u) => {
                            const isSel = u.id === row.fleetId;
                            return (
                              <button
                                key={u.id}
                                type="button"
                                role="radio"
                                aria-checked={isSel}
                                className={`offline-fleet-card ${isSel ? 'is-selected' : ''}`}
                                onClick={() =>
                                  updateRow(row.key, {
                                    fleetId: u.id,
                                    passengers: Math.min(row.passengers, u.capacity),
                                  })
                                }
                              >
                                <div className="offline-fleet-thumb">
                                  <img src={u.image} alt={u.name} loading="lazy" />
                                  <span className="offline-fleet-cap">{u.capacity} Seat</span>
                                  {isSel && (
                                    <span className="offline-fleet-check" aria-hidden="true">
                                      ✓
                                    </span>
                                  )}
                                </div>
                                <div className="offline-fleet-info">
                                  <strong>{u.name}</strong>
                                  <small>{u.category || 'Executive Fleet'}</small>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* 2. Layanan & Penumpang */}
                      <div className="offline-sec">
                        <span className="offline-sec-label">2. Layanan &amp; Jumlah Penumpang</span>
                        <div className="offline-grid-2">
                          <label className="offline-field">
                            <span>Jenis Layanan / Paket HIFARA *</span>
                            <select
                              value={row.packageId}
                              onChange={(e) => updateRow(row.key, { packageId: e.target.value })}
                              required
                            >
                              {packages.map((p) => (
                                <option key={p.id} value={p.id}>
                                  {p.name}
                                  {!p.quoteOnly && p.price > 0 ? ` - ${fmtRp(p.price)}/hr` : ''}
                                </option>
                              ))}
                            </select>
                          </label>

                          <label className="offline-field">
                            <span>Perkiraan Penumpang</span>
                            <input
                              type="number"
                              min={1}
                              max={pickedFleet?.capacity || 20}
                              value={row.passengers}
                              onChange={(e) =>
                                updateRow(row.key, {
                                  passengers: Math.max(1, Number(e.target.value) || 1),
                                })
                              }
                              required
                            />
                          </label>
                        </div>
                      </div>

                      {/* 3. Tanggal Mulai & Tanggal Selesai + Timing Masing-Masing (Tanpa Durasi Dropdown) */}
                      <div className="offline-sec">
                        <span className="offline-sec-label">
                          3. Tanggal Mulai &amp; Tanggal Selesai (Timing Unit #{idx + 1})
                        </span>
                        <div className="r2r-date-range-grid">
                          <div className="offline-field">
                            <span>Tanggal Mulai *</span>
                            <ModernDatePicker
                              name={`row_start_${idx}`}
                              value={row.startDate}
                              onChange={(ymd) => updateRow(row.key, { startDate: ymd })}
                              required
                              placeholder="Pilih tanggal mulai"
                            />
                          </div>

                          <div className="offline-field">
                            <span>Jam Mulai (WIB)</span>
                            <LuxuryTimePicker
                              value={row.startTime}
                              onChange={(hm) => updateRow(row.key, { startTime: hm })}
                              slots={TIME_SLOTS}
                              ariaLabel={`Jam Mulai Unit ${idx + 1}`}
                            />
                          </div>

                          <div className="offline-field">
                            <span>Tanggal Selesai *</span>
                            <ModernDatePicker
                              name={`row_end_${idx}`}
                              value={row.endDate}
                              onChange={(ymd) =>
                                updateRow(row.key, {
                                  endDate: ymd < row.startDate ? row.startDate : ymd,
                                })
                              }
                              required
                              placeholder="Pilih tanggal selesai"
                            />
                          </div>

                          <div className="offline-field">
                            <span>Jam Selesai (WIB)</span>
                            <LuxuryTimePicker
                              value={row.endTime}
                              onChange={(hm) => updateRow(row.key, { endTime: hm })}
                              slots={TIME_SLOTS}
                              ariaLabel={`Jam Selesai Unit ${idx + 1}`}
                            />
                          </div>
                        </div>
                      </div>

                      {/* 4. Rute: Dari Mana -> Ke Mana */}
                      <div className="offline-sec">
                        <span className="offline-sec-label">
                          4. Rute Perjalanan (Dari Mana ke Mana)
                        </span>
                        <div className="offline-grid-2">
                          <label className="offline-field">
                            <span>Dari (Titik Penjemputan / Asal) *</span>
                            <input
                              type="text"
                              value={row.pickup}
                              onChange={(e) => updateRow(row.key, { pickup: e.target.value })}
                              placeholder="Contoh: Bandara Kualanamu / Hotel / Kantor Mitra..."
                              required
                            />
                          </label>

                          <label className="offline-field">
                            <span>Ke (Tujuan / Destinasi) *</span>
                            <input
                              type="text"
                              value={row.destination}
                              onChange={(e) => updateRow(row.key, { destination: e.target.value })}
                              placeholder="Contoh: Danau Toba / Berastagi / Hotel Kota / Venue Wedding..."
                              required
                            />
                          </label>
                        </div>
                      </div>

                      {/* 5. Layanan Tambahan (TANPA HARGA) */}
                      {addons.length > 0 && (
                        <div className="offline-sec">
                          <span className="offline-sec-label">
                            5. Layanan Tambahan (Opsional)
                          </span>
                          <div className="offline-addon-grid">
                            {addons.map((a) => {
                              const checked = row.addons.includes(a.id);
                              return (
                                <label
                                  key={a.id}
                                  className={`offline-addon-card r2r-addon-clean ${
                                    checked ? 'is-checked' : ''
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleRowAddon(row.key, a.id)}
                                  />
                                  <span className="offline-addon-box" aria-hidden="true">
                                    {checked ? '✓' : ''}
                                  </span>
                                  <span className="offline-addon-body">
                                    <strong>{a.name}</strong>
                                    <small>Tambahkan ke unit ini (konfirmasi via penawaran)</small>
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="offline-sec">
                        <label className="offline-field">
                          <span>Catatan Khusus Unit #{idx + 1} (Opsional)</span>
                          <input
                            type="text"
                            value={row.note}
                            onChange={(e) => updateRow(row.key, { note: e.target.value })}
                            placeholder="Contoh: Driver jas rapi, plat bebas ganjil/genap, jemput di lobby VIP..."
                          />
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="r2r-add-more-bar">
                <button
                  type="button"
                  className="btn r2r-btn-soft"
                  onClick={addBookingRow}
                >
                  + Tambah Unit / Layanan Lainnya ({rows.length} Unit Dipilih)
                </button>
              </div>

              <div className="offline-sec">
                <label className="offline-field">
                  <span>Catatan Umum untuk Semua Unit (Opsional)</span>
                  <textarea
                    rows={2}
                    value={globalNotes}
                    onChange={(e) => setGlobalNotes(e.target.value)}
                    placeholder="Contoh: Mohon konfirmasi kontak driver H-1 sebelum penjemputan..."
                  />
                </label>
              </div>

              <div className="offline-footer-bar">
                <div className="offline-est-summary">
                  <div>
                    <small>Total Unit Dipesan</small>
                    <strong>{rows.length} Unit Armada</strong>
                  </div>
                  <div>
                    <small>Skema Pembayaran R2R</small>
                    <strong>DP + Pelunasan (Termin H+{partner.paymentTermDays})</strong>
                  </div>
                </div>
                <SubmitR2RBookBtn count={rows.length} />
              </div>
            </form>
          )}
        </section>
      )}

      {/* TAB 2: ACTIVE UNITS & RENTAL HISTORY */}
      {tab === 'unit' && (
        <section className="dash-card r2r-panel">
          <div className="r2r-panel-head">
            <div>
              <span className="eyebrow">Monitoring Armada R2R</span>
              <h2>Unit Sedang Dirental &amp; Riwayat Pemakaian</h2>
            </div>
            <div className="r2r-filter-pills">
              {[
                ['all', 'Semua'],
                ['aktif', 'Sedang Berjalan'],
                ['selesai', 'Selesai'],
              ].map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  className={`r2r-filter-pill ${unitFilter === k ? 'is-active' : ''}`}
                  onClick={() => setUnitFilter(k as 'all' | 'aktif' | 'selesai')}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Search Toolbar: Nomor Invoice, Mobil & Periode Tanggal */}
          <div className="r2r-quick-search-bar">
            <div className="r2r-qs-field r2r-qs-search">
              <span>Cari Invoice / Kode / Rute</span>
              <div className="r2r-qs-input-wrap">
                <svg
                  className="r2r-qs-ico"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="search"
                  value={unitQuery}
                  onChange={(e) => setUnitQuery(e.target.value)}
                  placeholder="Ketik no. invoice, kode, mobil, rute, driver..."
                  aria-label="Cari berdasarkan nomor invoice, mobil, atau rute"
                />
                {unitQuery && (
                  <button
                    type="button"
                    className="r2r-qs-clear"
                    onClick={() => setUnitQuery('')}
                    aria-label="Hapus pencarian"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            <label className="r2r-qs-field">
              <span>Filter Mobil</span>
              <select
                value={unitFleetFilter}
                onChange={(e) => setUnitFleetFilter(e.target.value)}
              >
                <option value="all">Semua Mobil ({unitFleetOptions.length})</option>
                {unitFleetOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>

            <div className="r2r-qs-field">
              <span>Periode Dari</span>
              <ModernDatePicker
                name="unit_date_from"
                value={unitDateFrom}
                onChange={(ymd) => {
                  setUnitDateFrom(ymd);
                  if (ymd && unitDateTo && unitDateTo < ymd) setUnitDateTo(ymd);
                }}
                placeholder="Semua tanggal"
                ariaLabel="Filter periode dari tanggal"
              />
            </div>

            <div className="r2r-qs-field">
              <span>Sampai Tanggal</span>
              <ModernDatePicker
                name="unit_date_to"
                value={unitDateTo}
                onChange={setUnitDateTo}
                placeholder="Semua tanggal"
                ariaLabel="Filter periode sampai tanggal"
              />
            </div>
          </div>

          <div className="r2r-qs-meta-row">
            <small className="muted">
              Menampilkan <strong>{filteredUnits.length}</strong> dari{' '}
              <strong>{billingItems.length}</strong> data sewa unit
            </small>
            {hasActiveUnitSearch && (
              <button
                type="button"
                className="btn r2r-btn-soft btn-xs"
                onClick={resetUnitFilters}
              >
                ✕ Reset Pencarian &amp; Filter
              </button>
            )}
          </div>

          {filteredUnits.length === 0 ? (
            <div className="r2r-empty-box">
              <p>
                {hasActiveUnitSearch
                  ? 'Tidak ditemukan data sewa yang cocok dengan pencarian / periode tersebut.'
                  : 'Belum ada data pemakaian unit pada filter ini.'}
              </p>
              {hasActiveUnitSearch ? (
                <button
                  type="button"
                  className="btn r2r-btn-soft btn-sm"
                  onClick={resetUnitFilters}
                >
                  Tampilkan Semua Data
                </button>
              ) : (
                <Link href="/akun/mitra/booking" className="btn gold btn-sm">
                  + Booking Unit Pertama Anda
                </Link>
              )}
            </div>
          ) : (
            <div className="r2r-unit-list">
              {filteredUnits.map((item) => {
                const dispatch = dispatchesByCode[item.bookingCode];
                const unitImg = resolveFleetImage(item.fleetName, fleet);
                return (
                  <article key={item.bookingId || item.bookingCode} className="r2r-unit-card">
                    <div className="r2r-unit-top">
                      <div className="r2r-unit-hero-left">
                        <div className="r2r-unit-thumb">
                          <img src={unitImg} alt={item.fleetName} loading="lazy" />
                        </div>
                        <div className="r2r-unit-head-copy">
                          <div className="r2r-bill-title-row">
                            <span className="r2r-code-tag">{item.bookingCode}</span>
                            {item.batchCode && (
                              <span className="r2r-batch-tag">Multi-Booking: {item.batchCode}</span>
                            )}
                          </div>
                          <h3>{item.fleetName}</h3>
                          <small>
                            {item.packageName} · {fmtDateShort(item.startAt)} s/d{' '}
                            {fmtDateShort(item.endAt)}
                            {item.scheduleTimeLabel ? ` (${item.scheduleTimeLabel})` : ''}
                          </small>
                          {item.addonsSummary && (
                            <div className="r2r-addon-inline-note">
                              Layanan Tambahan: <strong>{item.addonsSummary}</strong>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="r2r-unit-pills">
                        <span className={`pill ${item.bookingStatus}`}>
                          {item.bookingStatus.replaceAll('_', ' ')}
                        </span>
                        <span className={`r2r-bill-pill is-${item.billStatus}`}>
                          {r2rBillStatusLabel(item.billStatus)}
                        </span>
                      </div>
                    </div>

                    <div className="r2r-unit-meta">
                      <div>
                        <small>Rute (Dari → Ke)</small>
                        <strong>
                          {item.pickup || '-'} → {item.destination || '-'}
                        </strong>
                      </div>
                      <div>
                        <small>Driver &amp; Monitoring</small>
                        <strong>
                          {dispatch?.driverName
                            ? `${dispatch.driverName}${
                                dispatch.plateNumber ? ` (${dispatch.plateNumber})` : ''
                              }`
                            : 'Menunggu penugasan admin'}
                        </strong>
                      </div>
                      <div>
                        <small>Invoice &amp; Total Tagihan</small>
                        <strong>
                          {item.totalDue > 0 ? fmtRp(item.totalDue) : 'Menunggu Penawaran'}
                        </strong>
                      </div>
                    </div>

                    <div className="r2r-unit-actions">
                      <Link
                        href={`/akun/invoice/${item.bookingCode}`}
                        className="btn r2r-btn-invoice btn-sm"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                          <line x1="16" y1="17" x2="8" y2="17" />
                        </svg>
                        <span>Buka Invoice ({item.bookingCode})</span>
                      </Link>
                      {item.billStatus !== 'paid' && (
                        <>
                          <button
                            type="button"
                            className="btn r2r-btn-soft btn-sm"
                            onClick={() => openPayModal(item, 'dp')}
                          >
                            Upload Bukti DP
                          </button>
                          <button
                            type="button"
                            className="btn gold btn-shine btn-sm"
                            onClick={() => openPayModal(item, 'pelunasan')}
                          >
                            Upload Pelunasan
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: BILLING / DP & PELUNASAN / PAYMENT VALIDATION */}
      {tab === 'tagihan' && (
        <section className="dash-card r2r-panel">
          <div className="r2r-panel-head">
            <div>
              <span className="eyebrow">Konfirmasi Pembayaran R2R (DP &amp; Pelunasan)</span>
              <h2>Tagihan Mitra &amp; Upload Bukti Transfer</h2>
              <p>
                Unggah bukti <strong>DP</strong> maupun <strong>Pelunasan</strong> secara terpisah
                ke rekening resmi <strong>PT HIFARA GROUP</strong>. Setiap bukti akan divalidasi
                status diterimanya oleh Admin HIFARA.
              </p>
            </div>
            <div className="r2r-filter-pills">
              {[
                ['all', 'Semua'],
                ['overdue', 'Overdue'],
                ['pending', 'Pending'],
                ['menunggu_validasi', 'Menunggu Validasi'],
                ['paid', 'Paid'],
              ].map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  className={`r2r-filter-pill ${billFilter === k ? 'is-active' : ''}`}
                  onClick={() => setBillFilter(k as 'all' | R2RBillStatus)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {bankDetails && (
            <div className="r2r-bank-box">
              <small>Rekening Resmi Pembayaran (a.n. PT HIFARA GROUP)</small>
              <p className="pre" style={{ margin: 0 }}>
                {bankDetails}
              </p>
            </div>
          )}

          {filteredBills.length === 0 ? (
            <div className="r2r-empty-box">
              <p>Tidak ada tagihan pada kategori status ini.</p>
            </div>
          ) : (
            <div className="r2r-bill-list">
              {filteredBills.map((item) => {
                const dpPays = item.payments.filter(
                  (p) => normalizeR2RPaymentStage(p.paymentType, p.note) === 'dp'
                );
                const settlePays = item.payments.filter(
                  (p) => normalizeR2RPaymentStage(p.paymentType, p.note) !== 'dp'
                );
                const latestDp = dpPays[0];
                const latestSettle = settlePays[0];

                const stageBadge = (py?: (typeof item.payments)[number]) => {
                  if (!py) return { cls: 'pending', txt: 'Belum Upload' };
                  if (py.status === 'paid') return { cls: 'paid', txt: 'Diterima Admin' };
                  if (py.status === 'ditolak') return { cls: 'overdue', txt: 'Ditolak Admin' };
                  return { cls: 'menunggu_validasi', txt: 'Menunggu Validasi Admin' };
                };

                const dpStatus = stageBadge(latestDp);
                const settleStatus = stageBadge(latestSettle);

                return (
                  <article
                    key={item.bookingId || item.bookingCode}
                    className={`r2r-bill-card is-${item.billStatus}`}
                  >
                    <div className="r2r-bill-main">
                      <div className="r2r-unit-hero-left">
                        <div className="r2r-unit-thumb is-sm">
                          <img
                            src={resolveFleetImage(item.fleetName, fleet)}
                            alt={item.fleetName}
                            loading="lazy"
                          />
                        </div>
                        <div className="r2r-unit-head-copy">
                          <div className="r2r-bill-title-row">
                            <span className="r2r-code-tag">{item.bookingCode}</span>
                            {item.batchCode && (
                              <span className="r2r-batch-tag">{item.batchCode}</span>
                            )}
                            <span className={`r2r-bill-pill is-${item.billStatus}`}>
                              {r2rBillStatusLabel(item.billStatus)}
                            </span>
                          </div>
                          <h3>{item.fleetName}</h3>
                          <small>
                            Pemakaian: {fmtDateShort(item.startAt)} s/d {fmtDateShort(item.endAt)} ·{' '}
                            <strong>Jatuh Tempo: {fmtDateShort(item.dueDate)}</strong>
                          </small>
                        </div>
                      </div>

                      <div className="r2r-bill-amounts">
                        <div>
                          <small>Total Tagihan</small>
                          <strong>
                            {item.totalDue > 0 ? fmtRp(item.totalDue) : 'Menunggu Penawaran'}
                          </strong>
                        </div>
                        <div>
                          <small>Diterima Admin (Paid)</small>
                          <strong className="is-green-txt">{fmtRp(item.paidValidated)}</strong>
                        </div>
                        <div>
                          <small>Sisa Tagihan</small>
                          <strong className={item.remainingAmount > 0 ? 'is-red-txt' : 'is-muted-zero'}>
                            {item.remainingAmount > 0 ? fmtRp(item.remainingAmount) : '-'}
                          </strong>
                        </div>
                      </div>
                    </div>

                    {/* 2-Stage Payment Cards: DP & Pelunasan */}
                    <div className="r2r-stage-grid">
                      {/* Tahap 1: DP */}
                      <div className="r2r-stage-card">
                        <div className="r2r-stage-head">
                          <strong>Tahap 1 · Pembayaran DP</strong>
                          <span className={`r2r-bill-pill is-${dpStatus.cls}`}>
                            {dpStatus.txt}
                          </span>
                        </div>
                        {latestDp ? (
                          <div className="r2r-stage-meta">
                            <span>
                              <strong>{fmtRp(latestDp.amount)}</strong> ·{' '}
                              {fmtDateShort(latestDp.paymentDate)}
                            </span>
                            {latestDp.validationNote && (
                              <small className="r2r-val-note">
                                Catatan Admin: {latestDp.validationNote}
                              </small>
                            )}
                          </div>
                        ) : (
                          <small className="muted">
                            Unggah bukti transfer DP (uang muka) agar jadwal diprioritaskan.
                          </small>
                        )}
                        <div className="r2r-stage-actions">
                          {latestDp?.proofUrl && (
                            <button
                              type="button"
                              className="btn r2r-btn-soft btn-xs"
                              onClick={() =>
                                setMediaPreview({
                                  url: latestDp.proofUrl,
                                  title: `Bukti DP - ${item.bookingCode}`,
                                  subtitle: `${fmtRp(latestDp.amount)} · ${fmtDateShort(
                                    latestDp.paymentDate
                                  )}`,
                                })
                              }
                            >
                              Lihat Bukti DP
                            </button>
                          )}
                          {item.billStatus !== 'paid' && latestDp?.status !== 'paid' && (
                            <button
                              type="button"
                              className="btn gold btn-xs"
                              onClick={() => openPayModal(item, 'dp')}
                            >
                              {latestDp ? 'Upload Ulang DP' : '+ Upload Bukti DP'}
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Tahap 2: Pelunasan */}
                      <div className="r2r-stage-card">
                        <div className="r2r-stage-head">
                          <strong>Tahap 2 · Pelunasan</strong>
                          <span className={`r2r-bill-pill is-${settleStatus.cls}`}>
                            {settleStatus.txt}
                          </span>
                        </div>
                        {latestSettle ? (
                          <div className="r2r-stage-meta">
                            <span>
                              <strong>{fmtRp(latestSettle.amount)}</strong> ·{' '}
                              {fmtDateShort(latestSettle.paymentDate)}
                            </span>
                            {latestSettle.validationNote && (
                              <small className="r2r-val-note">
                                Catatan Admin: {latestSettle.validationNote}
                              </small>
                            )}
                          </div>
                        ) : (
                          <small className="muted">
                            Unggah bukti pelunasan sisa tagihan sebelum jatuh tempo.
                          </small>
                        )}
                        <div className="r2r-stage-actions">
                          {latestSettle?.proofUrl && (
                            <button
                              type="button"
                              className="btn r2r-btn-soft btn-xs"
                              onClick={() =>
                                setMediaPreview({
                                  url: latestSettle.proofUrl,
                                  title: `Bukti Pelunasan - ${item.bookingCode}`,
                                  subtitle: `${fmtRp(latestSettle.amount)} · ${fmtDateShort(
                                    latestSettle.paymentDate
                                  )}`,
                                })
                              }
                            >
                              Lihat Bukti Pelunasan
                            </button>
                          )}
                          {item.billStatus !== 'paid' && (
                            <button
                              type="button"
                              className="btn gold btn-shine btn-xs"
                              onClick={() => openPayModal(item, 'pelunasan')}
                            >
                              {latestSettle ? '+ Upload Tambahan' : '+ Upload Pelunasan'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Full Payment Submission History */}
                    {item.payments.length > 0 && (
                      <div className="r2r-pay-history">
                        <small>Seluruh Riwayat Unggahan Bukti ({item.payments.length})</small>
                        <div className="r2r-pay-history-rows">
                          {item.payments.map((py) => {
                            const stage = normalizeR2RPaymentStage(py.paymentType, py.note);
                            return (
                              <div key={py.id} className="r2r-pay-hist-row">
                                <div>
                                  <span className={`r2r-stage-chip is-${stage}`}>
                                    {r2rPaymentStageLabel(stage)}
                                  </span>{' '}
                                  <strong>{fmtRp(py.amount)}</strong> ·{' '}
                                  {fmtDateShort(py.paymentDate)}
                                  {py.note && <span className="muted"> · {py.note}</span>}
                                  {py.validationNote && (
                                    <div className="r2r-val-note">
                                      Catatan Admin: {py.validationNote}
                                    </div>
                                  )}
                                </div>
                                <div className="r2r-pay-hist-right">
                                  <span
                                    className={`r2r-bill-pill is-${
                                      py.status === 'paid'
                                        ? 'paid'
                                        : py.status === 'ditolak'
                                        ? 'overdue'
                                        : 'menunggu_validasi'
                                    }`}
                                  >
                                    {py.status === 'paid'
                                      ? 'Diterima (Paid)'
                                      : py.status === 'ditolak'
                                      ? 'Ditolak'
                                      : 'Menunggu Validasi'}
                                  </span>
                                  {py.proofUrl && (
                                    <button
                                      type="button"
                                      className="btn r2r-btn-soft btn-xs"
                                      onClick={() =>
                                        setMediaPreview({
                                          url: py.proofUrl,
                                          title: `Bukti ${r2rPaymentStageLabel(stage)} - ${
                                            item.bookingCode
                                          }`,
                                          subtitle: `${fmtRp(py.amount)} · ${fmtDateShort(
                                            py.paymentDate
                                          )}`,
                                        })
                                      }
                                    >
                                      Lihat Bukti
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="r2r-unit-actions">
                      <Link
                        href={`/akun/invoice/${item.bookingCode}`}
                        className="btn r2r-btn-soft btn-sm"
                      >
                        Lihat Invoice
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* UPLOAD PAYMENT PROOF MODAL (DP / PELUNASAN) */}
      {payingBill && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Upload Bukti Pembayaran Mitra R2R"
          onClick={() => setPayingBill(null)}
        >
          <div className="modal-box r2r-pay-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="eyebrow">Konfirmasi Pembayaran R2R</span>
                <h3>
                  {payingBill.bookingCode} · {payingBill.fleetName}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Tutup modal"
                onClick={() => setPayingBill(null)}
              >
                ×
              </button>
            </div>

            <form action={action} className="r2r-pay-form">
              <input type="hidden" name="mode" value="r2r_submit_payment" />
              <input type="hidden" name="booking_id" value={payingBill.bookingId} />
              <input type="hidden" name="booking_code" value={payingBill.bookingCode} />
              <input type="hidden" name="payment_type" value={payStage} />

              <div className="r2r-stage-switch" role="radiogroup" aria-label="Tahap Pembayaran">
                <button
                  type="button"
                  role="radio"
                  aria-checked={payStage === 'dp'}
                  className={`r2r-stage-opt ${payStage === 'dp' ? 'is-active' : ''}`}
                  onClick={() => setPayStage('dp')}
                >
                  <strong>Tahap 1 · DP (Uang Muka)</strong>
                  <small>Unggah bukti transfer DP</small>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={payStage === 'pelunasan'}
                  className={`r2r-stage-opt ${payStage === 'pelunasan' ? 'is-active' : ''}`}
                  onClick={() => setPayStage('pelunasan')}
                >
                  <strong>Tahap 2 · Pelunasan</strong>
                  <small>Unggah bukti pelunasan tagihan</small>
                </button>
              </div>

              <div className="r2r-pay-summary-strip">
                <div>
                  <small>Total Tagihan</small>
                  <strong>{fmtRp(payingBill.totalDue)}</strong>
                </div>
                <div>
                  <small>Sisa Tagihan</small>
                  <strong className={payingBill.remainingAmount > 0 ? 'is-red-txt' : 'is-muted-zero'}>
                    {payingBill.remainingAmount > 0 ? fmtRp(payingBill.remainingAmount) : '-'}
                  </strong>
                </div>
                <div>
                  <small>Jatuh Tempo</small>
                  <strong>{fmtDateShort(payingBill.dueDate)}</strong>
                </div>
              </div>

              <div className="r2r-grid-2">
                <label className="r2r-field">
                  <span>
                    Nominal {payStage === 'dp' ? 'DP' : 'Pelunasan'} (Rp) *
                  </span>
                  <CurrencyInput
                    key={`${payingBill.bookingCode}-${payStage}`}
                    name="amount"
                    defaultValue={suggestedPayAmount}
                    required
                  />
                </label>

                <div className="r2r-field">
                  <span>Tanggal Transfer *</span>
                  <ModernDatePicker
                    name="payment_date"
                    value={payDate}
                    onChange={setPayDate}
                    required
                    placeholder="Pilih tanggal transfer"
                  />
                </div>
              </div>

              <FileDropPreviewField
                key={`${payingBill.bookingCode}-${payStage}-proof`}
                name="proof_file"
                label={`File Bukti ${payStage === 'dp' ? 'DP' : 'Pelunasan'}`}
                hint="Seret atau klik untuk unggah struk transfer / PDF (maks. 4 MB)"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                required
                previewTitle={`Pratinjau Bukti ${payStage === 'dp' ? 'DP' : 'Pelunasan'} - ${payingBill.bookingCode}`}
              />

              <label className="r2r-field">
                <span>Catatan Transfer (Opsional)</span>
                <input
                  type="text"
                  name="note"
                  placeholder={
                    payStage === 'dp'
                      ? 'Contoh: Transfer DP 30% via BCA a.n. perusahaan'
                      : 'Contoh: Pelunasan penuh via Mandiri a.n. perusahaan'
                  }
                />
              </label>

              <div className="r2r-modal-actions">
                <button
                  type="button"
                  className="btn r2r-btn-soft"
                  onClick={() => setPayingBill(null)}
                >
                  Batal
                </button>
                <SubmitR2RPayBtn stage={payStage} />
              </div>
            </form>
          </div>
        </div>
      )}

      {/* POPUP MEDIA VIEWER (NO NEW TAB) */}
      <MediaPreviewModal item={mediaPreview} onClose={() => setMediaPreview(null)} />
    </div>
  );
}
