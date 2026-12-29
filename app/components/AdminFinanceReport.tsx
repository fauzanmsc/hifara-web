'use client';
import { useMemo, useState } from 'react';
import ModernDatePicker from './ModernDatePicker';
import type { FinanceLedgerEntry } from '../../lib/ops-types';
import { formatInvoiceDateShort, formatInvoiceRp } from '../../lib/invoice';

export type FinanceReportMode = 'income' | 'expense' | 'full';

export default function AdminFinanceReport({
  entries,
  mode = 'full',
}: {
  entries: FinanceLedgerEntry[];
  mode?: FinanceReportMode;
}) {
  const [subFilter, setSubFilter] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [query, setQuery] = useState('');

  // Scope entries strictly to the active page mode
  const scopedEntries = useMemo(() => {
    if (mode === 'income') return entries.filter((e) => e.income > 0);
    if (mode === 'expense') return entries.filter((e) => e.expense > 0);
    return entries;
  }, [entries, mode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scopedEntries.filter((e) => {
      if (mode === 'full') {
        if (subFilter === 'income' && e.income <= 0) return false;
        if (subFilter === 'expense' && e.expense <= 0) return false;
      } else if (mode === 'income') {
        const st = e.statusLabel.toLowerCase();
        if (subFilter === 'lunas' && !st.includes('lunas') && !st.includes('diterima')) return false;
        if (subFilter === 'lunas' && st.includes('dp')) return false;
        if (subFilter === 'dp' && !st.includes('dp')) return false;
      } else if (mode === 'expense') {
        if (subFilter === 'driver' && e.category !== 'Upah Driver') return false;
        if (subFilter === 'bbm' && e.category !== 'Pengeluaran BBM') return false;
      }

      if (dateFrom && e.date < dateFrom) return false;
      if (dateTo && e.date > dateTo) return false;
      if (!q) return true;
      return `${e.date} ${e.detail} ${e.recipient} ${e.category} ${e.statusLabel}`
        .toLowerCase()
        .includes(q);
    });
  }, [scopedEntries, mode, subFilter, dateFrom, dateTo, query]);

  const metrics = useMemo(() => {
    const totalIncome = filtered.reduce((s, e) => s + e.income, 0);
    const totalExpense = filtered.reduce((s, e) => s + e.expense, 0);
    const netBalance = totalIncome - totalExpense;

    const lunasItems = filtered.filter(
      (e) => e.income > 0 && !e.statusLabel.toLowerCase().includes('dp')
    );
    const dpItems = filtered.filter(
      (e) => e.income > 0 && e.statusLabel.toLowerCase().includes('dp')
    );
    const lunasTotal = lunasItems.reduce((s, e) => s + e.income, 0);
    const dpTotal = dpItems.reduce((s, e) => s + e.income, 0);
    const avgIncome = filtered.length > 0 ? Math.round(totalIncome / filtered.length) : 0;

    const wageItems = filtered.filter((e) => e.category === 'Upah Driver');
    const bbmItems = filtered.filter((e) => e.category === 'Pengeluaran BBM');
    const wageTotal = wageItems.reduce((s, e) => s + e.expense, 0);
    const bbmTotal = bbmItems.reduce((s, e) => s + e.expense, 0);

    return {
      totalIncome,
      totalExpense,
      netBalance,
      lunasCount: lunasItems.length,
      lunasTotal,
      dpCount: dpItems.length,
      dpTotal,
      avgIncome,
      wageCount: wageItems.length,
      wageTotal,
      bbmCount: bbmItems.length,
      bbmTotal,
    };
  }, [filtered]);

  const tabOptions =
    mode === 'income'
      ? [
          { key: 'all', label: 'Semua Pemasukan' },
          { key: 'lunas', label: 'Pelunasan / Lunas' },
          { key: 'dp', label: 'DP Diterima' },
        ]
      : mode === 'expense'
      ? [
          { key: 'all', label: 'Semua Pengeluaran' },
          { key: 'driver', label: 'Upah Driver' },
          { key: 'bbm', label: 'Pengeluaran BBM' },
        ]
      : [
          { key: 'all', label: 'Semua Mutasi' },
          { key: 'income', label: 'Pemasukan' },
          { key: 'expense', label: 'Pengeluaran' },
        ];

  const handleExportCsv = () => {
    const esc = (v: unknown) => {
      const s = String(v ?? '').replace(/\r?\n/g, ' ');
      return /[",;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };

    let rows: string[] = [];
    const todayIso = new Date().toISOString().slice(0, 10);
    let filename = `laporan-keuangan-hifara-${todayIso}.csv`;

    if (mode === 'income') {
      filename = `rekap-pemasukan-hifara-${todayIso}.csv`;
      const headers = ['Tanggal', 'Detail Transaksi', 'Pelanggan / Sumber', 'Status', 'Pemasukan'];
      rows = [
        headers.map(esc).join(','),
        ...filtered.map((e) =>
          [e.date, e.detail, e.recipient, e.statusLabel, e.income].map(esc).join(',')
        ),
        ['', 'TOTAL PEMASUKAN', '', '', metrics.totalIncome].map(esc).join(','),
      ];
    } else if (mode === 'expense') {
      filename = `rekap-pengeluaran-hifara-${todayIso}.csv`;
      const headers = ['Tanggal', 'Kategori', 'Detail Transaksi', 'Penerima', 'Status', 'Pengeluaran'];
      rows = [
        headers.map(esc).join(','),
        ...filtered.map((e) =>
          [e.date, e.category, e.detail, e.recipient, e.statusLabel, e.expense].map(esc).join(',')
        ),
        ['', '', 'TOTAL PENGELUARAN', '', '', metrics.totalExpense].map(esc).join(','),
      ];
    } else {
      const headers = ['Tanggal', 'Detail Transaksi', 'Penerima', 'Pengeluaran', 'Pemasukan'];
      rows = [
        headers.map(esc).join(','),
        ...filtered.map((e) =>
          [
            e.date,
            e.detail,
            e.recipient,
            e.expense > 0 ? e.expense : 0,
            e.income > 0 ? e.income : 0,
          ]
            .map(esc)
            .join(',')
        ),
        ['', 'TOTAL', '', metrics.totalExpense, metrics.totalIncome].map(esc).join(','),
        ['', 'SALDO / LABA BERSIH', '', '', metrics.netBalance].map(esc).join(','),
      ];
    }

    const blob = new Blob(['\uFEFF' + rows.join('\r\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const printTitle =
    mode === 'income'
      ? 'REKAP PEMASUKAN — HIFARA CAR RENTAL & TRAVEL'
      : mode === 'expense'
      ? 'REKAP PENGELUARAN — HIFARA CAR RENTAL & TRAVEL'
      : 'LAPORAN KEUANGAN — HIFARA CAR RENTAL & TRAVEL';

  return (
    <div className="crud-manager inv-board-root finance-report-root">
      {/* PRINT HEADER */}
      <div className="finance-print-header">
        <h2>{printTitle}</h2>
        <p>
          PT. Hilya Fathiyah Rachmat Group · Periode:{' '}
          {dateFrom || dateTo ? `${dateFrom || 'Awal'} s/d ${dateTo || 'Sekarang'}` : 'Semua Periode'}
        </p>
      </div>

      {/* 4 CONTEXT-SPECIFIC KPI CARDS */}
      {mode === 'income' && (
        <div className="inv-kpi-grid no-print">
          <div className="inv-kpi-card is-emerald">
            <div className="inv-kpi-ico is-emerald" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Total Pemasukan</span>
              <strong className="inv-kpi-val is-emerald">{formatInvoiceRp(metrics.totalIncome)}</strong>
              <span className="inv-kpi-sub">{filtered.length} transaksi pemasukan</span>
            </div>
          </div>

          <div className="inv-kpi-card is-sky">
            <div className="inv-kpi-ico is-sky" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Pelunasan / Lunas</span>
              <strong className="inv-kpi-val is-sky">{formatInvoiceRp(metrics.lunasTotal)}</strong>
              <span className="inv-kpi-sub">{metrics.lunasCount} transaksi lunas</span>
            </div>
          </div>

          <div className="inv-kpi-card is-gold">
            <div className="inv-kpi-ico is-gold" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Down Payment (DP)</span>
              <strong className="inv-kpi-val is-gold">{formatInvoiceRp(metrics.dpTotal)}</strong>
              <span className="inv-kpi-sub">{metrics.dpCount} transaksi DP masuk</span>
            </div>
          </div>

          <div className="inv-kpi-card is-wallet">
            <div className="inv-kpi-ico is-wallet" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Rata-rata / Transaksi</span>
              <strong className="inv-kpi-val is-emerald">{formatInvoiceRp(metrics.avgIncome)}</strong>
              <span className="inv-kpi-sub">Nilai rata-rata pemasukan</span>
            </div>
          </div>
        </div>
      )}

      {mode === 'expense' && (
        <div className="inv-kpi-grid no-print">
          <div className="inv-kpi-card is-gold">
            <div className="inv-kpi-ico is-gold" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
                <polyline points="17 18 23 18 23 12" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Total Pengeluaran</span>
              <strong className="inv-kpi-val is-gold">{formatInvoiceRp(metrics.totalExpense)}</strong>
              <span className="inv-kpi-sub">{filtered.length} transaksi keluar</span>
            </div>
          </div>

          <div className="inv-kpi-card is-sky">
            <div className="inv-kpi-ico is-sky" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Upah Driver</span>
              <strong className="inv-kpi-val is-sky">{formatInvoiceRp(metrics.wageTotal)}</strong>
              <span className="inv-kpi-sub">{metrics.wageCount} pembayaran upah</span>
            </div>
          </div>

          <div className="inv-kpi-card is-emerald">
            <div className="inv-kpi-ico is-emerald" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 22V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" />
                <path d="M14 13h2a2 2 0 0 1 2 2v3a2 2 0 0 0 4 0v-7l-3-3" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Pengeluaran BBM</span>
              <strong className="inv-kpi-val is-emerald">{formatInvoiceRp(metrics.bbmTotal)}</strong>
              <span className="inv-kpi-sub">{metrics.bbmCount} transaksi BBM</span>
            </div>
          </div>

          <div className="inv-kpi-card is-wallet">
            <div className="inv-kpi-ico is-wallet" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Total Item Keluar</span>
              <strong className="inv-kpi-val is-sky">{filtered.length}</strong>
              <span className="inv-kpi-sub">Upah Driver + Operasional BBM</span>
            </div>
          </div>
        </div>
      )}

      {mode === 'full' && (
        <div className="inv-kpi-grid no-print">
          <div className="inv-kpi-card is-emerald">
            <div className="inv-kpi-ico is-emerald" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Total Pemasukan</span>
              <strong className="inv-kpi-val is-emerald">{formatInvoiceRp(metrics.totalIncome)}</strong>
              <span className="inv-kpi-sub">DP &amp; Pelunasan Sewa</span>
            </div>
          </div>

          <div className="inv-kpi-card is-gold">
            <div className="inv-kpi-ico is-gold" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
                <polyline points="17 18 23 18 23 12" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Total Pengeluaran</span>
              <strong className="inv-kpi-val is-gold">{formatInvoiceRp(metrics.totalExpense)}</strong>
              <span className="inv-kpi-sub">Upah Driver &amp; BBM</span>
            </div>
          </div>

          <div className="inv-kpi-card is-sky">
            <div className="inv-kpi-ico is-sky" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Laba / Saldo Bersih</span>
              <strong className={`inv-kpi-val ${metrics.netBalance >= 0 ? 'is-emerald' : 'is-gold'}`}>
                {formatInvoiceRp(metrics.netBalance)}
              </strong>
              <span className="inv-kpi-sub">Pemasukan dikurangi Pengeluaran</span>
            </div>
          </div>

          <div className="inv-kpi-card is-wallet">
            <div className="inv-kpi-ico is-wallet" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="13" y2="17" />
              </svg>
            </div>
            <div className="inv-kpi-body">
              <span className="inv-kpi-label">Jumlah Mutasi</span>
              <strong className="inv-kpi-val is-sky">{filtered.length}</strong>
              <span className="inv-kpi-sub">Transaksi periode tampil</span>
            </div>
          </div>
        </div>
      )}

      {/* FILTER & EXPORT TOOLBAR */}
      <div className="crud-toolbar card no-print">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter transaksi keuangan">
            {tabOptions.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={subFilter === t.key}
                className={`crud-tab-btn ${subFilter === t.key ? 'active' : ''}`}
                onClick={() => setSubFilter(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="crud-toolbar-right finance-filter-right">
            <div style={{ width: 158 }}>
              <ModernDatePicker
                name="fin_from"
                value={dateFrom}
                onChange={setDateFrom}
                placeholder="Dari tanggal…"
                ariaLabel="Filter dari tanggal"
              />
            </div>
            <div style={{ width: 158 }}>
              <ModernDatePicker
                name="fin_to"
                value={dateTo}
                onChange={setDateTo}
                placeholder="Sampai tanggal…"
                ariaLabel="Filter sampai tanggal"
              />
            </div>
            <div className="crud-search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  mode === 'income'
                    ? 'Cari invoice, pelanggan...'
                    : mode === 'expense'
                    ? 'Cari driver, BBM, penerima...'
                    : 'Cari transaksi, penerima...'
                }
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
            <button
              type="button"
              className="btn gold btn-sm"
              onClick={() => window.print()}
              disabled={filtered.length === 0}
            >
              Cetak / PDF
            </button>
          </div>
        </div>
      </div>

      {/* MODE-SPECIFIC LEDGER TABLE */}
      {filtered.length ? (
        <div className="tablebox crud-table-wrap finance-ledger-wrap">
          {mode === 'income' && (
            <table className="finance-ledger-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Detail Transaksi</th>
                  <th>Pelanggan / Sumber</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Pemasukan</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr key={row.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{formatInvoiceDateShort(row.date)}</td>
                    <td>
                      <div className="finance-detail-cell">
                        <strong>{row.detail}</strong>
                        {row.referenceCode && <small>Ref: {row.referenceCode}</small>}
                      </div>
                    </td>
                    <td>{row.recipient}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <span
                        className={`inv-pay-pill ${
                          row.statusLabel.toLowerCase().includes('dp') ? 'is-dp' : 'is-paid'
                        }`}
                      >
                        <span className="inv-pay-dot" aria-hidden="true" />
                        {row.statusLabel}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                      <strong style={{ color: '#34d399' }}>{formatInvoiceRp(row.income)}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="finance-total-row">
                  <td colSpan={4}>
                    <strong>TOTAL PEMASUKAN PERIODE TAMPIL</strong>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <strong style={{ color: '#34d399', fontSize: 15 }}>
                      {formatInvoiceRp(metrics.totalIncome)}
                    </strong>
                  </td>
                </tr>
              </tfoot>
            </table>
          )}

          {mode === 'expense' && (
            <table className="finance-ledger-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Kategori</th>
                  <th>Detail Transaksi</th>
                  <th>Penerima</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Pengeluaran</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr key={row.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{formatInvoiceDateShort(row.date)}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <span
                        className={`drv-type-badge ${
                          row.category === 'Upah Driver' ? 'is-trip' : 'is-bbm'
                        }`}
                      >
                        {row.category}
                      </span>
                    </td>
                    <td>
                      <div className="finance-detail-cell">
                        <strong>{row.detail}</strong>
                        {row.referenceCode && <small>Ref: {row.referenceCode}</small>}
                      </div>
                    </td>
                    <td>{row.recipient}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <span
                        className={`inv-pay-pill ${
                          row.statusLabel.toLowerCase().includes('belum') ? 'is-unpaid' : 'is-paid'
                        }`}
                      >
                        <span className="inv-pay-dot" aria-hidden="true" />
                        {row.statusLabel}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                      <strong style={{ color: '#fb7185' }}>{formatInvoiceRp(row.expense)}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="finance-total-row">
                  <td colSpan={5}>
                    <strong>TOTAL PENGELUARAN PERIODE TAMPIL</strong>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <strong style={{ color: '#fb7185', fontSize: 15 }}>
                      {formatInvoiceRp(metrics.totalExpense)}
                    </strong>
                  </td>
                </tr>
              </tfoot>
            </table>
          )}

          {mode === 'full' && (
            <table className="finance-ledger-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Detail Transaksi</th>
                  <th>Penerima</th>
                  <th style={{ textAlign: 'right' }}>Pengeluaran</th>
                  <th style={{ textAlign: 'right' }}>Pemasukan</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr key={row.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{formatInvoiceDateShort(row.date)}</td>
                    <td>
                      <div className="finance-detail-cell">
                        <strong>{row.detail}</strong>
                        <small>
                          {row.category} · {row.statusLabel}
                        </small>
                      </div>
                    </td>
                    <td>{row.recipient}</td>
                    <td style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                      {row.expense > 0 ? (
                        <strong style={{ color: '#fb7185' }}>{formatInvoiceRp(row.expense)}</strong>
                      ) : (
                        <span className="muted">—</span>
                      )}
                    </td>
                    <td style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                      {row.income > 0 ? (
                        <strong style={{ color: '#34d399' }}>{formatInvoiceRp(row.income)}</strong>
                      ) : (
                        <span className="muted">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="finance-total-row">
                  <td colSpan={3}>
                    <strong>TOTAL PERIODE TAMPIL</strong>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <strong style={{ color: '#fb7185' }}>{formatInvoiceRp(metrics.totalExpense)}</strong>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <strong style={{ color: '#34d399' }}>{formatInvoiceRp(metrics.totalIncome)}</strong>
                  </td>
                </tr>
                <tr className="finance-net-row">
                  <td colSpan={3}>
                    <strong>SALDO / LABA BERSIH (Pemasukan − Pengeluaran)</strong>
                  </td>
                  <td colSpan={2} style={{ textAlign: 'right' }}>
                    <strong style={{ color: metrics.netBalance >= 0 ? '#34d399' : '#fb7185', fontSize: 15 }}>
                      {formatInvoiceRp(metrics.netBalance)}
                    </strong>
                  </td>
                </tr>
              </tfoot>
            </table>
          )}
        </div>
      ) : (
        <div className="blank inv-empty-state">
          <span>
            {mode === 'income'
              ? 'Belum ada data pemasukan pada filter periode ini.'
              : mode === 'expense'
              ? 'Belum ada data pengeluaran pada filter periode ini.'
              : 'Belum ada transaksi keuangan pada filter periode ini.'}
          </span>
        </div>
      )}
    </div>
  );
}
