'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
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

function ForwardedSwitch({
  forwarded,
  invoiceNumber,
}: {
  forwarded: boolean;
  invoiceNumber: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      role="switch"
      aria-checked={forwarded}
      disabled={pending}
      className={`inv-switch-btn ${forwarded ? 'is-on' : ''} ${pending ? 'is-pending' : ''}`}
      title={
        forwarded
          ? `Invoice ${invoiceNumber} sudah diteruskan — klik untuk ubah ke Belum`
          : `Invoice ${invoiceNumber} belum diteruskan — klik untuk tandai Terkirim`
      }
      aria-label={`Status teruskan invoice ${invoiceNumber}: ${forwarded ? 'Terkirim' : 'Belum'}`}
    >
      <span className="inv-switch-track" aria-hidden="true">
        <span className="inv-switch-thumb" />
      </span>
      <span className="inv-switch-label">
        {pending ? 'Menyimpan…' : forwarded ? 'Terkirim' : 'Belum'}
      </span>
    </button>
  );
}

function getInitials(name: string): string {
  return (
    String(name || 'HF')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'HF'
  );
}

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
    <div className="crud-manager inv-board-root">
      {/* 4 KPI CARDS — PROMINENT HERO ICON FIRST, THEN CARD DETAILS */}
      <div className="inv-kpi-grid">
        <div className="inv-kpi-card is-gold">
          <div className="inv-kpi-ico is-gold" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="8" y1="13" x2="16" y2="13" />
              <line x1="8" y1="17" x2="13" y2="17" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Total Invoice</span>
            <strong className="inv-kpi-val is-gold">{stats.total}</strong>
            <span className="inv-kpi-sub">Dokumen tagihan terdaftar</span>
          </div>
        </div>

        <div className="inv-kpi-card is-emerald">
          <div className="inv-kpi-ico is-emerald" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13" />
              <path d="m22 2-7 20-4-9-9-4 20-7z" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Sudah Diteruskan</span>
            <strong className="inv-kpi-val is-emerald">{stats.forwarded}</strong>
            <span className="inv-kpi-sub">Terkirim ke customer</span>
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
            <span className="inv-kpi-label">Belum Diteruskan</span>
            <strong className="inv-kpi-val is-sky">{stats.pending}</strong>
            <span className="inv-kpi-sub">Menunggu pengiriman</span>
          </div>
        </div>

        <div className="inv-kpi-card is-wallet">
          <div className="inv-kpi-ico is-wallet" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
              <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Pemasukan Masuk</span>
            <strong className="inv-kpi-val is-emerald">{formatInvoiceRp(stats.totalPaid)}</strong>
            <span className="inv-kpi-sub">
              Dari total {formatInvoiceRp(stats.totalVal)}
            </span>
          </div>
        </div>
      </div>

      {/* MODERN FILTER & SEARCH TOOLBAR */}
      <div className="crud-toolbar card inv-toolbar">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter status pengiriman invoice">
            {[
              { key: 'all', label: 'Semua', count: stats.total },
              { key: 'pending', label: 'Belum Diteruskan', count: stats.pending },
              { key: 'forwarded', label: 'Sudah Diteruskan', count: stats.forwarded },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={filter === t.key}
                className={`crud-tab-btn ${filter === t.key ? 'active' : ''}`}
                onClick={() => setFilter(t.key as 'all' | 'forwarded' | 'pending')}
              >
                <span>{t.label}</span>
                <span className="inv-tab-count">{t.count}</span>
              </button>
            ))}
          </div>

          <div className="crud-toolbar-right">
            <div className="crud-search inv-search-box">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari no. invoice, customer, unit..."
                aria-label="Cari invoice"
              />
            </div>
          </div>
        </div>
      </div>

      {/* RESPONSIVE DATA LIST (DESKTOP MODERN TABLE -> MOBILE CARDS) */}
      {filtered.length ? (
        <div className="inv-board-shell">
          <div className="inv-board-head" aria-hidden="true">
            <span>Invoice &amp; Customer</span>
            <span>Tagihan &amp; Pembayaran</span>
            <span>Status Teruskan</span>
            <span style={{ textAlign: 'right' }}>Aksi</span>
          </div>

          <div className="inv-board-rows">
            {filtered.map((row) => {
              const payTone =
                row.paymentStatus === 'LUNAS'
                  ? { cls: 'is-paid', lbl: 'Lunas' }
                  : row.paymentStatus === 'DP DITERIMA'
                  ? { cls: 'is-dp', lbl: 'DP Diterima' }
                  : { cls: 'is-unpaid', lbl: 'Belum Bayar' };

              const pct =
                row.grandTotal > 0
                  ? Math.min(100, Math.max(0, Math.round((row.paidAmount / row.grandTotal) * 100)))
                  : 0;

              return (
                <article key={row.sourceCode} className="inv-board-item">
                  {/* Col 1: Invoice & Customer */}
                  <div className="inv-col-customer">
                    <div className="inv-cust-avatar" aria-hidden="true">
                      {getInitials(row.customerName)}
                    </div>
                    <div className="inv-cust-meta">
                      <div className="inv-row-top-meta">
                        <Link href={`/admin/invoice/${row.sourceCode}`} className="inv-num-link">
                          {row.invoiceNumber}
                        </Link>
                        <span className="inv-date-chip">
                          {formatInvoiceDateShort(row.invoiceDate)}
                        </span>
                      </div>
                      <div className="inv-cust-name">{row.customerName}</div>
                      <div className="inv-item-summary">{row.itemSummary}</div>
                    </div>
                  </div>

                  {/* Col 2: Tagihan & Bayar + Progress Bar */}
                  <div className="inv-col-billing">
                    <div className="inv-billing-top">
                      <strong className="inv-grand-total">
                        {formatInvoiceRp(row.grandTotal)}
                      </strong>
                      <span className={`inv-pay-pill ${payTone.cls}`}>
                        <span className="inv-pay-dot" aria-hidden="true" />
                        {payTone.lbl}
                      </span>
                    </div>
                    <div className="inv-progress-track" aria-label={`Terbayar ${pct}%`}>
                      <div
                        className={`inv-progress-fill ${payTone.cls}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="inv-billing-sub">
                      <span>
                        DP {row.dpPercent}% ({formatInvoiceRp(row.dpAmount)})
                      </span>
                      {row.paidAmount > 0 && (
                        <span className="inv-paid-highlight">
                          Masuk {formatInvoiceRp(row.paidAmount)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Col 3: Switch Mode Edit Status Teruskan */}
                  <div className="inv-col-switch">
                    <form action={action} className="inv-switch-form">
                      <input type="hidden" name="mode" value="toggle_invoice_forwarded" />
                      <input type="hidden" name="code" value={row.sourceCode} />
                      <input type="hidden" name="forwarded" value={row.forwarded ? '0' : '1'} />
                      <input type="hidden" name="back" value="/admin/invoice" />
                      <ForwardedSwitch
                        forwarded={row.forwarded}
                        invoiceNumber={row.invoiceNumber}
                      />
                    </form>
                    {row.forwarded && row.forwardedAtLabel && (
                      <small className="inv-forwarded-time">{row.forwardedAtLabel}</small>
                    )}
                  </div>

                  {/* Col 4: Compact Icon-Only Action Buttons */}
                  <div className="inv-col-actions">
                    <a
                      href={row.waShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inv-ico-btn is-wa"
                      title="Kirim Invoice via WhatsApp"
                      aria-label={`Kirim invoice ${row.invoiceNumber} via WhatsApp`}
                      data-tip="Share WA"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                    </a>

                    <Link
                      href="/admin/pembayaran"
                      className="inv-ico-btn is-pay"
                      title="Kelola Pembayaran & DP"
                      aria-label={`Kelola pembayaran invoice ${row.invoiceNumber}`}
                      data-tip="Pembayaran"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="5" width="20" height="14" rx="2" />
                        <line x1="2" y1="10" x2="22" y2="10" />
                      </svg>
                    </Link>

                    <Link
                      href={`/admin/invoice/${row.sourceCode}`}
                      className="inv-ico-btn is-doc"
                      title="Buka & Cetak Invoice"
                      aria-label={`Buka detail invoice ${row.invoiceNumber}`}
                      data-tip="Buka Invoice"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <path d="M9 15h6" />
                        <path d="M9 11h3" />
                      </svg>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="blank inv-empty-state">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          <span>
            {query || filter !== 'all'
              ? 'Tidak ada invoice yang cocok dengan filter atau pencarian Anda.'
              : 'Belum ada data reservasi atau permintaan untuk dibuatkan invoice.'}
          </span>
        </div>
      )}
    </div>
  );
}
