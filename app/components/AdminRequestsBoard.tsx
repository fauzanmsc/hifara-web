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

function statusToneClass(st: string) {
  if (st === 'Permintaan Baru') return 'is-gold';
  if (st === 'Sedang Diproses' || st === 'Menunggu Konfirmasi') return 'is-sky';
  if (st === 'Dikonfirmasi' || st === 'Selesai') return 'is-emerald';
  return 'is-rose';
}

function getInitials(name: string) {
  return (
    String(name || 'CS')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'CS'
  );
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
          <h2 style={{ margin: 0 }}>Permintaan Booking Masuk</h2>
          <small>Permintaan booking dari Portal Web &amp; WhatsApp (geser tabel ke kanan untuk melihat seluruh kolom).</small>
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
        <div className="hfr-dt-shell">
          <div className="hfr-dt-scroll">
            <table className="hfr-dt-table">
              <thead>
                <tr>
                  <th>Kode Booking</th>
                  <th>Customer</th>
                  <th>Tipe Sewa</th>
                  <th>Unit Armada</th>
                  <th>Rute Perjalanan</th>
                  <th>Jadwal Sewa</th>
                  <th>Status</th>
                  <th className="dt-sticky-col">Aksi</th>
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
                  const tone = statusToneClass(r.status);
                  const { rentalType, businessName } = extractRentalTypeFromNotes(r.customer_notes);

                  return (
                    <tr key={r.booking_id}>
                      {/* 1. KODE BOOKING */}
                      <td className="dt-nowrap">
                        <div className="dt-code-stack">
                          <span className="dt-code-badge">{r.code}</span>
                          {r.invoiceForwarded && (
                            <span className="dt-mini-tag is-emerald">✓ Invoice Terkirim</span>
                          )}
                        </div>
                      </td>

                      {/* 2. CUSTOMER */}
                      <td className="dt-nowrap">
                        <div className="dt-user-cell">
                          <span className="dt-avatar" aria-hidden="true">
                            {getInitials(r.customer_name)}
                          </span>
                          <div className="dt-user-copy">
                            <strong>{r.customer_name}</strong>
                            <small>{r.customer_phone || '—'}</small>
                          </div>
                        </div>
                      </td>

                      {/* 3. TIPE SEWA */}
                      <td className="dt-nowrap">
                        <div className="dt-code-stack">
                          <span className="dt-pill-chip is-gold">{rentalType}</span>
                          {businessName && (
                            <span className="dt-mini-tag is-sky">{businessName}</span>
                          )}
                        </div>
                      </td>

                      {/* 4. UNIT ARMADA */}
                      <td className="dt-unit-col">
                        <strong className="dt-unit-name">{r.vehicle_name}</strong>
                      </td>

                      {/* 5. RUTE PERJALANAN */}
                      <td className="dt-route-col">
                        <div className="dt-route-box" title={`${r.pickup_location} → ${r.destination}`}>
                          <span className="dt-route-line">
                            <i className="dt-route-dot is-from" aria-hidden="true" />
                            <span>{r.pickup_location || '—'}</span>
                          </span>
                          <span className="dt-route-line">
                            <i className="dt-route-dot is-to" aria-hidden="true" />
                            <span>{r.destination || '—'}</span>
                          </span>
                        </div>
                      </td>

                      {/* 6. JADWAL SEWA */}
                      <td className="dt-nowrap">
                        <div className="dt-date-cell">
                          <strong>{formatDateIndo(r.start_date)}</strong>
                          <small>s/d {formatDateIndo(r.end_date)}</small>
                        </div>
                      </td>

                      {/* 7. STATUS (Single Auto-Submit Pill Select — Clean & Compact) */}
                      <td className="dt-nowrap">
                        <form action={action} className="dt-status-form">
                          <input type="hidden" name="mode" value="request_status" />
                          <input type="hidden" name="id" value={r.booking_id} />
                          <input type="hidden" name="back" value="/admin/reservasi" />
                          <div className={`dt-status-select-wrap ${tone}`}>
                            <span className="dt-status-dot" aria-hidden="true" />
                            <select
                              name="status"
                              defaultValue={r.status}
                              aria-label={`Ubah status ${r.code}`}
                              onChange={(e) => {
                                e.currentTarget.form?.requestSubmit();
                              }}
                            >
                              {STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </div>
                        </form>
                      </td>

                      {/* 8. AKSI (STICKY RIGHT COLUMN) */}
                      <td className="dt-sticky-col dt-nowrap">
                        <div className="dt-cta-group">
                          <Link
                            href={`/admin/invoice/${r.code}`}
                            className="inv-ico-btn is-inv"
                            aria-label={`Buka & Cetak Invoice ${r.code}`}
                            data-tip="Invoice"
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M6 9V2h12v7" />
                              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                              <rect x="6" y="14" width="12" height="8" />
                            </svg>
                          </Link>
                          {waNum && (
                            <a
                              href={replyUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inv-ico-btn is-wa"
                              aria-label={`Hubungi WhatsApp ${r.customer_name}`}
                              data-tip="WhatsApp"
                            >
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                              </svg>
                            </a>
                          )}
                          <button
                            type="button"
                            className="inv-ico-btn is-del"
                            aria-label={`Hapus permintaan ${r.code}`}
                            data-tip="Hapus"
                            onClick={() => setDeleteTarget(r)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
        </div>
      ) : (
        <div className="blank">Belum ada permintaan booking pada filter ini.</div>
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
