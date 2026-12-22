'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { formatDateIndo, normalizeIndonesianWa } from '../../lib/whatsapp';
import { extractRentalTypeFromNotes } from '../../lib/invoice';

export type BookingRequestRow = {
  booking_id: string;
  code: string;
  vehicle_name: string;
  vehicle_slug: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  pickup_location: string;
  destination: string;
  start_date: string;
  end_date: string;
  start_time: string;
  end_time: string;
  additional_services: string[];
  customer_notes: string;
  status: string;
  created_label: string;
  invoiceNumber?: string;
  invoiceForwarded?: boolean;
};

const STATUSES = [
  'Permintaan Baru',
  'Sedang Diproses',
  'Menunggu Konfirmasi',
  'Dikonfirmasi',
  'Selesai',
  'Dibatalkan',
];

function toneFor(st: string) {
  if (st === 'Permintaan Baru') return '#f0cf70';
  if (st === 'Sedang Diproses' || st === 'Menunggu Konfirmasi') return '#38bdf8';
  if (st === 'Dikonfirmasi' || st === 'Selesai') return '#34d399';
  return '#fb7185';
}

export default function AdminRequestsBoard({
  requests,
  action,
}: {
  requests: BookingRequestRow[];
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [tab, setTab] = useState('Semua');
  const [query, setQuery] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<BookingRequestRow | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return requests.filter((r) => {
      if (tab !== 'Semua' && r.status !== tab) return false;
      if (!q) return true;
      return `${r.code} ${r.vehicle_name} ${r.customer_name} ${r.customer_phone} ${r.pickup_location} ${r.destination} ${r.status}`
        .toLowerCase()
        .includes(q);
    });
  }, [requests, tab, query]);

  return (
    <div className="crud-manager reservasi-pane-card card">
      <div className="dash-card-head" style={{ marginBottom: 4 }}>
        <div>
          <h2 style={{ margin: 0 }}>Permintaan Booking WhatsApp</h2>
          <small>Permintaan baru dari Booking Unit (slot belum dikunci sebelum konfirmasi).</small>
        </div>
        <span className="rule-chip">{requests.length} Masuk</span>
      </div>

      <div className="crud-toolbar is-inline-toolbar">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter status permintaan">
            {['Semua', ...STATUSES].map((st) => (
              <button
                key={st}
                type="button"
                role="tab"
                aria-selected={tab === st}
                className={`crud-tab-btn ${tab === st ? 'active' : ''}`}
                onClick={() => setTab(st)}
              >
                {st}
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
                placeholder="Cari kode, customer, unit..."
                aria-label="Cari permintaan booking"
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
                <th>Kode &amp; Customer</th>
                <th>Unit &amp; Rute</th>
                <th>Jadwal</th>
                <th>Status</th>
                <th style={{ width: 146, textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => {
                const waNum = normalizeIndonesianWa(r.customer_phone);
                const replyUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(
                  `Halo ${r.customer_name}, kami dari tim HIFARA Medan menanggapi permintaan pengecekan unit *${r.vehicle_name}* (${r.code}) untuk tanggal ${formatDateIndo(
                    r.start_date
                  )}.`
                )}`;
                const color = toneFor(r.status);
                const { rentalType, businessName } = extractRentalTypeFromNotes(r.customer_notes);

                return (
                  <tr key={r.booking_id}>
                    <td>
                      <strong className="crud-row-title" style={{ whiteSpace: 'nowrap' }}>
                        {r.code}
                      </strong>
                      <div className="crud-row-sub">
                        {r.customer_name} · {r.customer_phone}
                      </div>
                      <div className="crud-row-meta" style={{ marginTop: 3 }}>
                        <span className="cms-cat-pill" style={{ borderColor: '#f0cf70', color: '#f0cf70' }}>
                          {rentalType}
                        </span>
                        {businessName && (
                          <span className="cms-cat-pill" style={{ borderColor: '#38bdf8', color: '#38bdf8' }}>
                            {businessName}
                          </span>
                        )}
                        {r.invoiceForwarded && (
                          <span className="cms-cat-pill" style={{ borderColor: '#34d399', color: '#34d399' }}>
                            ✓ Terkirim
                          </span>
                        )}
                      </div>
                    </td>
                    <td>
                      <strong className="crud-row-title">{r.vehicle_name}</strong>
                      <div className="crud-row-sub">
                        {r.pickup_location} → {r.destination}
                      </div>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <div style={{ fontSize: 12.2 }}>{formatDateIndo(r.start_date)}</div>
                      <div className="crud-row-sub">s/d {formatDateIndo(r.end_date)}</div>
                    </td>
                    <td>
                      <div className="req-status-row">
                        <span className="cms-cat-pill" style={{ borderColor: color, color }}>
                          {r.status}
                        </span>
                        <form action={action} className="req-status-inline">
                          <input type="hidden" name="mode" value="request_status" />
                          <input type="hidden" name="id" value={r.booking_id} />
                          <input type="hidden" name="back" value="/admin/reservasi" />
                          <select name="status" defaultValue={r.status} aria-label={`Status ${r.code}`}>
                            {STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                          <button type="submit" className="btn light btn-xs">
                            OK
                          </button>
                        </form>
                      </div>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <div className="crud-row-actions is-compact-actions">
                        <Link
                          href={`/admin/invoice/${r.code}`}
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
                        {waNum && (
                          <a href={replyUrl} target="_blank" rel="noreferrer" className="btn gold btn-xs">
                            WA
                          </a>
                        )}
                        <button
                          type="button"
                          className="crud-act-btn act-del"
                          title="Hapus permintaan"
                          aria-label={`Hapus permintaan ${r.code}`}
                          onClick={() => setDeleteTarget(r)}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="blank">Belum ada permintaan booking WhatsApp pada filter ini.</div>
      )}

      {deleteTarget && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDeleteTarget(null);
          }}
        >
          <div className="modal-card modal-alert tone-warning">
            <h3>Hapus Permintaan Booking?</h3>
            <p className="modal-text">
              Permintaan <strong>{deleteTarget.code}</strong> atas nama{' '}
              <strong>{deleteTarget.customer_name}</strong> ({deleteTarget.vehicle_name}) akan
              dihapus permanen dari daftar.
            </p>
            <div className="modal-actions modal-actions-row">
              <button type="button" className="btn light" onClick={() => setDeleteTarget(null)}>
                Batal
              </button>
              <form action={action}>
                <input type="hidden" name="mode" value="request_delete" />
                <input type="hidden" name="id" value={deleteTarget.booking_id} />
                <input type="hidden" name="code" value={deleteTarget.code} />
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
