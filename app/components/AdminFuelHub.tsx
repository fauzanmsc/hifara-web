'use client';
import { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import CurrencyInput from './CurrencyInput';
import ModernDatePicker from './ModernDatePicker';
import ModernFileUploadField from './ModernFileUploadField';
import type { DriverRecord, FuelExpenseRecord } from '../../lib/ops-types';
import {
  OFFICIAL_FLEET_NAMES,
  formatInvoiceDateShort,
  formatInvoiceRp,
} from '../../lib/invoice';

function SubmitBtn({ label, pendingLabel = 'Memproses…' }: { label: string; pendingLabel?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn gold btn-shine btn-sm" disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  );
}

export default function AdminFuelHub({
  expenses,
  drivers,
  fleetNames,
  action,
}: {
  expenses: FuelExpenseRecord[];
  drivers: DriverRecord[];
  fleetNames: string[];
  action: (formData: FormData) => void | Promise<void>;
}) {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
  const unitOptions = useMemo(() => {
    const set = new Set<string>([...OFFICIAL_FLEET_NAMES, ...fleetNames]);
    return Array.from(set).filter(Boolean);
  }, [fleetNames]);

  const [tab, setTab] = useState<'all' | 'belum_selesai' | 'selesai'>('all');
  const [query, setQuery] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [amountVal, setAmountVal] = useState(300000);
  const [driverId, setDriverId] = useState(drivers[0]?.id || '');
  const [driverName, setDriverName] = useState(drivers[0]?.fullName || '');
  const [receiptTarget, setReceiptTarget] = useState<FuelExpenseRecord | null>(null);
  const [previewUrl, setPreviewUrl] = useState<{ url: string; title: string } | null>(null);

  const stats = useMemo(() => {
    const totalAmount = expenses.reduce((s, x) => s + x.amount, 0);
    const pendingList = expenses.filter((x) => x.completionStatus !== 'selesai');
    const doneList = expenses.filter((x) => x.completionStatus === 'selesai');
    return {
      totalAmount,
      pendingCount: pendingList.length,
      pendingAmount: pendingList.reduce((s, x) => s + x.amount, 0),
      doneCount: doneList.length,
      totalCount: expenses.length,
    };
  }, [expenses]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return expenses.filter((x) => {
      if (tab === 'belum_selesai' && x.completionStatus === 'selesai') return false;
      if (tab === 'selesai' && x.completionStatus !== 'selesai') return false;
      if (!q) return true;
      return `${x.driverName} ${x.vehicleName} ${x.bookingCode} ${x.notes}`.toLowerCase().includes(q);
    });
  }, [expenses, tab, query]);

  return (
    <div className="crud-manager inv-board-root">
      {/* 4 HERO ICON KPI CARDS */}
      <div className="inv-kpi-grid">
        <div className="inv-kpi-card is-gold">
          <div className="inv-kpi-ico is-gold" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 22V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" />
              <path d="M14 13h2a2 2 0 0 1 2 2v3a2 2 0 0 0 4 0v-7l-3-3" />
              <line x1="2" y1="22" x2="16" y2="22" />
              <rect x="6" y="7" width="5" height="4" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Total Pengeluaran BBM</span>
            <strong className="inv-kpi-val is-gold">{formatInvoiceRp(stats.totalAmount)}</strong>
            <span className="inv-kpi-sub">Tercatat otomatis di laporan</span>
          </div>
        </div>

        <div className="inv-kpi-card is-sky">
          <div className="inv-kpi-ico is-sky" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15.5 14" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Belum Selesai (Nota)</span>
            <strong className="inv-kpi-val is-sky">{stats.pendingCount}</strong>
            <span className="inv-kpi-sub">Terbayar · Menunggu nota SPBU</span>
          </div>
        </div>

        <div className="inv-kpi-card is-emerald">
          <div className="inv-kpi-ico is-emerald" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Selesai (Nota Lengkap)</span>
            <strong className="inv-kpi-val is-emerald">{stats.doneCount}</strong>
            <span className="inv-kpi-sub">Bukti nota BBM terarsip</span>
          </div>
        </div>

        <div className="inv-kpi-card is-wallet">
          <div className="inv-kpi-ico is-wallet" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="8" y1="13" x2="16" y2="13" />
              <line x1="8" y1="17" x2="13" y2="17" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Total Transaksi BBM</span>
            <strong className="inv-kpi-val is-emerald">{stats.totalCount}</strong>
            <span className="inv-kpi-sub">
              {stats.pendingAmount > 0
                ? `${formatInvoiceRp(stats.pendingAmount)} belum ada nota`
                : 'Semua nota sudah lengkap'}
            </span>
          </div>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter status BBM">
            {[
              { key: 'all', label: 'Semua', count: stats.totalCount },
              { key: 'belum_selesai', label: 'Belum Selesai', count: stats.pendingCount },
              { key: 'selesai', label: 'Selesai', count: stats.doneCount },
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
                placeholder="Cari driver, unit, catatan..."
              />
            </div>
            <button type="button" className="btn gold btn-sm" onClick={() => setCreateOpen(true)}>
              + Keluarkan Uang BBM
            </button>
          </div>
        </div>
      </div>

      {/* LIST TRANSAKSI BBM */}
      {filtered.length ? (
        <div className="inv-board-shell">
          <div className="inv-board-head" aria-hidden="true">
            <span>Driver &amp; Unit</span>
            <span>Nominal &amp; Status Bayar</span>
            <span>Status Nota BBM</span>
            <span style={{ textAlign: 'right' }}>Aksi</span>
          </div>

          <div className="inv-board-rows">
            {filtered.map((item) => {
              const isDone = item.completionStatus === 'selesai';
              return (
                <article key={item.id} className="inv-board-item">
                  <div className="inv-col-customer">
                    <div className="inv-cust-avatar" aria-hidden="true">
                      BBM
                    </div>
                    <div className="inv-cust-meta">
                      <div className="inv-row-top-meta">
                        <strong className="inv-num-link">{item.driverName}</strong>
                        <span className="inv-date-chip">{formatInvoiceDateShort(item.date)}</span>
                      </div>
                      <div className="inv-cust-name">{item.vehicleName}</div>
                      <div className="inv-item-summary">
                        {item.bookingCode ? `${item.bookingCode} · ` : ''}
                        {item.notes || 'Dana operasional BBM perjalanan'}
                      </div>
                    </div>
                  </div>

                  <div className="inv-col-billing">
                    <div className="inv-billing-top">
                      <strong className="inv-grand-total">{formatInvoiceRp(item.amount)}</strong>
                      <span className="inv-pay-pill is-paid">
                        <span className="inv-pay-dot" aria-hidden="true" />
                        Terbayar
                      </span>
                    </div>
                    <div className="inv-billing-sub">
                      <span>Tercatat di Laporan Pengeluaran</span>
                    </div>
                  </div>

                  <div className="inv-col-switch">
                    <span className={`inv-pay-pill ${isDone ? 'is-paid' : 'is-unpaid'}`}>
                      <span className="inv-pay-dot" aria-hidden="true" />
                      {isDone ? 'Selesai' : 'Belum Selesai'}
                    </span>
                    {isDone && item.receiptUrl && (
                      <button
                        type="button"
                        className="ops-inline-link"
                        onClick={() =>
                          setPreviewUrl({
                            url: item.receiptUrl,
                            title: `Nota BBM — ${item.driverName} (${formatInvoiceDateShort(item.date)})`,
                          })
                        }
                      >
                        Lihat Nota SPBU →
                      </button>
                    )}
                  </div>

                  <div className="inv-col-actions">
                    <button
                      type="button"
                      className={`inv-ico-btn ${isDone ? 'is-pay' : 'is-doc'}`}
                      title={isDone ? 'Ganti / Perbarui Nota BBM' : 'Upload Bukti Nota BBM (Selesaikan)'}
                      aria-label={`Upload nota BBM ${item.driverName}`}
                      data-tip={isDone ? 'Ganti Nota' : 'Upload Nota'}
                      onClick={() => setReceiptTarget(item)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </svg>
                    </button>

                    <form action={action} style={{ display: 'inline' }}>
                      <input type="hidden" name="mode" value="delete_fuel_expense" />
                      <input type="hidden" name="fuel_id" value={item.id} />
                      <input type="hidden" name="back" value="/admin/kelola-bbm" />
                      <button
                        type="submit"
                        className="inv-ico-btn is-del"
                        title="Hapus Transaksi BBM"
                        aria-label={`Hapus transaksi BBM ${item.driverName}`}
                        data-tip="Hapus"
                        onClick={(e) => {
                          if (!window.confirm(`Hapus pengeluaran BBM untuk ${item.driverName}?`)) {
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
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="blank inv-empty-state">
          <span>Belum ada transaksi pengeluaran BBM. Klik <strong>+ Keluarkan Uang BBM</strong> untuk mencatat dana BBM ke driver.</span>
        </div>
      )}

      {/* MODAL 1: KELUARKAN UANG BBM KE DRIVER */}
      {createOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCreateOpen(false);
          }}
        >
          <div className="modal-card modal-crud-dark pay-manage-modal hfr-modal">
            <button type="button" className="modal-close" aria-label="Tutup" onClick={() => setCreateOpen(false)}>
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
                <span className="eyebrow">Pengeluaran BBM Operasional</span>
                <h3>Keluarkan Uang BBM ke Driver</h3>
                <p className="crud-modal-sub" style={{ marginBottom: 0 }}>
                  Otomatis tercatat sebagai pengeluaran (<strong>Terbayar</strong>) dengan status <strong>Belum Selesai</strong> hingga nota SPBU diunggah.
                </p>
              </div>
            </div>
            <form action={action} className="form pay-modal-form hfr-modern-form">
              <input type="hidden" name="mode" value="create_fuel_expense" />
              <input type="hidden" name="back" value="/admin/kelola-bbm" />
              <input type="hidden" name="driver_id" value={driverId} />

              <div className="admin-form-grid">
                <div className="inv-field">
                  <span>Tanggal *</span>
                  <ModernDatePicker
                    name="expense_date"
                    required
                    defaultValue={today}
                    ariaLabel="Tanggal pengeluaran BBM"
                  />
                </div>

                <label className="inv-field">
                  <span>Driver Penerima Dana BBM *</span>
                  {drivers.length > 0 ? (
                    <select
                      name="driver_name"
                      required
                      value={driverName}
                      onChange={(e) => {
                        const found = drivers.find((d) => d.fullName === e.target.value);
                        setDriverName(e.target.value);
                        setDriverId(found?.id || e.target.value);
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
                      value={driverName}
                      onChange={(e) => setDriverName(e.target.value)}
                      placeholder="Nama driver"
                    />
                  )}
                </label>

                <label className="inv-field">
                  <span>Unit Kendaraan *</span>
                  <select name="vehicle_name" required defaultValue={unitOptions[0]}>
                    {unitOptions.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="inv-field">
                  <span>Nominal Uang BBM (Rp) *</span>
                  <CurrencyInput
                    name="amount"
                    value={amountVal}
                    onValueChange={setAmountVal}
                    ariaLabel="Nominal uang BBM"
                  />
                </div>

                <label className="inv-field">
                  <span>Kode Booking (Opsional)</span>
                  <input type="text" name="booking_code" placeholder="HFR-..." />
                </label>

                <ModernFileUploadField
                  name="receipt_file"
                  label="Bukti Nota BBM"
                  badgeText="Opsional"
                  hint="Bisa menyusul · JPG, PNG, PDF"
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  onPreviewClick={(url, title) => setPreviewUrl({ url, title })}
                />

                <label className="inv-field field-span-2">
                  <span>Keterangan / Rute</span>
                  <input type="text" name="notes" placeholder="Contoh: Isi Dexlite penuh untuk trip Medan – Berastagi" />
                </label>
              </div>

              <div className="admin-form-actions">
                <button type="button" className="btn light btn-sm" onClick={() => setCreateOpen(false)}>
                  Batal
                </button>
                <SubmitBtn label="Catat Pengeluaran BBM" />
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: UPLOAD BUKTI NOTA BBM -> STATUS SELESAI */}
      {receiptTarget && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReceiptTarget(null);
          }}
        >
          <div className="modal-card modal-crud-dark pay-manage-modal hfr-modal">
            <button type="button" className="modal-close" aria-label="Tutup" onClick={() => setReceiptTarget(null)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="hfr-modal-head">
              <div className="hfr-modal-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <div>
                <span className="eyebrow">Penyelesaian Nota SPBU</span>
                <h3>Upload Bukti Nota BBM · {receiptTarget.driverName}</h3>
                <p className="crud-modal-sub" style={{ marginBottom: 0 }}>
                  {receiptTarget.vehicleName} · {formatInvoiceRp(receiptTarget.amount)} ({formatInvoiceDateShort(receiptTarget.date)})
                </p>
              </div>
            </div>
            <form action={action} className="form pay-modal-form hfr-modern-form">
              <input type="hidden" name="mode" value="upload_fuel_receipt" />
              <input type="hidden" name="fuel_id" value={receiptTarget.id} />
              <input type="hidden" name="back" value="/admin/kelola-bbm" />

              <ModernFileUploadField
                name="receipt_file"
                label="File Bukti Nota BBM"
                badgeText="Wajib"
                required
                hint="Foto struk / nota SPBU · JPG, PNG, WebP atau PDF"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                existingUrl={receiptTarget.receiptUrl}
                onPreviewClick={(url, title) => setPreviewUrl({ url, title })}
              />

              <label className="inv-field">
                <span>Catatan Tambahan / Info Liter SPBU (Opsional)</span>
                <input
                  type="text"
                  name="notes"
                  defaultValue={receiptTarget.notes}
                  placeholder="Contoh: SPBU Pertamina Jl. Sudirman · 25 Liter"
                />
              </label>

              <div className="admin-form-actions">
                <button type="button" className="btn light btn-sm" onClick={() => setReceiptTarget(null)}>
                  Batal
                </button>
                <SubmitBtn label="Simpan Nota & Tandai Selesai" pendingLabel="Mengunggah Nota…" />
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PREVIEW LIGHTBOX */}
      {previewUrl && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewUrl(null);
          }}
        >
          <div className="modal-card modal-crud-dark pay-proof-modal">
            <button type="button" className="modal-close" aria-label="Tutup" onClick={() => setPreviewUrl(null)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <h3>{previewUrl.title}</h3>
            {previewUrl.url.toLowerCase().includes('.pdf') ? (
              <iframe src={previewUrl.url} title={previewUrl.title} style={{ width: '100%', height: '65vh', border: 0 }} />
            ) : (
              <img src={previewUrl.url} alt={previewUrl.title} style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 12 }} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
