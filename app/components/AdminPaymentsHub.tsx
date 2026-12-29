'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import CurrencyInput from './CurrencyInput';
import ModernFileUploadField from './ModernFileUploadField';
import { formatInvoiceDateShort, formatInvoiceRp } from '../../lib/invoice';

function SavePaymentSubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn gold btn-shine btn-sm" disabled={pending}>
      {pending ? 'Mengunggah & Menyimpan...' : 'Simpan Pembayaran'}
    </button>
  );
}

export type PaymentHubItem = {
  sourceType: 'booking' | 'request';
  sourceCode: string;
  sourceId: string;
  invoiceNumber: string;
  customerName: string;
  businessName: string;
  customerPhone: string;
  rentalType: string;
  unitSummary: string;
  rentalStartDate: string;
  rentalEndDate: string;
  grandTotal: number;
  dpPercent: number;
  dpTarget: number;
  dpPaid: number;
  settlementPaid: number;
  totalPaid: number;
  remaining: number;
  paymentStatus: 'MENUNGGU PEMBAYARAN' | 'DP DITERIMA' | 'LUNAS';
  dpProofUrl: string;
  settlementProofUrl: string;
  paymentNote: string;
  paymentUpdatedLabel: string;
};

export default function AdminPaymentsHub({
  items,
  action,
  portalVerificationSlot,
  portalPendingCount = 0,
}: {
  items: PaymentHubItem[];
  action: (formData: FormData) => void | Promise<void>;
  portalVerificationSlot?: React.ReactNode;
  portalPendingCount?: number;
}) {
  const [tab, setTab] = useState<'all' | 'unpaid' | 'dp' | 'paid' | 'portal'>('all');
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<PaymentHubItem | null>(null);
  const [dpVal, setDpVal] = useState(0);
  const [settleVal, setSettleVal] = useState(0);
  const [noteVal, setNoteVal] = useState('');
  const [hasDpFile, setHasDpFile] = useState(false);
  const [hasSettleFile, setHasSettleFile] = useState(false);
  const [proofError, setProofError] = useState('');
  const [proofPreview, setProofPreview] = useState<{ url: string; title: string } | null>(null);

  useEffect(() => {
    setActive(null);
  }, [items]);

  const recap = useMemo(() => {
    const totalIncome = items.reduce((s, x) => s + x.totalPaid, 0);
    const totalDpIncome = items.reduce((s, x) => s + x.dpPaid, 0);
    const totalSettleIncome = items.reduce((s, x) => s + x.settlementPaid, 0);
    const totalReceivable = items.reduce((s, x) => s + x.remaining, 0);
    const countUnpaid = items.filter((x) => x.paymentStatus === 'MENUNGGU PEMBAYARAN').length;
    const countDp = items.filter((x) => x.paymentStatus === 'DP DITERIMA').length;
    const countPaid = items.filter((x) => x.paymentStatus === 'LUNAS').length;
    return {
      totalIncome,
      totalDpIncome,
      totalSettleIncome,
      totalReceivable,
      countUnpaid,
      countDp,
      countPaid,
    };
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((x) => {
      if (tab === 'unpaid' && x.paymentStatus !== 'MENUNGGU PEMBAYARAN') return false;
      if (tab === 'dp' && x.paymentStatus !== 'DP DITERIMA') return false;
      if (tab === 'paid' && x.paymentStatus !== 'LUNAS') return false;
      if (!q) return true;
      return `${x.invoiceNumber} ${x.sourceCode} ${x.customerName} ${x.businessName} ${x.unitSummary} ${x.paymentStatus}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, tab, query]);

  const handleExportCsv = () => {
    const esc = (v: unknown) => {
      const s = String(v ?? '').replace(/\r?\n/g, ' ');
      return /[",;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const headers = [
      'No Invoice',
      'Kode Booking',
      'Pelanggan',
      'Perusahaan/Bisnis',
      'WhatsApp',
      'Jenis Sewa',
      'Armada',
      'Tanggal Mulai',
      'Tanggal Selesai',
      'Total Tagihan (IDR)',
      'DP Dibayar (IDR)',
      'Pelunasan (IDR)',
      'Total Masuk (IDR)',
      'Sisa Tagihan (IDR)',
      'Status Pembayaran',
      'Catatan',
    ];
    const csvRows = [
      headers.map(esc).join(','),
      ...filtered.map((x) =>
        [
          x.invoiceNumber,
          x.sourceCode,
          x.customerName,
          x.businessName,
          x.customerPhone,
          x.rentalType,
          x.unitSummary,
          x.rentalStartDate,
          x.rentalEndDate,
          x.grandTotal,
          x.dpPaid,
          x.settlementPaid,
          x.totalPaid,
          x.remaining,
          x.paymentStatus,
          x.paymentNote,
        ]
          .map(esc)
          .join(',')
      ),
    ];
    const blob = new Blob(['\uFEFF' + csvRows.join('\r\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rekap-pembayaran-hifara-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const openManage = (item: PaymentHubItem) => {
    setActive(item);
    setDpVal(item.dpPaid);
    setSettleVal(item.settlementPaid);
    setNoteVal(item.paymentNote || '');
    setHasDpFile(false);
    setHasSettleFile(false);
    setProofError('');
  };

  const liveTotalPaid = Math.max(0, dpVal) + Math.max(0, settleVal);
  const liveRemaining = active ? Math.max(0, active.grandTotal - liveTotalPaid) : 0;
  const liveStatus: 'LUNAS' | 'DP DITERIMA' | 'MENUNGGU PEMBAYARAN' =
    active && active.grandTotal > 0 && liveRemaining === 0
      ? 'LUNAS'
      : liveTotalPaid > 0
      ? 'DP DITERIMA'
      : 'MENUNGGU PEMBAYARAN';

  const statusTone = (st: PaymentHubItem['paymentStatus']) => {
    if (st === 'LUNAS') return { border: '#34d399', color: '#34d399', text: 'Lunas' };
    if (st === 'DP DITERIMA') return { border: '#38bdf8', color: '#38bdf8', text: 'DP Diterima' };
    return { border: '#f0cf70', color: '#f0cf70', text: 'Menunggu Bayar' };
  };

  return (
    <div className="crud-manager pay-hub-wrap">
      {/* REKAP PEMASUKAN PEMBAYARAN (DP + PELUNASAN TERINTEGRASI) */}
      <div className="pay-recap-grid">
        <div className="dash-card admin-mini-stat pay-recap-card pay-recap-highlight">
          <div className="pay-recap-head">
            <small>Total Pemasukan Masuk (DP + Pelunasan)</small>
            <span className="pay-recap-ico is-emerald" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
              </svg>
            </span>
          </div>
          <strong style={{ color: '#34d399' }}>{formatInvoiceRp(recap.totalIncome)}</strong>
          <span className="pay-recap-sub">
            {recap.countDp} DP · {recap.countPaid} Lunas
          </span>
        </div>

        <div className="dash-card admin-mini-stat pay-recap-card">
          <div className="pay-recap-head">
            <small>Pemasukan dari DP</small>
            <span className="pay-recap-ico is-sky" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
                <path d="M16 3.5l2.5 2.5" />
              </svg>
            </span>
          </div>
          <strong style={{ color: '#38bdf8' }}>{formatInvoiceRp(recap.totalDpIncome)}</strong>
          <span className="pay-recap-sub">Tercatat sebagai pemasukan</span>
        </div>

        <div className="dash-card admin-mini-stat pay-recap-card">
          <div className="pay-recap-head">
            <small>Pemasukan Pelunasan</small>
            <span className="pay-recap-ico is-gold" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </span>
          </div>
          <strong style={{ color: '#f0cf70' }}>{formatInvoiceRp(recap.totalSettleIncome)}</strong>
          <span className="pay-recap-sub">Pembayaran sisa lunas</span>
        </div>

        <div className="dash-card admin-mini-stat pay-recap-card">
          <div className="pay-recap-head">
            <small>Sisa Tagihan / Belum Lunas</small>
            <span className="pay-recap-ico is-rose" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                <path d="M8 9h8" />
                <path d="M8 13h6" />
              </svg>
            </span>
          </div>
          <strong style={{ color: '#fb7185' }}>{formatInvoiceRp(recap.totalReceivable)}</strong>
          <span className="pay-recap-sub">{recap.countUnpaid} menunggu bayar awal</span>
        </div>
      </div>

      {/* TOOLBAR FILTER & PENCARIAN */}
      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter status pembayaran">
            {[
              { key: 'all', label: `Semua (${items.length})` },
              { key: 'unpaid', label: `Menunggu Bayar (${recap.countUnpaid})` },
              { key: 'dp', label: `DP Diterima (${recap.countDp})` },
              { key: 'paid', label: `Lunas (${recap.countPaid})` },
              ...(portalVerificationSlot
                ? [
                    {
                      key: 'portal',
                      label: `Bukti Portal${portalPendingCount > 0 ? ` (${portalPendingCount})` : ''}`,
                    },
                  ]
                : []),
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                className={`crud-tab-btn ${tab === t.key ? 'active' : ''}`}
                onClick={() => setTab(t.key as typeof tab)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab !== 'portal' && (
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
                  placeholder="Cari invoice, customer, unit..."
                  aria-label="Cari pembayaran"
                />
              </div>
              <button
                type="button"
                className="btn btn-csv-green btn-sm"
                onClick={handleExportCsv}
                disabled={filtered.length === 0}
                title="Unduh rekap pembayaran dalam format CSV siap buka di Excel"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Ekspor CSV</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {tab === 'portal' && portalVerificationSlot ? (
        <div className="card" style={{ padding: 14 }}>
          <div className="dash-card-head" style={{ marginBottom: 10 }}>
            <div>
              <h3 style={{ margin: 0 }}>Bukti Transfer Unggahan Portal Pelanggan</h3>
              <small>Verifikasi bukti transfer yang diunggah langsung oleh pelanggan melalui /akun.</small>
            </div>
          </div>
          {portalVerificationSlot}
        </div>
      ) : filtered.length ? (
        <div className="tablebox crud-table-wrap card-scroll-body">
          <table>
            <thead>
              <tr>
                <th>Invoice &amp; Customer</th>
                <th>Tagihan &amp; Target DP</th>
                <th>Pemasukan (DP &amp; Pelunasan)</th>
                <th>Status &amp; Bukti TF</th>
                <th style={{ width: 148, textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const st = statusTone(item.paymentStatus);
                return (
                  <tr key={item.sourceCode}>
                    <td>
                      <Link href={`/admin/invoice/${item.sourceCode}`} className="crud-row-title">
                        {item.invoiceNumber}
                      </Link>
                      <div className="crud-row-sub">
                        <strong>{item.businessName || item.customerName}</strong>
                        {item.businessName ? ` · ${item.customerName}` : ''}
                      </div>
                      <div className="crud-row-sub">
                        {item.unitSummary} · {formatInvoiceDateShort(item.rentalStartDate)}
                      </div>
                    </td>
                    <td>
                      <strong className="crud-row-title">{formatInvoiceRp(item.grandTotal)}</strong>
                      <div className="crud-row-sub">
                        Target DP {item.dpPercent}%: {formatInvoiceRp(item.dpTarget)}
                      </div>
                      {item.grandTotal === 0 && (
                        <div className="crud-row-sub" style={{ color: '#fb7185' }}>
                          Atur harga di Studio Invoice dahulu
                        </div>
                      )}
                    </td>
                    <td>
                      <div className="pay-cell-lines">
                        <span>
                          DP Masuk: <strong style={{ color: '#38bdf8' }}>{formatInvoiceRp(item.dpPaid)}</strong>
                        </span>
                        <span>
                          Pelunasan:{' '}
                          <strong style={{ color: '#34d399' }}>{formatInvoiceRp(item.settlementPaid)}</strong>
                        </span>
                        <span>
                          Sisa:{' '}
                          <strong style={{ color: item.remaining > 0 ? '#f0cf70' : '#34d399' }}>
                            {formatInvoiceRp(item.remaining)}
                          </strong>
                        </span>
                      </div>
                    </td>
                    <td>
                      <span
                        className="cms-cat-pill"
                        style={{ borderColor: st.border, color: st.color }}
                      >
                        {st.text}
                      </span>
                      <div className="pay-proof-links">
                        {item.dpProofUrl && (
                          <button
                            type="button"
                            className="pay-proof-chip"
                            onClick={() =>
                              setProofPreview({
                                url: item.dpProofUrl,
                                title: `Bukti Transfer DP · ${item.invoiceNumber}`,
                              })
                            }
                          >
                            Bukti DP
                          </button>
                        )}
                        {item.settlementProofUrl && (
                          <button
                            type="button"
                            className="pay-proof-chip"
                            onClick={() =>
                              setProofPreview({
                                url: item.settlementProofUrl,
                                title: `Bukti Transfer Pelunasan · ${item.invoiceNumber}`,
                              })
                            }
                          >
                            Bukti Lunas
                          </button>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="crud-row-actions is-compact-actions">
                        <Link
                          href={`/admin/invoice/${item.sourceCode}`}
                          className="crud-act-btn act-edit"
                          title="Buka Studio Invoice"
                          aria-label="Buka Studio Invoice"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 9V2h12v7" />
                            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                            <rect x="6" y="14" width="12" height="8" />
                          </svg>
                        </Link>
                        <button
                          type="button"
                          className="btn gold btn-xs"
                          onClick={() => openManage(item)}
                        >
                          Kelola Bayar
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
        <div className="blank">Belum ada transaksi pembayaran pada filter ini.</div>
      )}

      {/* MODAL KELOLA PEMBAYARAN (DP & PELUNASAN + UPLOAD BUKTI TF) */}
      {active && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActive(null);
          }}
        >
          <div className="modal-card modal-crud-dark pay-manage-modal hfr-modal">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup panel pembayaran"
              onClick={() => setActive(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <span className="eyebrow">Kelola Pembayaran DP &amp; Pelunasan</span>
            <h3>
              {active.invoiceNumber} · {active.businessName || active.customerName}
            </h3>
            <p className="crud-modal-sub">{active.unitSummary}</p>

            {/* LIVE CALCULATION STRIP */}
            <div className="pay-modal-summary">
              <div>
                <small>Total Tagihan</small>
                <strong>{formatInvoiceRp(active.grandTotal)}</strong>
              </div>
              <div>
                <small>Total Masuk</small>
                <strong style={{ color: '#34d399' }}>{formatInvoiceRp(liveTotalPaid)}</strong>
              </div>
              <div>
                <small>Sisa Tagihan</small>
                <strong style={{ color: liveRemaining > 0 ? '#f0cf70' : '#34d399' }}>
                  {formatInvoiceRp(liveRemaining)}
                </strong>
              </div>
              <div>
                <small>Status Otomatis</small>
                <strong>{liveStatus}</strong>
              </div>
            </div>

            <form
              action={action}
              className="form pay-modal-form"
              onSubmit={(e) => {
                if (dpVal > 0 && !active.dpProofUrl && !hasDpFile) {
                  e.preventDefault();
                  setProofError('Bukti pembayaran DP wajib diunggah terlebih dahulu.');
                  return;
                }
                if (settleVal > 0 && !active.settlementProofUrl && !hasSettleFile) {
                  e.preventDefault();
                  setProofError('Bukti pembayaran pelunasan wajib diunggah terlebih dahulu.');
                  return;
                }
                setProofError('');
              }}
            >
              {proofError && (
                <div className="alert" role="alert" style={{ margin: 0 }}>
                  {proofError}
                </div>
              )}
              <input type="hidden" name="mode" value="record_invoice_payment" />
              <input type="hidden" name="code" value={active.sourceCode} />
              <input type="hidden" name="back" value="/admin/pembayaran" />
              <input type="hidden" name="existing_dp_proof" value={active.dpProofUrl} />
              <input type="hidden" name="existing_settlement_proof" value={active.settlementProofUrl} />

              <div className="pay-modal-two">
                {/* BLOK 1: PEMBAYARAN DP */}
                <fieldset className="inv-fieldset">
                  <legend>1. Pembayaran DP ({active.dpPercent}%)</legend>
                  <div className="pay-field-stack">
                    <div className="inv-field">
                      <span>Nominal DP Masuk</span>
                      <CurrencyInput
                        name="dp_paid"
                        value={dpVal}
                        onValueChange={setDpVal}
                        ariaLabel="Nominal DP masuk"
                      />
                    </div>
                    {active.dpTarget > 0 && (
                      <button
                        type="button"
                        className="inv-dp-chip"
                        onClick={() => setDpVal(active.dpTarget)}
                      >
                        Isi Target DP ({formatInvoiceRp(active.dpTarget)})
                      </button>
                    )}
                    <ModernFileUploadField
                      name="dp_proof_file"
                      label="Upload Bukti Pembayaran DP"
                      badgeText="Wajib"
                      required={dpVal > 0 && !active.dpProofUrl}
                      hint="Foto struk / bukti transfer · JPG, PNG, PDF"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      existingUrl={active.dpProofUrl}
                      onFileChange={(f) => {
                        setHasDpFile(Boolean(f));
                        setProofError('');
                      }}
                      onPreviewClick={(url, title) => setProofPreview({ url, title })}
                    />
                  </div>
                </fieldset>

                {/* BLOK 2: PEMBAYARAN PELUNASAN / SISA */}
                <fieldset className="inv-fieldset">
                  <legend>2. Pelunasan / Sisa Pembayaran</legend>
                  <div className="pay-field-stack">
                    <div className="inv-field">
                      <span>Nominal Pelunasan Masuk</span>
                      <CurrencyInput
                        name="settlement_paid"
                        value={settleVal}
                        onValueChange={setSettleVal}
                        ariaLabel="Nominal pelunasan masuk"
                      />
                    </div>
                    {active.grandTotal > 0 && (
                      <button
                        type="button"
                        className="inv-dp-chip"
                        onClick={() => setSettleVal(Math.max(0, active.grandTotal - dpVal))}
                      >
                        Isi Sisa Lunas ({formatInvoiceRp(Math.max(0, active.grandTotal - dpVal))})
                      </button>
                    )}
                    <ModernFileUploadField
                      name="settlement_proof_file"
                      label="Upload Bukti Pembayaran Pelunasan"
                      badgeText="Wajib"
                      required={settleVal > 0 && !active.settlementProofUrl}
                      hint="Foto struk / bukti transfer · JPG, PNG, PDF"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      existingUrl={active.settlementProofUrl}
                      onFileChange={(f) => {
                        setHasSettleFile(Boolean(f));
                        setProofError('');
                      }}
                      onPreviewClick={(url, title) => setProofPreview({ url, title })}
                    />
                  </div>
                </fieldset>
              </div>

              <label className="inv-field">
                <span>Catatan Mutasi Bank / Keterangan Pembayaran (Opsional)</span>
                <input
                  type="text"
                  name="payment_note"
                  value={noteVal}
                  onChange={(e) => setNoteVal(e.target.value)}
                  placeholder="Contoh: Transfer Mandiri a.n. Budi tanggal 22 Des pukul 10:15"
                />
              </label>

              <div className="pay-modal-actions">
                {active.grandTotal > 0 && liveRemaining > 0 && (
                  <button
                    type="button"
                    className="btn light btn-sm"
                    onClick={() => {
                      const targetDp = dpVal > 0 ? dpVal : active.dpTarget;
                      setDpVal(targetDp);
                      setSettleVal(Math.max(0, active.grandTotal - targetDp));
                    }}
                  >
                    ✓ Tandai Lunas Penuh
                  </button>
                )}
                <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
                  <button type="button" className="btn light btn-sm" onClick={() => setActive(null)}>
                    Batal
                  </button>
                  <SavePaymentSubmitBtn />
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PREVIEW BUKTI TRANSFER */}
      {proofPreview && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setProofPreview(null);
          }}
        >
          <div className="modal-card modal-crud-dark" style={{ maxWidth: 640 }}>
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup bukti"
              onClick={() => setProofPreview(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <h3 style={{ marginBottom: 12 }}>{proofPreview.title}</h3>
            {proofPreview.url.toLowerCase().endsWith('.pdf') ? (
              <div style={{ textAlign: 'center', padding: 20 }}>
                <p>Bukti transfer berupa dokumen PDF.</p>
                <a href={proofPreview.url} target="_blank" rel="noopener noreferrer" className="btn gold">
                  Buka File PDF →
                </a>
              </div>
            ) : (
              <img
                src={proofPreview.url}
                alt={proofPreview.title}
                style={{ width: '100%', maxHeight: '65vh', objectFit: 'contain', borderRadius: 10 }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
