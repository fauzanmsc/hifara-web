'use client';
import { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  evaluateSimStatus,
  type DriverRecord,
  type DriverWageRecord,
} from '../../lib/ops-types';
import { formatInvoiceDateShort, formatInvoiceRp } from '../../lib/invoice';
import { normalizeIndonesianWa } from '../../lib/whatsapp';
import ModernDatePicker from './ModernDatePicker';
import ModernFileUploadField from './ModernFileUploadField';
import WhatsAppIcon from './WhatsAppIcon';

function buildDriverDirectWaUrl(driverName: string, phone: string) {
  const wa = normalizeIndonesianWa(phone);
  if (!wa) return '';
  const text = [
    `Halo Pak *${driverName}* 👋`,
    '',
    'Admin Operasional *HIFARA Car Rental & Travel* ingin berkoordinasi mengenai jadwal tugas. Mohon responnya ya Pak 🙏',
  ].join('\n');
  return `https://api.whatsapp.com/send?phone=${encodeURIComponent(wa)}&text=${encodeURIComponent(text)}`;
}

function SubmitBtn({ label, pendingLabel = 'Menyimpan…' }: { label: string; pendingLabel?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn gold btn-shine btn-sm" disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  );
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

export default function AdminDriversHub({
  drivers,
  wages,
  action,
}: {
  drivers: DriverRecord[];
  wages: DriverWageRecord[];
  action: (formData: FormData) => void | Promise<void>;
}) {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
  const [query, setQuery] = useState('');
  const [simFilter, setSimFilter] = useState<'all' | 'aktif' | 'segera_habis' | 'tidak_aktif'>('all');
  const [driverModal, setDriverModal] = useState<DriverRecord | 'new' | null>(null);
  const [docPreview, setDocPreview] = useState<{ url: string; title: string } | null>(null);

  const driverStats = useMemo(() => {
    let active = 0;
    let expiring = 0;
    let inactive = 0;
    let docsComplete = 0;
    for (const d of drivers) {
      const ev = evaluateSimStatus(d.simExpiresAt, today);
      if (ev.status === 'aktif') active += 1;
      else if (ev.status === 'segera_habis') {
        active += 1;
        expiring += 1;
      } else inactive += 1;
      if (d.ktpUrl && d.simUrl) docsComplete += 1;
    }
    return { total: drivers.length, active, expiring, inactive, docsComplete };
  }, [drivers, today]);

  const filteredDrivers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return drivers.filter((d) => {
      const ev = evaluateSimStatus(d.simExpiresAt, today);
      if (simFilter === 'aktif' && !ev.isActive) return false;
      if (simFilter === 'segera_habis' && ev.status !== 'segera_habis') return false;
      if (simFilter === 'tidak_aktif' && ev.isActive) return false;
      if (!q) return true;
      return `${d.fullName} ${d.phone} ${d.address} ${d.notes}`.toLowerCase().includes(q);
    });
  }, [drivers, query, simFilter, today]);

  return (
    <div className="crud-manager inv-board-root">
      {/* SIM REMINDER BANNER */}
      {(driverStats.inactive > 0 || driverStats.expiring > 0) && (
        <div className="ops-sim-alert" role="status">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <div>
            <strong>Reminder Masa Berlaku SIM Driver:</strong>{' '}
            {driverStats.inactive > 0 && (
              <span>{driverStats.inactive} driver berstatus SIM Sudah Tidak Aktif. </span>
            )}
            {driverStats.expiring > 0 && (
              <span>{driverStats.expiring} driver masa berlaku SIM kurang dari 30 hari.</span>
            )}
          </div>
        </div>
      )}

      {/* 4 DRIVER DATABASE KPI CARDS */}
      <div className="inv-kpi-grid">
        <div className="inv-kpi-card is-gold">
          <div className="inv-kpi-ico is-gold" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Total Driver</span>
            <strong className="inv-kpi-val is-gold">{driverStats.total}</strong>
            <span className="inv-kpi-sub">Terdaftar di database</span>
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
            <span className="inv-kpi-label">SIM Aktif</span>
            <strong className="inv-kpi-val is-emerald">{driverStats.active}</strong>
            <span className="inv-kpi-sub">
              {driverStats.expiring > 0
                ? `${driverStats.expiring} segera habis (<30 hr)`
                : 'Semua SIM aktif'}
            </span>
          </div>
        </div>

        <div className="inv-kpi-card is-sky">
          <div className="inv-kpi-ico is-sky" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">SIM Tidak Aktif</span>
            <strong className="inv-kpi-val is-sky">{driverStats.inactive}</strong>
            <span className="inv-kpi-sub">Perlu perpanjangan SIM</span>
          </div>
        </div>

        <div className="inv-kpi-card is-wallet">
          <div className="inv-kpi-ico is-wallet" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M7 15h4M7 11h10" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Dokumen Lengkap</span>
            <strong className="inv-kpi-val is-emerald">
              {driverStats.docsComplete}/{driverStats.total}
            </strong>
            <span className="inv-kpi-sub">KTP &amp; SIM terunggah</span>
          </div>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter status SIM driver">
            {[
              { key: 'all', label: 'Semua Driver', count: driverStats.total },
              { key: 'aktif', label: 'SIM Aktif', count: driverStats.active },
              { key: 'segera_habis', label: 'Segera Habis', count: driverStats.expiring },
              { key: 'tidak_aktif', label: 'Tidak Aktif', count: driverStats.inactive },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={simFilter === t.key}
                className={`crud-tab-btn ${simFilter === t.key ? 'active' : ''}`}
                onClick={() => setSimFilter(t.key as typeof simFilter)}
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
                placeholder="Cari driver, HP, alamat..."
              />
            </div>
            <button type="button" className="btn gold btn-sm" onClick={() => setDriverModal('new')}>
              + Tambah Driver
            </button>
          </div>
        </div>
      </div>

      {/* DATABASE DRIVER GRID */}
      {filteredDrivers.length > 0 ? (
        <div className="ops-driver-grid">
          {filteredDrivers.map((d) => {
            const sim = evaluateSimStatus(d.simExpiresAt, today);
            const driverTrips = wages.filter(
              (w) => w.driverId === d.id || w.driverName.toLowerCase() === d.fullName.toLowerCase()
            );
            const driverTotalEarned = driverTrips
              .filter((w) => w.paymentStatus === 'sudah_dibayar')
              .reduce((s, w) => s + w.totalAmount, 0);
            const waHref = d.phone ? buildDriverDirectWaUrl(d.fullName, d.phone) : '';
            return (
              <article key={d.id} className="ops-driver-card">
                <div className="ops-driver-head">
                  {d.photoUrl ? (
                    <img src={d.photoUrl} alt={d.fullName} className="ops-driver-avatar-img" />
                  ) : (
                    <div className="ops-driver-avatar-fallback">{getInitials(d.fullName)}</div>
                  )}
                  <div className="ops-driver-title" style={{ flex: 1, minWidth: 0 }}>
                    <h3>{d.fullName}</h3>
                    <small>{d.phone || 'No. WA belum diisi'}</small>
                    <span
                      className={`inv-pay-pill ${
                        sim.status === 'aktif'
                          ? 'is-paid'
                          : sim.status === 'segera_habis'
                          ? 'is-unpaid'
                          : 'is-danger'
                      }`}
                    >
                      <span className="inv-pay-dot" aria-hidden="true" />
                      SIM: {sim.label}
                    </span>
                  </div>
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inv-ico-btn is-wa"
                      aria-label={`Chat WhatsApp Driver ${d.fullName}`}
                      data-tip="Chat WA"
                      style={{ alignSelf: 'flex-start' }}
                    >
                      <WhatsAppIcon size={16} />
                    </a>
                  )}
                </div>

                <div className="ops-driver-meta">
                  <div>
                    <small>Alamat</small>
                    <p className="ops-driver-address" title={d.address || undefined}>
                      {d.address || '—'}
                    </p>
                  </div>
                  <div className="ops-driver-two-meta">
                    <div>
                      <small>Masa Berlaku SIM</small>
                      <strong>
                        {d.simExpiresAt ? formatInvoiceDateShort(d.simExpiresAt) : 'Belum diisi'}
                      </strong>
                      <span className="ops-meta-hint">{sim.badgeText}</span>
                    </div>
                    <div>
                      <small>Trip &amp; Upah</small>
                      <strong>{driverTrips.length} Trip</strong>
                      <span className="ops-meta-hint">{formatInvoiceRp(driverTotalEarned)}</span>
                    </div>
                  </div>
                </div>

                <div className="ops-driver-docs">
                  {d.ktpUrl ? (
                    <button
                      type="button"
                      className="ops-doc-chip is-ready"
                      onClick={() => setDocPreview({ url: d.ktpUrl, title: `KTP — ${d.fullName}` })}
                    >
                      ✓ Lihat KTP
                    </button>
                  ) : (
                    <span className="ops-doc-chip">KTP belum diunggah</span>
                  )}
                  {d.simUrl ? (
                    <button
                      type="button"
                      className="ops-doc-chip is-ready"
                      onClick={() => setDocPreview({ url: d.simUrl, title: `SIM — ${d.fullName}` })}
                    >
                      ✓ Lihat SIM
                    </button>
                  ) : (
                    <span className="ops-doc-chip">SIM belum diunggah</span>
                  )}
                </div>

                <div className="ops-driver-foot">
                  <button
                    type="button"
                    className="btn light btn-xs"
                    onClick={() => setDriverModal(d)}
                  >
                    Edit Profil &amp; Dokumen
                  </button>
                  <form action={action} style={{ display: 'inline' }}>
                    <input type="hidden" name="mode" value="delete_driver" />
                    <input type="hidden" name="driver_id" value={d.id} />
                    <input type="hidden" name="back" value="/admin/driver" />
                    <button
                      type="submit"
                      className="btn danger-soft btn-xs"
                      onClick={(e) => {
                        if (!window.confirm(`Hapus driver ${d.fullName} dari database?`)) {
                          e.preventDefault();
                        }
                      }}
                    >
                      Hapus
                    </button>
                  </form>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="blank inv-empty-state">
          <span>
            Belum ada data driver sesuai filter. Klik <strong>+ Tambah Driver</strong> untuk mengisi database driver.
          </span>
        </div>
      )}

      {/* MODAL: TAMBAH / EDIT DRIVER */}
      {driverModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDriverModal(null);
          }}
        >
          <div className="modal-card modal-crud-dark pay-manage-modal hfr-modal">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup modal"
              onClick={() => setDriverModal(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="hfr-modal-head">
              <div className="hfr-modal-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M19 8v6M22 11h-6" />
                </svg>
              </div>
              <div>
                <span className="eyebrow">Database Driver HIFARA</span>
                <h3>{driverModal === 'new' ? 'Tambah Driver Baru' : `Edit Driver: ${driverModal.fullName}`}</h3>
                <p className="crud-modal-sub" style={{ marginBottom: 0 }}>
                  Lengkapi identitas driver, masa berlaku SIM untuk pengingat otomatis, serta unggah dokumen KTP &amp; SIM.
                </p>
              </div>
            </div>

            <form action={action} className="form pay-modal-form hfr-modern-form">
              <input type="hidden" name="mode" value="save_driver" />
              <input type="hidden" name="back" value="/admin/driver" />
              {driverModal !== 'new' && (
                <>
                  <input type="hidden" name="driver_id" value={driverModal.id} />
                  <input type="hidden" name="created_at" value={driverModal.createdAt} />
                  <input type="hidden" name="existing_photo_url" value={driverModal.photoUrl} />
                  <input type="hidden" name="existing_ktp_url" value={driverModal.ktpUrl} />
                  <input type="hidden" name="existing_sim_url" value={driverModal.simUrl} />
                </>
              )}

              <div className="hfr-form-section">
                <span className="hfr-form-section-title">01 · Identitas &amp; Kontak Driver</span>
                <div className="admin-form-grid">
                  <label className="inv-field">
                    <span>Nama Lengkap Driver *</span>
                    <input
                      type="text"
                      name="full_name"
                      required
                      autoComplete="off"
                      defaultValue={driverModal === 'new' ? '' : driverModal.fullName}
                      placeholder="Contoh: Budi Santoso"
                    />
                  </label>
                  <label className="inv-field">
                    <span>Nomor WhatsApp</span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="off"
                      defaultValue={driverModal === 'new' ? '' : driverModal.phone}
                      placeholder="0812xxxxxxxx"
                    />
                  </label>
                  <label className="inv-field field-span-2">
                    <span>Alamat Lengkap</span>
                    <input
                      type="text"
                      name="address"
                      autoComplete="off"
                      defaultValue={driverModal === 'new' ? '' : driverModal.address}
                      placeholder="Jl. ... Medan"
                    />
                  </label>
                </div>
              </div>

              <div className="hfr-form-section">
                <span className="hfr-form-section-title">02 · Lisensi SIM &amp; Berkas Dokumen</span>
                <div className="admin-form-grid">
                  <div className="inv-field">
                    <span>Masa Berlaku SIM (Auto-Reminder) *</span>
                    <ModernDatePicker
                      name="sim_expires_at"
                      required
                      quickPreset="sim"
                      defaultValue={driverModal === 'new' ? '' : driverModal.simExpiresAt}
                      placeholder="Pilih tanggal berlaku SIM…"
                      ariaLabel="Masa berlaku SIM"
                    />
                  </div>

                  <ModernFileUploadField
                    name="photo_file"
                    label="Foto Profil Driver"
                    hint="JPG, PNG, WebP"
                    accept="image/jpeg,image/png,image/webp"
                    existingUrl={driverModal === 'new' ? '' : driverModal.photoUrl}
                    onPreviewClick={(url, title) => setDocPreview({ url, title })}
                  />

                  <ModernFileUploadField
                    name="ktp_file"
                    label="Upload KTP"
                    hint="JPG, PNG, WebP atau PDF"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    existingUrl={driverModal === 'new' ? '' : driverModal.ktpUrl}
                    onPreviewClick={(url, title) => setDocPreview({ url, title })}
                  />

                  <ModernFileUploadField
                    name="sim_file"
                    label="Upload SIM"
                    hint="JPG, PNG, WebP atau PDF"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    existingUrl={driverModal === 'new' ? '' : driverModal.simUrl}
                    onPreviewClick={(url, title) => setDocPreview({ url, title })}
                  />

                  <label className="inv-field field-span-2">
                    <span>Catatan Tambahan</span>
                    <input
                      type="text"
                      name="notes"
                      autoComplete="off"
                      defaultValue={driverModal === 'new' ? '' : driverModal.notes}
                      placeholder="Contoh: Spesialis rute Danau Toba / Berastagi / VVIP"
                    />
                  </label>
                </div>
              </div>

              <div className="admin-form-actions hfr-modal-foot">
                <button type="button" className="btn light btn-sm" onClick={() => setDriverModal(null)}>
                  Batal
                </button>
                <SubmitBtn label="Simpan Data Driver" />
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DOCUMENT LIGHTBOX */}
      {docPreview && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDocPreview(null);
          }}
        >
          <div className="modal-card modal-crud-dark ops-doc-modal">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup pratinjau"
              onClick={() => setDocPreview(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <h3>{docPreview.title}</h3>
            {docPreview.url.toLowerCase().includes('.pdf') ||
            docPreview.url.startsWith('data:application/pdf') ? (
              <iframe src={docPreview.url} title={docPreview.title} className="ops-doc-frame" />
            ) : (
              <img src={docPreview.url} alt={docPreview.title} className="ops-doc-img" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
