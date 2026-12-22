'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { formatDateIndo, normalizeIndonesianWa } from '../../lib/whatsapp';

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
  const [preview, setPreview] = useState<BookingRequestRow | null>(null);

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
    <div className="crud-manager" style={{ marginBottom: 28 }}>
      <div className="dash-card-head" style={{ marginBottom: 2 }}>
        <div>
          <h2 style={{ margin: 0 }}>Permintaan Booking WhatsApp</h2>
          <small>
            Permintaan baru dari halaman Booking Unit tidak mengunci slot armada sebelum Anda konfirmasi.
          </small>
        </div>
        <span className="rule-chip">{requests.length} Permintaan</span>
      </div>

      <div className="crud-toolbar card">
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
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari kode, customer, unit, lokasi..."
                aria-label="Cari permintaan booking"
              />
            </div>
          </div>
        </div>
      </div>

      {filtered.length ? (
        <div className="tablebox crud-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Kode &amp; Customer</th>
                <th>Unit &amp; Rute</th>
                <th>Jadwal (WIB)</th>
                <th>Status Permintaan</th>
                <th style={{ width: 210, textAlign: 'right' }}>Tindakan</th>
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

                return (
                  <tr key={r.booking_id}>
                    <td>
                      <strong className="crud-row-title">{r.code}</strong>
                      <div className="crud-row-sub">
                        {r.customer_name} · {r.customer_phone}
                      </div>
                      {r.customer_email && <div className="crud-row-sub">{r.customer_email}</div>}
                      {r.invoiceForwarded && (
                        <span
                          className="cms-cat-pill"
                          style={{ borderColor: '#34d399', color: '#34d399', marginTop: 4 }}
                        >
                          ✓ Invoice Terkirim
                        </span>
                      )}
                    </td>
                    <td>
                      <strong className="crud-row-title">{r.vehicle_name}</strong>
                      <div className="crud-row-sub">
                        {r.pickup_location} → {r.destination}
                      </div>
                      {r.additional_services.length > 0 && (
                        <div className="crud-row-sub">
                          + {r.additional_services.join(', ')}
                        </div>
                      )}
                    </td>
                    <td>
                      <div style={{ fontSize: 13 }}>
                        {formatDateIndo(r.start_date)} ({r.start_time})
                      </div>
                      <div className="crud-row-sub">
                        s/d {formatDateIndo(r.end_date)} ({r.end_time})
                      </div>
                    </td>
                    <td>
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
                        <button type="submit" className="btn light btn-sm">
                          Simpan
                        </button>
                      </form>
                    </td>
                    <td>
                      <div className="crud-row-actions">
                        <button
                          type="button"
                          className="crud-act-btn act-view"
                          title="Lihat detail lengkap"
                          aria-label="Lihat detail lengkap"
                          onClick={() => setPreview(r)}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </button>
                        <Link
                          href={`/admin/invoice/${r.code}`}
                          className="crud-act-btn act-edit"
                          title="Buat / Cetak Invoice PDF A5"
                          aria-label="Buat / Cetak Invoice PDF A5"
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
                            className="btn gold btn-sm"
                          >
                            Balas WA
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="blank">
          Belum ada permintaan booking WhatsApp pada filter ini.
        </div>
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
              aria-label="Tutup detail"
              onClick={() => setPreview(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className="eyebrow">Permintaan Booking · {preview.code}</span>
            <h3>{preview.vehicle_name}</h3>
            <p className="crud-modal-sub">
              Diajukan pada {preview.created_label} · Status: {preview.status}
            </p>
            <div className="crud-preview-grid">
              <div className="crud-preview-item">
                <small>Nama Customer</small>
                <strong>{preview.customer_name}</strong>
              </div>
              <div className="crud-preview-item">
                <small>WhatsApp / Email</small>
                <div>
                  {preview.customer_phone}
                  {preview.customer_email ? ` · ${preview.customer_email}` : ''}
                </div>
              </div>
              <div className="crud-preview-item">
                <small>Mulai</small>
                <div>
                  {formatDateIndo(preview.start_date)} · {preview.start_time} WIB
                </div>
              </div>
              <div className="crud-preview-item">
                <small>Selesai</small>
                <div>
                  {formatDateIndo(preview.end_date)} · {preview.end_time} WIB
                </div>
              </div>
              <div className="crud-preview-item">
                <small>Lokasi Penjemputan</small>
                <div>{preview.pickup_location}</div>
              </div>
              <div className="crud-preview-item">
                <small>Tujuan Perjalanan</small>
                <div>{preview.destination}</div>
              </div>
              <div className="crud-preview-item field-span-2">
                <small>Layanan Tambahan</small>
                <div>
                  {preview.additional_services.length
                    ? preview.additional_services.join(' · ')
                    : 'Tidak ada'}
                </div>
              </div>
              <div className="crud-preview-item field-span-2">
                <small>Catatan Customer</small>
                <div className="pre">{preview.customer_notes || '—'}</div>
              </div>
            </div>
            <div className="modal-actions modal-actions-row" style={{ marginTop: 20 }}>
              <button type="button" className="btn light" onClick={() => setPreview(null)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
