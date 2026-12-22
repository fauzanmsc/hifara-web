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
          <small>Riwayat transaksi, invoice, dan reservasi offline internal.</small>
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
        <div className="tablebox crud-table-wrap card-scroll-body">
          <table>
            <thead>
              <tr>
                <th>Kode &amp; Pemesan</th>
                <th>Armada &amp; Tujuan</th>
                <th>Jadwal</th>
                <th>Status</th>
                <th>Total &amp; DP</th>
                <th style={{ width: 156, textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td>
                    <Link href={`/admin/reservasi/${b.id}`} className="crud-row-title" style={{ whiteSpace: 'nowrap' }}>
                      {b.code}
                    </Link>
                    {b.guestName ? (
                      <div className="crud-row-sub">
                        {b.guestName} · {b.guestPhone}
                      </div>
                    ) : (
                      <div className="crud-row-sub">Akun Terdaftar</div>
                    )}
                    {b.cancelRequested && (
                      <span className="cms-cat-pill" style={{ borderColor: '#f87171', color: '#fca5a5', marginTop: 3 }}>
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
                  <td style={{ whiteSpace: 'nowrap' }}>{b.startLabel}</td>
                  <td>
                    <span className={`pill ${b.status}`}>{b.statusLabel}</span>
                    {b.invoiceForwarded && (
                      <div style={{ marginTop: 3 }}>
                        <span className="cms-cat-pill" style={{ borderColor: '#34d399', color: '#34d399' }}>
                          ✓ Invoice Terkirim
                        </span>
                      </div>
                    )}
                  </td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <strong style={{ color: '#f0cf70', fontSize: 12.4 }}>{b.totalLabel}</strong>
                    <div className="crud-row-sub">
                      DP {b.dpPercent ?? 20}% · {b.dpLabel}
                    </div>
                  </td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <div className="crud-row-actions is-compact-actions">
                      <Link
                        href={`/admin/invoice/${b.code}`}
                        className="crud-act-btn act-edit"
                        title="Cetak Invoice"
                        aria-label="Cetak Invoice"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 9V2h12v7" />
                          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                          <rect x="6" y="14" width="12" height="8" />
                        </svg>
                      </Link>
                      <Link href={`/admin/reservasi/${b.id}`} className="btn gold btn-xs">
                        Kelola
                      </Link>
                      {action && (
                        <button
                          type="button"
                          className="crud-act-btn act-del"
                          title="Hapus reservasi"
                          aria-label={`Hapus reservasi ${b.code}`}
                          onClick={() => setDeleteTarget(b)}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
