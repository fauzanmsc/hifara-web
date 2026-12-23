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
  { key: 'active', label: 'Aktif' },
  { key: 'done', label: 'Selesai' },
  { key: 'cancel', label: 'Batal' },
];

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

export default function AdminBookingsBoard({
  items,
  action,
}: {
  items: BookingItem[];
  action?: (formData: FormData) => void | Promise<void>;
}) {
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<BookingItem | null>(null);

  const stats = useMemo(() => {
    const pending = items.filter((b) =>
      ['menunggu_penawaran', 'penawaran_tersedia', 'menunggu_dp', 'menunggu_verifikasi'].includes(b.status)
    ).length;
    const confirmed = items.filter((b) => ['terkonfirmasi', 'berlangsung'].includes(b.status)).length;
    const cancelReq = items.filter((b) => b.cancelRequested).length;
    return [
      { label: 'Total', value: String(items.length), accent: '#f0cf70' },
      { label: 'Menunggu', value: String(pending), accent: '#38bdf8' },
      { label: 'Aktif', value: String(confirmed), accent: '#34d399' },
      { label: 'Minta Batal', value: String(cancelReq), accent: '#fb7185' },
    ];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((b) => {
      if (
        tab === 'pending' &&
        !['menunggu_penawaran', 'penawaran_tersedia', 'menunggu_dp', 'menunggu_verifikasi'].includes(b.status)
      )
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
    <div className="crud-manager reservasi-pane-card card">
      <div className="dash-card-head" style={{ marginBottom: 4 }}>
        <div>
          <h2 style={{ margin: 0 }}>Reservasi Terkonfirmasi &amp; Transaksi</h2>
          <small>Riwayat transaksi, invoice, dan reservasi offline internal (geser tabel ke kanan untuk kolom lainnya).</small>
        </div>
        <span className="rule-chip">{items.length} Data</span>
      </div>

      <div className="admin-mini-stats is-compact-4">
        {stats.map((st) => (
          <div className="dash-card admin-mini-stat" key={st.label}>
            <small>{st.label}</small>
            <strong style={{ color: st.accent }}>{st.value}</strong>
          </div>
        ))}
      </div>

      <div className="crud-toolbar is-inline-toolbar">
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
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari kode, armada, tujuan..."
                aria-label="Cari reservasi"
              />
            </div>
          </div>
        </div>
      </div>

      {filtered.length ? (
        <div className="hfr-dt-shell">
          <div className="hfr-dt-scroll">
            <table className="hfr-dt-table">
              <thead>
                <tr>
                  <th>Kode Booking</th>
                  <th>Pemesan</th>
                  <th>Armada</th>
                  <th>Tujuan</th>
                  <th>Jadwal</th>
                  <th>Total &amp; DP</th>
                  <th>Status</th>
                  <th className="dt-sticky-col">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => (
                  <tr key={b.id}>
                    <td className="dt-nowrap">
                      <div className="dt-code-stack">
                        <Link href={`/admin/reservasi/${b.id}`} className="dt-code-badge">
                          {b.code}
                        </Link>
                        {b.cancelRequested && (
                          <span className="dt-mini-tag is-rose">Minta Batal</span>
                        )}
                      </div>
                    </td>

                    <td className="dt-nowrap">
                      <div className="dt-user-cell">
                        <span className="dt-avatar" aria-hidden="true">
                          {getInitials(b.guestName || 'AK')}
                        </span>
                        <div className="dt-user-copy">
                          <strong>{b.guestName || 'Akun Terdaftar'}</strong>
                          <small>{b.guestPhone || 'Pelanggan Portal'}</small>
                        </div>
                      </div>
                    </td>

                    <td className="dt-unit-col">
                      <strong className="dt-unit-name">{b.fleet}</strong>
                      <div className="dt-sub-muted">{b.passengers} Seat · {b.packageName}</div>
                    </td>

                    <td className="dt-route-col">
                      <div className="dt-route-box" title={b.destination}>
                        <span className="dt-route-line">
                          <i className="dt-route-dot is-to" aria-hidden="true" />
                          <span>{b.destination || '—'}</span>
                        </span>
                      </div>
                    </td>

                    <td className="dt-nowrap">
                      <div className="dt-date-cell">
                        <strong>{b.startLabel}</strong>
                      </div>
                    </td>

                    <td className="dt-nowrap">
                      <div className="dt-amount-cell">
                        <strong>{b.totalLabel}</strong>
                        <small>
                          DP {b.dpPercent ?? 20}% · {b.dpLabel}
                        </small>
                      </div>
                    </td>

                    <td className="dt-nowrap">
                      <div className="dt-code-stack">
                        <span className={`pill ${b.status}`}>{b.statusLabel}</span>
                        {b.invoiceForwarded && (
                          <span className="dt-mini-tag is-emerald">✓ Invoice Terkirim</span>
                        )}
                      </div>
                    </td>

                    <td className="dt-sticky-col dt-nowrap">
                      <div className="dt-cta-group">
                        <Link
                          href={`/admin/invoice/${b.code}`}
                          className="inv-ico-btn is-inv"
                          aria-label={`Buka & Cetak Invoice ${b.code}`}
                          data-tip="Invoice"
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 9V2h12v7" />
                            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                            <rect x="6" y="14" width="12" height="8" />
                          </svg>
                        </Link>
                        <Link
                          href={`/admin/reservasi/${b.id}`}
                          className="inv-ico-btn is-pay"
                          aria-label={`Kelola Reservasi ${b.code}`}
                          data-tip="Kelola"
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                          </svg>
                        </Link>
                        {action && (
                          <button
                            type="button"
                            className="inv-ico-btn is-del"
                            aria-label={`Hapus reservasi ${b.code}`}
                            data-tip="Hapus"
                            onClick={() => setDeleteTarget(b)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="blank">Tidak ada reservasi yang sesuai dengan filter saat ini.</div>
      )}

      {deleteTarget && action && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDeleteTarget(null);
          }}
        >
          <div className="modal-card modal-alert tone-warning">
            <h3>Hapus Data Reservasi?</h3>
            <p className="modal-text">
              Reservasi <strong>{deleteTarget.code}</strong> ({deleteTarget.fleet}) beserta slot
              jadwal, pembayaran, dan invoice terkait akan dihapus permanen dari database.
            </p>
            <div className="modal-actions modal-actions-row">
              <button type="button" className="btn light" onClick={() => setDeleteTarget(null)}>
                Batal
              </button>
              <form action={action}>
                <input type="hidden" name="mode" value="booking_delete" />
                <input type="hidden" name="id" value={deleteTarget.id} />
                <input type="hidden" name="back" value="/admin/reservasi" />
                <button type="submit" className="btn danger">
                  Ya, Hapus Permanen
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
