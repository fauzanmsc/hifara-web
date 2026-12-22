'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { formatInvoiceDateShort, formatInvoiceRp } from '../../lib/invoice';

export type AdminInvoiceRow = {
  sourceType: 'booking' | 'request';
  sourceCode: string;
  invoiceNumber: string;
  isSaved: boolean;
  customerName: string;
  customerPhone: string;
  itemSummary: string;
  invoiceDate: string;
  totalPayment: number;
  grandTotal: number;
  dpPercent: number;
  dpAmount: number;
  paidAmount: number;
  paymentStatus: 'MENUNGGU PEMBAYARAN' | 'DP DITERIMA' | 'LUNAS';
  forwarded: boolean;
  forwardedAtLabel: string;
  waShareUrl: string;
};

export default function AdminInvoicesBoard({
  rows,
  action,
}: {
  rows: AdminInvoiceRow[];
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [filter, setFilter] = useState<'all' | 'forwarded' | 'pending'>('all');
  const [query, setQuery] = useState('');

  const stats = useMemo(() => {
    const forwarded = rows.filter((r) => r.forwarded).length;
    const pending = rows.length - forwarded;
    const totalVal = rows.reduce((s, r) => s + r.grandTotal, 0);
    const totalPaid = rows.reduce((s, r) => s + r.paidAmount, 0);
    return { total: rows.length, forwarded, pending, totalVal, totalPaid };
  }, [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter === 'forwarded' && !r.forwarded) return false;
      if (filter === 'pending' && r.forwarded) return false;
      if (!q) return true;
      return `${r.invoiceNumber} ${r.sourceCode} ${r.customerName} ${r.customerPhone} ${r.itemSummary}`
        .toLowerCase()
        .includes(q);
    });
  }, [rows, filter, query]);

  return (
    <div className="crud-manager">
      <div className="admin-mini-stats is-compact-4">
        <div className="dash-card admin-mini-stat">
          <small>Total Invoice</small>
          <strong style={{ color: '#f0cf70' }}>{stats.total}</strong>
        </div>
        <div className="dash-card admin-mini-stat">
          <small>Sudah Diteruskan</small>
          <strong style={{ color: '#34d399' }}>{stats.forwarded}</strong>
        </div>
        <div className="dash-card admin-mini-stat">
          <small>Belum Diteruskan</small>
          <strong style={{ color: '#38bdf8' }}>{stats.pending}</strong>
        </div>
        <div className="dash-card admin-mini-stat">
          <small>Pemasukan Masuk</small>
          <strong style={{ color: '#34d399' }}>{formatInvoiceRp(stats.totalPaid)}</strong>
        </div>
      </div>

      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter status pengiriman invoice">
            {[
              { key: 'all', label: 'Semua' },
              { key: 'pending', label: 'Belum Diteruskan' },
              { key: 'forwarded', label: 'Sudah Diteruskan' },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={filter === t.key}
                className={`crud-tab-btn ${filter === t.key ? 'active' : ''}`}
                onClick={() => setFilter(t.key as 'all' | 'forwarded' | 'pending')}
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
                placeholder="Cari no. invoice, customer..."
                aria-label="Cari invoice"
              />
            </div>
          </div>
        </div>
      </div>

      {filtered.length ? (
        <div className="tablebox crud-table-wrap card-scroll-body">
          <table className="inv-compact-table">
            <thead>
              <tr>
                <th>Invoice &amp; Customer</th>
                <th>Tagihan &amp; Bayar</th>
                <th>Status Teruskan</th>
                <th style={{ width: 175, textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => {
                const payTone =
                  row.paymentStatus === 'LUNAS'
                    ? { b: '#34d399', c: '#34d399', lbl: 'Lunas' }
                    : row.paymentStatus === 'DP DITERIMA'
                    ? { b: '#38bdf8', c: '#38bdf8', lbl: 'DP Diterima' }
                    : { b: '#f0cf70', c: '#f0cf70', lbl: 'Belum Bayar' };
                return (
                  <tr key={row.sourceCode}>
                    <td>
                      <div className="inv-row-head">
                        <Link href={`/admin/invoice/${row.sourceCode}`} className="crud-row-title">
                          {row.invoiceNumber}
                        </Link>
                        <span className="crud-row-sub">· {formatInvoiceDateShort(row.invoiceDate)}</span>
                      </div>
                      <div className="crud-row-sub">
                        <strong>{row.customerName}</strong> — {row.itemSummary}
                      </div>
                    </td>
                    <td>
                      <div className="inv-row-head">
                        <strong style={{ color: '#f0cf70', fontSize: 12.6 }}>
                          {formatInvoiceRp(row.grandTotal)}
                        </strong>
                        <span
                          className="cms-cat-pill"
                          style={{ borderColor: payTone.b, color: payTone.c }}
                        >
                          {payTone.lbl}
                        </span>
                      </div>
                      <div className="crud-row-sub">
                        DP {row.dpPercent}% ({formatInvoiceRp(row.dpAmount)})
                        {row.paidAmount > 0 ? ` · Masuk ${formatInvoiceRp(row.paidAmount)}` : ''}
                      </div>
                    </td>
                    <td>
                      <form action={action} style={{ display: 'inline-block' }}>
                        <input type="hidden" name="mode" value="toggle_invoice_forwarded" />
                        <input type="hidden" name="code" value={row.sourceCode} />
                        <input type="hidden" name="forwarded" value={row.forwarded ? '0' : '1'} />
                        <input type="hidden" name="back" value="/admin/invoice" />
                        <button
                          type="submit"
                          className={`inv-list-check-btn is-compact-check ${row.forwarded ? 'is-checked' : ''}`}
                          title="Klik untuk ubah status penerusan ke customer"
                        >
                          <span className="inv-check-box" aria-hidden="true">
                            {row.forwarded ? '✓' : ''}
                          </span>
                          <span>{row.forwarded ? 'Terkirim' : 'Belum'}</span>
                        </button>
                      </form>
                    </td>
                    <td>
                      <div className="crud-row-actions is-compact-actions">
                        <a
                          href={row.waShareUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="crud-act-btn act-wa"
                          title="Share Invoice ke WA Customer"
                          aria-label="Share Invoice ke WA Customer"
                        >
                          WA
                        </a>
                        <Link href="/admin/pembayaran" className="btn light btn-xs" title="Kelola Pembayaran">
                          Bayar
                        </Link>
                        <Link href={`/admin/invoice/${row.sourceCode}`} className="btn gold btn-xs">
                          Invoice
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="blank">Belum ada data reservasi atau permintaan untuk dibuatkan invoice.</div>
      )}
    </div>
  );
}
