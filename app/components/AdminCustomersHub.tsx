'use client';
import { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import type { CustomerCategory, UnifiedCustomerRow } from '../../lib/customers-crm';
import { buildCustomerGreetingWaUrl, formatInvoiceRp } from '../../lib/invoice';
import WhatsAppIcon from './WhatsAppIcon';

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
    String(name || 'PL')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'PL'
  );
}

function categoryTone(cat: CustomerCategory) {
  if (cat === 'Mitra R2R') return 'is-sky';
  if (cat === 'Perusahaan') return 'is-emerald';
  return 'is-gold';
}

export default function AdminCustomersHub({
  customers,
  action,
}: {
  customers: UnifiedCustomerRow[];
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [tab, setTab] = useState<'all' | 'Pribadi' | 'Perusahaan' | 'Mitra R2R' | 'non_user' | 'user'>('all');
  const [query, setQuery] = useState('');
  const [modalCustomer, setModalCustomer] = useState<UnifiedCustomerRow | 'new' | null>(null);
  const [draftCategory, setDraftCategory] = useState<CustomerCategory>('Pribadi');

  const stats = useMemo(() => {
    let pribadi = 0;
    let perusahaan = 0;
    let r2r = 0;
    let nonUser = 0;
    let registeredUser = 0;
    for (const c of customers) {
      if (c.category === 'Perusahaan') perusahaan += 1;
      else if (c.category === 'Mitra R2R') r2r += 1;
      else pribadi += 1;
      if (c.hasUserAccount) registeredUser += 1;
      else nonUser += 1;
    }
    return { total: customers.length, pribadi, perusahaan, r2r, nonUser, registeredUser };
  }, [customers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers.filter((c) => {
      if (tab === 'Pribadi' && c.category !== 'Pribadi') return false;
      if (tab === 'Perusahaan' && c.category !== 'Perusahaan') return false;
      if (tab === 'Mitra R2R' && c.category !== 'Mitra R2R') return false;
      if (tab === 'non_user' && c.hasUserAccount) return false;
      if (tab === 'user' && !c.hasUserAccount) return false;
      if (!q) return true;
      return `${c.fullName} ${c.companyName} ${c.phone} ${c.address} ${c.email} ${c.category} ${c.notes}`
        .toLowerCase()
        .includes(q);
    });
  }, [customers, tab, query]);

  function openNewModal() {
    setDraftCategory('Pribadi');
    setModalCustomer('new');
  }

  function openEditModal(c: UnifiedCustomerRow) {
    setDraftCategory(c.category);
    setModalCustomer(c);
  }

  function handleExportCsv() {
    const esc = (v: unknown) => {
      const s = String(v ?? '').replace(/\r?\n/g, ' ');
      return /[",;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const headers = [
      'Nama',
      'Perusahaan / Mitra',
      'Kategori',
      'Tipe Akses',
      'No. Handphone',
      'Alamat',
      'Email',
      'Total Order',
      'Total Transaksi',
    ];
    const rows = [
      headers.map(esc).join(','),
      ...filtered.map((c) =>
        [
          c.fullName,
          c.companyName,
          c.category,
          c.hasUserAccount ? 'User Terdaftar' : 'Non-User',
          c.phone,
          c.address,
          c.email,
          c.totalOrders,
          c.totalSpent,
        ]
          .map(esc)
          .join(',')
      ),
    ];
    const blob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `database-pelanggan-hifara-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="crud-manager inv-board-root">
      {/* 4 HERO KPI CARDS */}
      <div className="inv-kpi-grid">
        <div className="inv-kpi-card is-gold">
          <div className="inv-kpi-ico is-gold" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Total Pelanggan</span>
            <strong className="inv-kpi-val is-gold">{stats.total}</strong>
            <span className="inv-kpi-sub">
              {stats.nonUser} Non-User · {stats.registeredUser} User Portal
            </span>
          </div>
        </div>

        <div className="inv-kpi-card is-sky">
          <div className="inv-kpi-ico is-sky" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Pelanggan Pribadi</span>
            <strong className="inv-kpi-val is-sky">{stats.pribadi}</strong>
            <span className="inv-kpi-sub">Individu &amp; keluarga</span>
          </div>
        </div>

        <div className="inv-kpi-card is-emerald">
          <div className="inv-kpi-ico is-emerald" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Perusahaan / Company</span>
            <strong className="inv-kpi-val is-emerald">{stats.perusahaan}</strong>
            <span className="inv-kpi-sub">Korporat, bisnis &amp; instansi</span>
          </div>
        </div>

        <div className="inv-kpi-card is-wallet">
          <div className="inv-kpi-ico is-wallet" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="17 1 21 5 17 9" />
              <path d="M3 11V9a4 4 0 0 1 4-4h14" />
              <polyline points="7 23 3 19 7 15" />
              <path d="M21 13v2a4 4 0 0 1-4 4H3" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Mitra R2R</span>
            <strong className="inv-kpi-val is-emerald">{stats.r2r}</strong>
            <span className="inv-kpi-sub">Partner Rental to Rental</span>
          </div>
        </div>
      </div>

      {/* FILTER TOOLBAR */}
      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter database pelanggan">
            {[
              { key: 'all', label: 'Semua', count: stats.total },
              { key: 'Pribadi', label: 'Pribadi', count: stats.pribadi },
              { key: 'Perusahaan', label: 'Perusahaan', count: stats.perusahaan },
              { key: 'Mitra R2R', label: 'Mitra R2R', count: stats.r2r },
              { key: 'non_user', label: 'Non-User', count: stats.nonUser },
              { key: 'user', label: 'User Portal', count: stats.registeredUser },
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
                placeholder="Cari nama, HP, perusahaan, email..."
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
            <button type="button" className="btn gold btn-sm" onClick={openNewModal}>
              + Tambah Pelanggan / Mitra
            </button>
          </div>
        </div>
      </div>

      {/* SCROLLABLE DATA TABLE + STICKY CTA */}
      {filtered.length > 0 ? (
        <div className="hfr-dt-shell">
          <div className="hfr-dt-scroll">
            <table className="hfr-dt-table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Kategori &amp; Akses</th>
                  <th>No. Handphone</th>
                  <th>Alamat</th>
                  <th>Email</th>
                  <th>Riwayat Order</th>
                  <th className="dt-sticky-col">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => {
                  const waHref = c.phone ? buildCustomerGreetingWaUrl(c.fullName, c.phone) : '';
                  const tone = categoryTone(c.category);
                  return (
                    <tr key={c.key}>
                      <td className="dt-nowrap">
                        <div className="dt-user-cell">
                          <span className="dt-avatar" aria-hidden="true">
                            {getInitials(c.fullName)}
                          </span>
                          <div className="dt-user-copy">
                            <strong>{c.fullName}</strong>
                            {c.companyName ? (
                              <small>{c.companyName}</small>
                            ) : (
                              <small>{c.sources.join(' · ') || 'Database Pelanggan'}</small>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="dt-nowrap">
                        <div className="dt-code-stack">
                          <span className={`dt-mini-tag ${tone}`}>{c.category}</span>
                          <span className="dt-sub-muted">
                            {c.hasUserAccount ? 'User Portal' : 'Non-User (Tamu)'}
                          </span>
                        </div>
                      </td>

                      <td className="dt-nowrap">
                        <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {c.phone || '—'}
                        </strong>
                      </td>

                      <td className="dt-route-col">
                        <div
                          title={c.address || 'Belum diisi'}
                          style={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            maxWidth: 260,
                          }}
                        >
                          {c.address || <span className="muted">—</span>}
                        </div>
                      </td>

                      <td className="dt-nowrap">
                        {c.email ? (
                          <a href={`mailto:${c.email}`} style={{ color: '#7dd3fc' }}>
                            {c.email}
                          </a>
                        ) : (
                          <span className="muted">—</span>
                        )}
                      </td>

                      <td className="dt-nowrap">
                        <div className="dt-amount-cell">
                          <strong>{c.totalOrders} Order</strong>
                          <small>
                            {c.totalSpent > 0 ? formatInvoiceRp(c.totalSpent) : 'Belum ada tagihan'}
                          </small>
                        </div>
                      </td>

                      <td className="dt-sticky-col dt-nowrap">
                        <div className="dt-cta-group">
                          {waHref && (
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inv-ico-btn is-wa"
                              aria-label={`Chat WhatsApp ${c.fullName}`}
                              data-tip="Chat WA"
                            >
                              <WhatsAppIcon size={16} />
                            </a>
                          )}

                          <button
                            type="button"
                            className="inv-ico-btn is-pay"
                            aria-label={`Edit data ${c.fullName}`}
                            data-tip="Edit Data"
                            onClick={() => openEditModal(c)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 20h9" />
                              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                            </svg>
                          </button>

                          {c.manualId && (
                            <form action={action} style={{ display: 'inline' }}>
                              <input type="hidden" name="mode" value="delete_crm_customer" />
                              <input type="hidden" name="customer_id" value={c.manualId} />
                              <input type="hidden" name="back" value="/admin/pelanggan" />
                              <button
                                type="submit"
                                className="inv-ico-btn is-del"
                                aria-label={`Hapus ${c.fullName}`}
                                data-tip="Hapus"
                                onClick={(e) => {
                                  if (!window.confirm(`Hapus data CRM ${c.fullName}?`)) {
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
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="blank inv-empty-state">
          <span>
            Belum ada data pelanggan pada filter ini. Customer yang memesan layanan otomatis tercatat di sini, atau klik{' '}
            <strong>+ Tambah Pelanggan / Mitra</strong> untuk menambahkan secara manual.
          </span>
        </div>
      )}

      {/* MODAL: TAMBAH / EDIT PELANGGAN, COMPANY & MITRA R2R */}
      {modalCustomer && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalCustomer(null);
          }}
        >
          <div className="modal-card modal-crud-dark pay-manage-modal hfr-modal">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup modal pelanggan"
              onClick={() => setModalCustomer(null)}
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
                <span className="eyebrow">Database Pelanggan &amp; Mitra HIFARA</span>
                <h3>
                  {modalCustomer === 'new'
                    ? 'Tambah Pelanggan / Perusahaan / Mitra R2R'
                    : `Perbarui Data: ${modalCustomer.fullName}`}
                </h3>
                <p className="crud-modal-sub" style={{ marginBottom: 0 }}>
                  Nama &amp; nomor handphone yang sama otomatis digabungkan menjadi satu data pelanggan.
                </p>
              </div>
            </div>

            <form action={action} className="form pay-modal-form hfr-modern-form">
              <input type="hidden" name="mode" value="save_crm_customer" />
              <input type="hidden" name="back" value="/admin/pelanggan" />
              {modalCustomer !== 'new' && modalCustomer.manualId && (
                <input type="hidden" name="customer_id" value={modalCustomer.manualId} />
              )}

              <div className="hfr-form-section">
                <span className="hfr-form-section-title">01 · Identitas &amp; Kategori</span>
                <div className="admin-form-grid">
                  <label className="inv-field">
                    <span>Nama Lengkap / PIC *</span>
                    <input
                      type="text"
                      name="full_name"
                      required
                      autoComplete="off"
                      defaultValue={modalCustomer === 'new' ? '' : modalCustomer.fullName}
                      placeholder="Contoh: Syahril / Budi Santoso"
                    />
                  </label>

                  <label className="inv-field">
                    <span>Kategori Pelanggan *</span>
                    <select
                      name="category"
                      value={draftCategory}
                      onChange={(e) => setDraftCategory(e.target.value as CustomerCategory)}
                    >
                      <option value="Pribadi">Pelanggan Pribadi</option>
                      <option value="Perusahaan">Perusahaan / Company / Instansi</option>
                      <option value="Mitra R2R">Mitra R2R (Rental to Rental)</option>
                    </select>
                  </label>

                  <label className="inv-field field-span-2">
                    <span>
                      Nama Perusahaan / Mitra R2R{' '}
                      {draftCategory === 'Pribadi' ? '(Opsional)' : '(Disarankan)'}
                    </span>
                    <input
                      type="text"
                      name="company_name"
                      autoComplete="off"
                      defaultValue={modalCustomer === 'new' ? '' : modalCustomer.companyName}
                      placeholder={
                        draftCategory === 'Mitra R2R'
                          ? 'Contoh: CV Trans Medan R2R'
                          : 'Contoh: PT Maju Bersama Sejahtera'
                      }
                    />
                  </label>
                </div>
              </div>

              <div className="hfr-form-section">
                <span className="hfr-form-section-title">02 · Kontak &amp; Alamat</span>
                <div className="admin-form-grid">
                  <label className="inv-field">
                    <span>No. Handphone / WhatsApp *</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      autoComplete="off"
                      defaultValue={modalCustomer === 'new' ? '' : modalCustomer.phone}
                      placeholder="0812xxxxxxxx"
                    />
                  </label>

                  <label className="inv-field">
                    <span>Email</span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="off"
                      defaultValue={modalCustomer === 'new' ? '' : modalCustomer.email}
                      placeholder="nama@email.com"
                    />
                  </label>

                  <label className="inv-field field-span-2">
                    <span>Alamat Lengkap</span>
                    <input
                      type="text"
                      name="address"
                      autoComplete="off"
                      defaultValue={modalCustomer === 'new' ? '' : modalCustomer.address}
                      placeholder="Jl. ... Medan"
                    />
                  </label>

                  <label className="inv-field field-span-2">
                    <span>Catatan Khusus (Opsional)</span>
                    <input
                      type="text"
                      name="notes"
                      autoComplete="off"
                      defaultValue={modalCustomer === 'new' ? '' : modalCustomer.notes}
                      placeholder="Contoh: Langganan VIP bandara / Mitra R2R tukar unit Hiace"
                    />
                  </label>
                </div>
              </div>

              <div className="admin-form-actions hfr-modal-foot">
                <button type="button" className="btn light btn-sm" onClick={() => setModalCustomer(null)}>
                  Batal
                </button>
                <SubmitBtn label="Simpan ke Database Pelanggan" />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
