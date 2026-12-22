'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';

export type BookingItem = {
  id: string;
  code: string;
  fleet: string;
  packageName: string;
  destination: string;
  pickup: string;
  startLabel: string;
  endLabel: string;
  status: string;
  statusLabel: string;
  totalLabel: string;
  dpLabel: string;
  dpPercent?: number;
  invoiceNumber?: string;
  invoiceForwarded?: boolean;
  passengers: number;
  notes: string;
  guestName: string;
  guestPhone: string;
  cancelRequested: boolean;
};

const tabs = [
  { key: 'all', label: 'Semua' },
  { key: 'pending', label: 'Menunggu' },
  { key: 'active', label: 'Terkonfirmasi / Jalan' },
  { key: 'done', label: 'Selesai' },
  { key: 'cancel', label: 'Batal / Kedaluwarsa' },
];

export default function AdminBookingsBoard({
  items,
  offlineModalSlot,
}: {
  items: BookingItem[];
  offlineModalSlot?: React.ReactNode;
}) {
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [preview, setPreview] = useState<BookingItem | null>(null);
  const [showOffline, setShowOffline] = useState(false);

  const stats = useMemo(() => {
    const pending = items.filter((b) =>
      ['menunggu_penawaran', 'penawaran_tersedia', 'menunggu_dp', 'menunggu_verifikasi'].includes(b.status)
    ).length;
    const confirmed = items.filter((b) => ['terkonfirmasi', 'berlangsung'].includes(b.status)).length;
    const cancelReq = items.filter((b) => b.cancelRequested).length;
    return [
      { label: 'Total Reservasi', value: String(items.length), accent: '#f0cf70' },
      { label: 'Menunggu Proses / DP', value: String(pending), accent: '#38bdf8' },
      { label: 'Terkonfirmasi & Jalan', value: String(confirmed), accent: '#34d399' },
      { label: 'Permintaan Batal', value: String(cancelReq), accent: '#fb7185' },
    ];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((b) => {
      if (tab === 'pending' && !['menunggu_penawaran', 'penawaran_tersedia', 'menunggu_dp', 'menunggu_verifikasi'].includes(b.status))
        return false;
      if (tab === 'active' && !['terkonfirmasi', 'berlangsung'].includes(b.status)) return false;
      if (tab === 'done' && b.status !== 'selesai') return false;
      if (tab === 'cancel' && !['dibatalkan', 'kedaluwarsa'].includes(b.status)) return false;
      if (!q) return true;
      return `${b.code} ${b.fleet} ${b.destination} ${b.guestName} ${b.guestPhone} ${b.statusLabel}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, tab, query]);

  return (
    <div className="crud-manager">
      <div className="admin-mini-stats">
        {stats.map((st) => (
          <div className="dash-card admin-mini-stat" key={st.label}>
            <small>{st.label}</small>
            <strong style={{ color: st.accent }}>{st.value}</strong>
          </div>
        ))}
      </div>

      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter status reservasi">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                className={`crud-tab-btn ${tab === t.key ? 'active' : ''}`}
                onClick={() => setTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="crud-toolbar-right">
            <div className="crud-search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari kode, armada, tujuan, nama..."
                aria-label="Cari reservasi"
              />
            </div>

            {offlineModalSlot && (
              <button type="button" className="btn gold btn-shine" onClick={() => setShowOffline(true)}>
                + Reservasi Offline
              </button>
            )}
          </div>
        </div>
      </div>

      {filtered.length ? (
        <div className="tablebox crud-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Kode &amp; Pemesan</th>
                <th>Armada &amp; Tujuan</th>
                <th>Jadwal Mulai</th>
                <th>Status</th>
                <th>Total / DP</th>
                <th style={{ width: 160, textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td>
                    <Link href={`/admin/reservasi/${b.id}`} className="crud-row-title">
                      {b.code}
                    </Link>
                    {b.guestName ? (
                      <div className="crud-row-meta">
                        <span className="cms-cat-pill" style={{ borderColor: '#f0cf70', color: '#f0cf70' }}>
                          Tamu
                        </span>
                        <span className="crud-row-sub">
                          {b.guestName} · {b.guestPhone}
                        </span>
                      </div>
                    ) : (
                      <div className="crud-row-sub">Akun Terdaftar</div>
                    )}
                    {b.cancelRequested && (
                      <span className="cms-cat-pill" style={{ borderColor: '#f87171', color: '#fca5a5', marginTop: 4 }}>
                        Minta Batal
                      </span>
                    )}
                  </td>
                  <td>
                    <strong className="crud-row-title">{b.fleet}</strong>
                    <div className="crud-row-sub">
                      {b.destination} · {b.passengers} Seat
                    </div>
                  </td>
                  <td>{b.startLabel}</td>
                  <td>
                    <span className={`pill ${b.status}`}>{b.statusLabel}</span>
                  </td>
                  <td>
                    <strong style={{ color: '#f0cf70' }}>{b.totalLabel}</strong>
                    <div className="crud-row-sub">
                      DP {b.dpPercent ?? 20}%: {b.dpLabel}
                    </div>
                    {b.invoiceForwarded && (
                      <span
                        className="cms-cat-pill"
                        style={{ borderColor: '#34d399', color: '#34d399', marginTop: 4 }}
                      >
                        ✓ Invoice Terkirim
                      </span>
                    )}
                  </td>
                  <td>
                    <div className="crud-row-actions">
                      <button
                        type="button"
                        className="crud-act-btn act-view"
                        title="Preview cepat"
                        aria-label="Preview cepat"
                        onClick={() => setPreview(b)}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>
                      <Link
                        href={`/admin/invoice/${b.code}`}
                        className="crud-act-btn act-edit"
                        title="Cetak Invoice"
                        aria-label="Cetak Invoice"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 9V2h12v7" />
                          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                          <rect x="6" y="14" width="12" height="8" />
                        </svg>
                      </Link>
                      <Link href={`/admin/reservasi/${b.id}`} className="btn gold btn-sm">
                        Kelola
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="blank">Tidak ada reservasi yang sesuai dengan filter saat ini.</div>
      )}

      {preview && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreview(null);
          }}
        >
          <div className="modal-card modal-crud-dark">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup preview"
              onClick={() => setPreview(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className="eyebrow">Ringkasan Reservasi · {preview.code}</span>
            <h3>{preview.fleet}</h3>
            <p className="crud-modal-sub">{preview.packageName} · {preview.passengers} Penumpang</p>
            <div className="crud-preview-grid">
              <div className="crud-preview-item">
                <small>Status</small>
                <span className={`pill ${preview.status}`}>{preview.statusLabel}</span>
              </div>
              <div className="crud-preview-item">
                <small>Total / DP</small>
                <strong>{preview.totalLabel} (DP {preview.dpLabel})</strong>
              </div>
              <div className="crud-preview-item">
                <small>Mulai</small>
                <div>{preview.startLabel}</div>
              </div>
              <div className="crud-preview-item">
                <small>Selesai</small>
                <div>{preview.endLabel}</div>
              </div>
              <div className="crud-preview-item">
                <small>Penjemputan</small>
                <div>{preview.pickup}</div>
              </div>
              <div className="crud-preview-item">
                <small>Tujuan</small>
                <div>{preview.destination}</div>
              </div>
              {preview.guestName && (
                <div className="crud-preview-item field-span-2">
                  <small>Pemesan Tamu (Tanpa Login)</small>
                  <div>{preview.guestName} · WA {preview.guestPhone}</div>
                </div>
              )}
              <div className="crud-preview-item field-span-2">
                <small>Keterangan / Catatan</small>
                <div className="pre">{preview.notes || '—'}</div>
              </div>
            </div>
            <div className="modal-actions modal-actions-row" style={{ marginTop: 20 }}>
              <Link href={`/admin/reservasi/${preview.id}`} className="btn gold">
                Kelola Penuh →
              </Link>
              <button type="button" className="btn light" onClick={() => setPreview(null)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {showOffline && offlineModalSlot && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowOffline(false);
          }}
        >
          <div className="modal-card modal-crud-dark modal-crud-form">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup form"
              onClick={() => setShowOffline(false)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className="eyebrow">Input Admin</span>
            <h3>Tambah Reservasi Offline</h3>
            <p className="crud-modal-sub">
              Pilih akun pelanggan terdaftar. Aturan anti-bentrok jadwal dan tarif tetap berlaku otomatis.
            </p>
            {offlineModalSlot}
          </div>
        </div>
      )}
    </div>
  );
}
