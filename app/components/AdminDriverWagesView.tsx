'use client';
import { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import CurrencyInput from './CurrencyInput';
import ModernDatePicker from './ModernDatePicker';
import ModernFileUploadField from './ModernFileUploadField';
import WhatsAppIcon from './WhatsAppIcon';
import type { DriverRecord, DriverWageRecord } from '../../lib/ops-types';
import {
  INVOICE_COMPANY,
  OFFICIAL_FLEET_NAMES,
  formatInvoiceDateShort,
  formatInvoiceRp,
} from '../../lib/invoice';
import { normalizeIndonesianWa } from '../../lib/whatsapp';

function SubmitBtn({ label, pendingLabel = 'Menyimpan…' }: { label: string; pendingLabel?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn gold btn-shine btn-sm" disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  );
}

function calcDaysInclusive(startYmd: string, endYmd: string): number {
  if (!startYmd || !endYmd) return 1;
  const s = new Date(`${startYmd}T00:00:00+07:00`).getTime();
  const e = new Date(`${endYmd}T00:00:00+07:00`).getTime();
  if (Number.isNaN(s) || Number.isNaN(e) || e < s) return 1;
  return Math.max(1, Math.round((e - s) / 86400000) + 1);
}

function makeSlipNumber(w: DriverWageRecord) {
  return `SLIP-DRV-${(w.startDate || '').replace(/-/g, '')}-${w.id.slice(0, 4).toUpperCase()}`;
}

export default function AdminDriverWagesView({
  drivers,
  wages,
  fleetNames,
  action,
}: {
  drivers: DriverRecord[];
  wages: DriverWageRecord[];
  fleetNames: string[];
  action: (formData: FormData) => void | Promise<void>;
}) {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
  const unitOptions = useMemo(() => {
    const set = new Set<string>([...OFFICIAL_FLEET_NAMES, ...fleetNames]);
    return Array.from(set).filter(Boolean);
  }, [fleetNames]);

  const [statusFilter, setStatusFilter] = useState<'all' | 'belum_dibayar' | 'sudah_dibayar'>('all');
  const [query, setQuery] = useState('');
  const [wageModal, setWageModal] = useState<DriverWageRecord | 'new' | null>(null);
  const [slipWage, setSlipWage] = useState<DriverWageRecord | null>(null);
  const [proofPreview, setProofPreview] = useState<{ url: string; title: string } | null>(null);

  const [wDriverId, setWDriverId] = useState('');
  const [wDriverName, setWDriverName] = useState('');
  const [wVehicle, setWVehicle] = useState(unitOptions[0] || OFFICIAL_FLEET_NAMES[0]);
  const [wStart, setWStart] = useState(today);
  const [wEnd, setWEnd] = useState(today);
  const [wDays, setWDays] = useState(1);
  const [wRate, setWRate] = useState(250000);
  const [wTotal, setWTotal] = useState(250000);
  const [wStatus, setWStatus] = useState<'belum_dibayar' | 'sudah_dibayar'>('sudah_dibayar');

  const stats = useMemo(() => {
    const paidList = wages.filter((w) => w.paymentStatus === 'sudah_dibayar');
    const unpaidList = wages.filter((w) => w.paymentStatus !== 'sudah_dibayar');
    return {
      totalSlips: wages.length,
      paidAmount: paidList.reduce((s, w) => s + w.totalAmount, 0),
      paidCount: paidList.length,
      unpaidAmount: unpaidList.reduce((s, w) => s + w.totalAmount, 0),
      unpaidCount: unpaidList.length,
      totalDays: wages.reduce((s, w) => s + Math.max(1, w.days), 0),
    };
  }, [wages]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return wages.filter((w) => {
      if (statusFilter !== 'all' && w.paymentStatus !== statusFilter) return false;
      if (!q) return true;
      return `${makeSlipNumber(w)} ${w.driverName} ${w.vehicleName} ${w.bookingCode} ${w.notes}`
        .toLowerCase()
        .includes(q);
    });
  }, [wages, statusFilter, query]);

  function openNewWage() {
    const first = drivers[0];
    setWageModal('new');
    setWDriverId(first?.id || '');
    setWDriverName(first?.fullName || '');
    setWVehicle(unitOptions[0] || OFFICIAL_FLEET_NAMES[0]);
    setWStart(today);
    setWEnd(today);
    setWDays(1);
    setWRate(250000);
    setWTotal(250000);
    setWStatus('sudah_dibayar');
  }

  function openEditWage(w: DriverWageRecord) {
    setWageModal(w);
    setWDriverId(w.driverId);
    setWDriverName(w.driverName);
    setWVehicle(w.vehicleName);
    setWStart(w.startDate || today);
    setWEnd(w.endDate || today);
    setWDays(w.days || 1);
    setWRate(w.ratePerDay || 0);
    setWTotal(w.totalAmount || 0);
    setWStatus(w.paymentStatus);
  }

  function handleExportCsv() {
    const esc = (v: unknown) => {
      const s = String(v ?? '').replace(/\r?\n/g, ' ');
      return /[",;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const headers = [
      'No Slip',
      'Driver',
      'Unit Kendaraan',
      'Tanggal Mulai',
      'Tanggal Selesai',
      'Hari',
      'Tarif/Hari',
      'Total Upah',
      'Status',
      'Catatan',
    ];
    const csv = [
      headers.map(esc).join(','),
      ...filtered.map((w) =>
        [
          makeSlipNumber(w),
          w.driverName,
          w.vehicleName,
          w.startDate,
          w.endDate,
          w.days,
          w.ratePerDay,
          w.totalAmount,
          w.paymentStatus === 'sudah_dibayar' ? 'Sudah Dibayar' : 'Belum Dibayar',
          w.notes,
        ]
          .map(esc)
          .join(',')
      ),
    ];
    const blob = new Blob(['\uFEFF' + csv.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `upah-driver-hifara-${today}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="crud-manager inv-board-root">
      {/* 4 PAYROLL / SLIP UPAH KPI CARDS */}
      <div className="inv-kpi-grid">
        <div className="inv-kpi-card is-emerald">
          <div className="inv-kpi-ico is-emerald" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
              <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Total Upah Dibayar</span>
            <strong className="inv-kpi-val is-emerald">{formatInvoiceRp(stats.paidAmount)}</strong>
            <span className="inv-kpi-sub">{stats.paidCount} slip lunas dibayar</span>
          </div>
        </div>

        <div className="inv-kpi-card is-gold">
          <div className="inv-kpi-ico is-gold" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15.5 14" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Upah Belum Dibayar</span>
            <strong className="inv-kpi-val is-gold">{formatInvoiceRp(stats.unpaidAmount)}</strong>
            <span className="inv-kpi-sub">{stats.unpaidCount} slip menunggu bayar</span>
          </div>
        </div>

        <div className="inv-kpi-card is-sky">
          <div className="inv-kpi-ico is-sky" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="8" y1="13" x2="16" y2="13" />
              <line x1="8" y1="17" x2="13" y2="17" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Jumlah Slip Upah</span>
            <strong className="inv-kpi-val is-sky">{stats.totalSlips}</strong>
            <span className="inv-kpi-sub">Invoice / slip tercatat</span>
          </div>
        </div>

        <div className="inv-kpi-card is-wallet">
          <div className="inv-kpi-ico is-wallet" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Total Hari Tugas</span>
            <strong className="inv-kpi-val is-emerald">{stats.totalDays} Hari</strong>
            <span className="inv-kpi-sub">Akumulasi durasi kerja</span>
          </div>
        </div>
      </div>

      {/* PAYROLL TOOLBAR */}
      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter status pembayaran upah">
            {[
              { key: 'all', label: 'Semua Slip', count: stats.totalSlips },
              { key: 'belum_dibayar', label: 'Belum Dibayar', count: stats.unpaidCount },
              { key: 'sudah_dibayar', label: 'Sudah Dibayar', count: stats.paidCount },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={statusFilter === t.key}
                className={`crud-tab-btn ${statusFilter === t.key ? 'active' : ''}`}
                onClick={() => setStatusFilter(t.key as typeof statusFilter)}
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
                placeholder="Cari no. slip, driver, unit..."
              />
            </div>
            <button
              type="button"
              className="btn btn-csv-green btn-sm"
              onClick={handleExportCsv}
              disabled={filtered.length === 0}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Ekspor CSV</span>
            </button>
            <button type="button" className="btn gold btn-sm" onClick={openNewWage}>
              + Buat Slip Upah
            </button>
          </div>
        </div>
      </div>

      {/* INVOICE-MODEL SLIP CARDS GRID */}
      {filtered.length > 0 ? (
        <div className="wage-slip-grid">
          {filtered.map((w) => {
            const slipNo = makeSlipNumber(w);
            const isPaid = w.paymentStatus === 'sudah_dibayar';
            return (
              <article key={w.id} className="wage-slip-card">
                <div className="wage-slip-card-top">
                  <div>
                    <span className="wage-slip-no">{slipNo}</span>
                    <h3>{w.driverName}</h3>
                  </div>
                  <span className={`inv-pay-pill ${isPaid ? 'is-paid' : 'is-unpaid'}`}>
                    <span className="inv-pay-dot" aria-hidden="true" />
                    {isPaid ? 'Lunas Dibayar' : 'Belum Dibayar'}
                  </span>
                </div>

                <div className="wage-slip-breakdown">
                  <div className="wage-slip-row">
                    <span>Unit Kendaraan</span>
                    <strong>{w.vehicleName}</strong>
                  </div>
                  <div className="wage-slip-row">
                    <span>Periode Tugas</span>
                    <strong>
                      {formatInvoiceDateShort(w.startDate)} – {formatInvoiceDateShort(w.endDate)}
                    </strong>
                  </div>
                  <div className="wage-slip-row">
                    <span>Kalkulasi Upah</span>
                    <strong>
                      {w.days} hari × {formatInvoiceRp(w.ratePerDay)}
                    </strong>
                  </div>
                </div>

                <div className="wage-slip-total-bar">
                  <span>Total Pembayaran Driver</span>
                  <strong>{formatInvoiceRp(w.totalAmount)}</strong>
                </div>

                {w.proofUrl && (
                  <button
                    type="button"
                    className="ops-inline-link"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() =>
                      setProofPreview({ url: w.proofUrl, title: `Bukti Transfer Upah — ${w.driverName}` })
                    }
                  >
                    ✓ Lihat Bukti Transfer Upah →
                  </button>
                )}

                <div className="wage-slip-actions">
                  <button
                    type="button"
                    className="btn gold btn-xs"
                    onClick={() => setSlipWage(w)}
                  >
                    Buka Slip / Cetak
                  </button>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className="inv-ico-btn is-pay"
                      title="Edit Slip Upah"
                      aria-label={`Edit slip upah ${w.driverName}`}
                      data-tip="Edit"
                      onClick={() => openEditWage(w)}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                      </svg>
                    </button>
                    <form action={action} style={{ display: 'inline' }}>
                      <input type="hidden" name="mode" value="delete_driver_wage" />
                      <input type="hidden" name="wage_id" value={w.id} />
                      <input type="hidden" name="back" value="/admin/upah-driver" />
                      <button
                        type="submit"
                        className="inv-ico-btn is-del"
                        title="Hapus Slip Upah"
                        aria-label={`Hapus slip upah ${w.driverName}`}
                        data-tip="Hapus"
                        onClick={(e) => {
                          if (!window.confirm(`Hapus slip upah ${w.driverName}?`)) {
                            e.preventDefault();
                          }
                        }}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </form>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="blank inv-empty-state">
          <span>
            Belum ada slip upah driver. Klik <strong>+ Buat Slip Upah</strong> untuk membuat invoice upah driver.
          </span>
        </div>
      )}

      {/* MODAL FORM BUAT / EDIT SLIP UPAH */}
      {wageModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setWageModal(null);
          }}
        >
          <div className="modal-card modal-crud-dark pay-manage-modal hfr-modal">
            <button type="button" className="modal-close" aria-label="Tutup" onClick={() => setWageModal(null)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="hfr-modal-head">
              <div className="hfr-modal-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="8" y1="13" x2="16" y2="13" />
                  <line x1="8" y1="17" x2="13" y2="17" />
                </svg>
              </div>
              <div>
                <span className="eyebrow">Invoice / Slip Upah Driver</span>
                <h3>{wageModal === 'new' ? 'Buat Slip Upah Driver Baru' : `Edit Slip: ${wageModal.driverName}`}</h3>
              </div>
            </div>
            <form action={action} className="form pay-modal-form hfr-modern-form">
              <input type="hidden" name="mode" value="save_driver_wage" />
              <input type="hidden" name="back" value="/admin/upah-driver" />
              <input type="hidden" name="driver_id" value={wDriverId} />
              {wageModal !== 'new' && (
                <>
                  <input type="hidden" name="wage_id" value={wageModal.id} />
                  <input type="hidden" name="created_at" value={wageModal.createdAt} />
                  <input type="hidden" name="existing_paid_at" value={wageModal.paidAt || ''} />
                  <input type="hidden" name="existing_proof_url" value={wageModal.proofUrl} />
                </>
              )}

              <div className="admin-form-grid">
                <label className="inv-field">
                  <span>Pilih Driver *</span>
                  {drivers.length > 0 ? (
                    <select
                      name="driver_name"
                      required
                      value={wDriverName}
                      onChange={(e) => {
                        const found = drivers.find((d) => d.fullName === e.target.value);
                        setWDriverName(e.target.value);
                        setWDriverId(found?.id || e.target.value);
                      }}
                    >
                      <option value="">-- Pilih Driver --</option>
                      {drivers.map((d) => (
                        <option key={d.id} value={d.fullName}>
                          {d.fullName}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      name="driver_name"
                      required
                      value={wDriverName}
                      onChange={(e) => setWDriverName(e.target.value)}
                      placeholder="Nama lengkap driver"
                    />
                  )}
                </label>

                <label className="inv-field">
                  <span>Unit Kendaraan *</span>
                  <select name="vehicle_name" required value={wVehicle} onChange={(e) => setWVehicle(e.target.value)}>
                    {unitOptions.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="inv-field">
                  <span>Tanggal Mulai *</span>
                  <ModernDatePicker
                    name="start_date"
                    required
                    value={wStart}
                    onChange={(nextStart) => {
                      setWStart(nextStart);
                      const nextEnd = wEnd < nextStart ? nextStart : wEnd;
                      setWEnd(nextEnd);
                      const d = calcDaysInclusive(nextStart, nextEnd);
                      setWDays(d);
                      if (wRate > 0) setWTotal(d * wRate);
                    }}
                    ariaLabel="Tanggal mulai tugas"
                  />
                </div>

                <div className="inv-field">
                  <span>Tanggal Selesai *</span>
                  <ModernDatePicker
                    name="end_date"
                    required
                    value={wEnd}
                    onChange={(nextEnd) => {
                      const safeEnd = nextEnd && nextEnd < wStart ? wStart : nextEnd;
                      setWEnd(safeEnd);
                      const d = calcDaysInclusive(wStart, safeEnd);
                      setWDays(d);
                      if (wRate > 0) setWTotal(d * wRate);
                    }}
                    ariaLabel="Tanggal selesai tugas"
                  />
                </div>

                <label className="inv-field">
                  <span>Berapa Hari *</span>
                  <input
                    type="number"
                    name="days"
                    min={1}
                    required
                    value={wDays}
                    onChange={(e) => {
                      const d = Math.max(1, Number(e.target.value) || 1);
                      setWDays(d);
                      if (wRate > 0) setWTotal(d * wRate);
                    }}
                  />
                </label>

                <div className="inv-field">
                  <span>Tarif Upah / Hari (Rp)</span>
                  <CurrencyInput
                    name="rate_per_day"
                    value={wRate}
                    onValueChange={(v) => {
                      setWRate(v);
                      setWTotal(v * Math.max(1, wDays));
                    }}
                    ariaLabel="Tarif upah per hari"
                  />
                </div>

                <div className="inv-field">
                  <span>Total Pembayaran ke Driver (Rp) *</span>
                  <CurrencyInput
                    name="total_amount"
                    value={wTotal}
                    onValueChange={setWTotal}
                    ariaLabel="Total pembayaran ke driver"
                  />
                </div>

                <label className="inv-field">
                  <span>Status Pembayaran</span>
                  <select
                    name="payment_status"
                    value={wStatus}
                    onChange={(e) => setWStatus(e.target.value as 'belum_dibayar' | 'sudah_dibayar')}
                  >
                    <option value="sudah_dibayar">Sudah Dibayar (Masuk Pengeluaran)</option>
                    <option value="belum_dibayar">Belum Dibayar</option>
                  </select>
                </label>

                <label className="inv-field">
                  <span>Kode Booking / Invoice (Opsional)</span>
                  <input
                    type="text"
                    name="booking_code"
                    defaultValue={wageModal === 'new' ? '' : wageModal.bookingCode}
                    placeholder="HFR-..."
                  />
                </label>

                <ModernFileUploadField
                  name="proof_file"
                  label="Bukti Transfer Upah"
                  badgeText="Opsional"
                  hint="JPG, PNG, WebP atau PDF"
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  existingUrl={wageModal === 'new' ? '' : wageModal.proofUrl}
                  onPreviewClick={(url, title) => setProofPreview({ url, title })}
                />

                <label className="inv-field field-span-2">
                  <span>Catatan Perjalanan</span>
                  <input
                    type="text"
                    name="notes"
                    defaultValue={wageModal === 'new' ? '' : wageModal.notes}
                    placeholder="Contoh: Trip Medan – Danau Toba + uang makan"
                  />
                </label>
              </div>

              <div className="admin-form-actions">
                <button type="button" className="btn light btn-sm" onClick={() => setWageModal(null)}>
                  Batal
                </button>
                <SubmitBtn label="Simpan Slip Upah" />
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SLIP / INVOICE PRINT & WA MODAL */}
      {slipWage && (() => {
        const drv = drivers.find(
          (d) => d.id === slipWage.driverId || d.fullName.toLowerCase() === slipWage.driverName.toLowerCase()
        );
        const drvPhone = drv?.phone ? normalizeIndonesianWa(drv.phone) : '';
        const slipNo = makeSlipNumber(slipWage);
        const waText = [
          `Halo *${slipWage.driverName}*, berikut Slip Upah Driver resmi dari *${INVOICE_COMPANY.name}*:`,
          '',
          `• No. Slip : *${slipNo}*`,
          `• Unit Kendaraan : ${slipWage.vehicleName}`,
          `• Tanggal Tugas : ${formatInvoiceDateShort(slipWage.startDate)} – ${formatInvoiceDateShort(slipWage.endDate)} (${slipWage.days} hari)`,
          `• Tarif / Hari : ${formatInvoiceRp(slipWage.ratePerDay)}`,
          `• *Total Upah : ${formatInvoiceRp(slipWage.totalAmount)}*`,
          `• Status : ${slipWage.paymentStatus === 'sudah_dibayar' ? 'SUDAH DIBAYAR' : 'BELUM DIBAYAR'}`,
          ...(slipWage.notes ? [`• Catatan : ${slipWage.notes}`] : []),
          '',
          'Terima kasih atas pelayanan terbaik untuk tamu HIFARA.',
        ].join('\n');
        const waHref = `${drvPhone ? `https://wa.me/${drvPhone}` : 'https://wa.me/'}?text=${encodeURIComponent(waText)}`;
        return (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSlipWage(null);
            }}
          >
            <div className="modal-card modal-crud-dark pay-manage-modal driver-slip-modal">
              <button type="button" className="modal-close no-print" aria-label="Tutup slip" onClick={() => setSlipWage(null)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <div className="driver-slip-sheet">
                <div className="driver-slip-head">
                  <div>
                    <span className="eyebrow">SLIP / INVOICE UPAH DRIVER</span>
                    <h3>{INVOICE_COMPANY.name}</h3>
                    <small>{INVOICE_COMPANY.address}</small>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong>{slipNo}</strong>
                    <div style={{ marginTop: 4 }}>
                      <span className={`inv-pay-pill ${slipWage.paymentStatus === 'sudah_dibayar' ? 'is-paid' : 'is-unpaid'}`}>
                        {slipWage.paymentStatus === 'sudah_dibayar' ? 'SUDAH DIBAYAR' : 'BELUM DIBAYAR'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="driver-slip-grid">
                  <div>
                    <small>Nama Driver</small>
                    <strong>{slipWage.driverName}</strong>
                  </div>
                  <div>
                    <small>Unit Kendaraan</small>
                    <strong>{slipWage.vehicleName}</strong>
                  </div>
                  <div>
                    <small>Periode Penugasan</small>
                    <strong>
                      {formatInvoiceDateShort(slipWage.startDate)} – {formatInvoiceDateShort(slipWage.endDate)}
                    </strong>
                  </div>
                  <div>
                    <small>Referensi Booking</small>
                    <strong>{slipWage.bookingCode || '—'}</strong>
                  </div>
                </div>

                <table className="driver-slip-table">
                  <thead>
                    <tr>
                      <th>Rincian Tugas</th>
                      <th style={{ textAlign: 'center' }}>Durasi</th>
                      <th style={{ textAlign: 'right' }}>Tarif / Hari</th>
                      <th style={{ textAlign: 'right' }}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Upah Operasional Driver — {slipWage.vehicleName}
                        {slipWage.notes ? <div style={{ fontSize: 11, opacity: 0.75 }}>{slipWage.notes}</div> : null}
                      </td>
                      <td style={{ textAlign: 'center' }}>{slipWage.days} hari</td>
                      <td style={{ textAlign: 'right' }}>{formatInvoiceRp(slipWage.ratePerDay)}</td>
                      <td style={{ textAlign: 'right' }}>
                        <strong>{formatInvoiceRp(slipWage.totalAmount)}</strong>
                      </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={3}>
                        <strong>TOTAL PEMBAYARAN KE DRIVER</strong>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <strong style={{ color: '#34d399', fontSize: 15 }}>
                          {formatInvoiceRp(slipWage.totalAmount)}
                        </strong>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <div className="admin-form-actions no-print" style={{ marginTop: 14 }}>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn wa-price-btn btn-sm">
                  <WhatsAppIcon size={14} />
                  <span>Share WA Driver</span>
                </a>
                <button type="button" className="btn gold btn-sm" onClick={() => window.print()}>
                  Cetak / Simpan PDF
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* PROOF PREVIEW */}
      {proofPreview && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setProofPreview(null);
          }}
        >
          <div className="modal-card modal-crud-dark pay-proof-modal">
            <button type="button" className="modal-close" aria-label="Tutup" onClick={() => setProofPreview(null)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <h3>{proofPreview.title}</h3>
            {proofPreview.url.toLowerCase().includes('.pdf') ? (
              <iframe src={proofPreview.url} title={proofPreview.title} style={{ width: '100%', height: '65vh', border: 0 }} />
            ) : (
              <img src={proofPreview.url} alt={proofPreview.title} style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 12 }} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
