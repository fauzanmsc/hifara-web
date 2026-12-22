'use client';
import { useMemo, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import {
  INVOICE_COMPANY,
  type InvoiceLineItem,
  type InvoiceRecord,
  buildDefaultPaymentTerms,
  buildInvoiceShareWaUrl,
  calcInvoiceTotals,
  formatInvoiceDateIndo,
  formatInvoiceRp,
} from '../../lib/invoice';

type Props = {
  initialInvoice: InvoiceRecord;
  companyAddress?: string;
  siteUrl?: string;
  admin?: boolean;
  backHref?: string;
  onSave?: (formData: FormData) => void | Promise<void>;
};

export default function InvoiceStudio({
  initialInvoice,
  companyAddress = INVOICE_COMPANY.address,
  siteUrl = INVOICE_COMPANY.website,
  admin = false,
  backHref = '/admin/invoice',
  onSave,
}: Props) {
  const [inv, setInv] = useState<InvoiceRecord>(initialInvoice);
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast] = useState('');
  const [isPending, startTransition] = useTransition();
  const sheetRef = useRef<HTMLDivElement | null>(null);

  const totals = useMemo(() => calcInvoiceTotals(inv), [inv]);
  const cleanHost = useMemo(
    () => siteUrl.replace(/^https?:\/\//i, '').replace(/\/+$/, '') || INVOICE_COMPANY.website,
    [siteUrl]
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 3400);
  };

  const updateField = <K extends keyof InvoiceRecord>(key: K, value: InvoiceRecord[K]) => {
    setInv((prev) => ({ ...prev, [key]: value }));
  };

  const handleDpPercentChange = (nextPct: number) => {
    const clamped = Math.max(0, Math.min(100, Number.isFinite(nextPct) ? nextPct : 20));
    setInv((prev) => {
      const oldDefault = buildDefaultPaymentTerms(prev.dpPercent);
      const shouldSyncTerms = !prev.paymentTerms.trim() || prev.paymentTerms.trim() === oldDefault.trim();
      return {
        ...prev,
        dpPercent: clamped,
        paymentTerms: shouldSyncTerms ? buildDefaultPaymentTerms(clamped) : prev.paymentTerms,
      };
    });
  };

  const updateItem = (idx: number, patch: Partial<InvoiceLineItem>) => {
    setInv((prev) => ({
      ...prev,
      items: prev.items.map((it, i) => (i === idx ? { ...it, ...patch } : it)),
    }));
  };

  const addItem = () => {
    setInv((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: `item-${Date.now()}`,
          description: 'Layanan Tambahan / Overtime / Dokumentasi',
          qty: 1,
          unit: 'paket',
          price: 0,
        },
      ],
    }));
  };

  const removeItem = (idx: number) => {
    setInv((prev) => {
      if (prev.items.length <= 1) return prev;
      return { ...prev, items: prev.items.filter((_, i) => i !== idx) };
    });
  };

  const persistInvoice = (record: InvoiceRecord, successMsg: string) => {
    if (!onSave) return;
    const fd = new FormData();
    fd.set('mode', 'save_invoice');
    fd.set('code', record.sourceCode);
    fd.set('back', `/admin/invoice/${record.sourceCode}`);
    fd.set('payload', JSON.stringify(record));
    startTransition(async () => {
      await onSave(fd);
      showToast(successMsg);
    });
  };

  const handleToggleForwarded = () => {
    const nextVal = !inv.forwardedToCustomer;
    const updated: InvoiceRecord = {
      ...inv,
      forwardedToCustomer: nextVal,
      forwardedAt: nextVal ? new Date().toISOString() : null,
    };
    setInv(updated);
    persistInvoice(
      updated,
      nextVal
        ? 'Status ditandai: Invoice sudah diteruskan ke customer.'
        : 'Checklist pengiriman invoice dibatalkan.'
    );
  };

  const handleDownloadPdf = async () => {
    const el = sheetRef.current;
    if (!el || downloading) return;
    setDownloading(true);
    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ]);

      // Ensure fonts and images are ready
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      const canvas = await html2canvas(el, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a5', // Exact A5: 148mm x 210mm
        compress: true,
      });

      const pageW = pdf.internal.pageSize.getWidth(); // 148
      const pageH = pdf.internal.pageSize.getHeight(); // 210
      const imgRatio = canvas.width / canvas.height;
      let renderW = pageW;
      let renderH = renderW / imgRatio;
      if (renderH > pageH) {
        renderH = pageH;
        renderW = renderH * imgRatio;
      }
      const offsetX = (pageW - renderW) / 2;
      const offsetY = 0;

      pdf.addImage(imgData, 'PNG', offsetX, offsetY, renderW, renderH, undefined, 'FAST');
      const safeFile = (inv.invoiceNumber || inv.sourceCode || 'INVOICE-HIFARA')
        .replace(/[^A-Za-z0-9-_]/g, '_')
        .trim();
      pdf.save(`${safeFile}.pdf`);
      showToast(`PDF A5 berhasil diunduh (${safeFile}.pdf)`);
    } catch {
      showToast('Gagal membuat PDF otomatis. Gunakan tombol Cetak / Print A5 → Simpan sebagai PDF.');
    } finally {
      setDownloading(false);
    }
  };

  const handleShareWhatsApp = () => {
    const waUrl = buildInvoiceShareWaUrl(inv);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (admin && !inv.forwardedToCustomer) {
      const updated: InvoiceRecord = {
        ...inv,
        forwardedToCustomer: true,
        forwardedAt: new Date().toISOString(),
      };
      setInv(updated);
      persistInvoice(updated, 'WhatsApp dibuka & status ditandai sudah diteruskan ke customer.');
    }
  };

  const noteLines = useMemo(() => {
    return (inv.notes || '')
      .split(/\r?\n/)
      .map((s) => s.replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean);
  }, [inv.notes]);

  return (
    <div className="inv-studio">
      {/* TOP ACTION BAR (Hidden when printing) */}
      <div className="inv-action-bar no-print">
        <div className="inv-action-left">
          <Link href={backHref} className="btn light btn-sm">
            ← Kembali
          </Link>
          <div className="inv-action-title">
            <strong>{inv.invoiceNumber}</strong>
            <span>Ref: {inv.sourceCode} · Ukuran A5</span>
          </div>
        </div>

        <div className="inv-action-right">
          {admin && (
            <button
              type="button"
              className={`inv-forward-toggle ${inv.forwardedToCustomer ? 'is-checked' : ''}`}
              onClick={handleToggleForwarded}
              disabled={isPending}
              title="Tandai jika invoice sudah diteruskan ke customer"
            >
              <span className="inv-check-box" aria-hidden="true">
                {inv.forwardedToCustomer ? '✓' : ''}
              </span>
              <span>
                {inv.forwardedToCustomer ? 'Sudah Diteruskan ke Customer' : 'Tandai Sudah Diteruskan'}
              </span>
            </button>
          )}

          {admin && onSave && (
            <button
              type="button"
              className="btn light btn-sm"
              disabled={isPending}
              onClick={() => persistInvoice(inv, 'Data invoice berhasil disimpan ke database.')}
            >
              {isPending ? 'Menyimpan...' : 'Simpan Invoice'}
            </button>
          )}

          <button
            type="button"
            className="btn gold btn-shine btn-sm"
            onClick={handleDownloadPdf}
            disabled={downloading}
          >
            {downloading ? 'Menyiapkan PDF...' : 'Download PDF (A5)'}
          </button>

          <button
            type="button"
            className="btn light btn-sm"
            onClick={() => window.print()}
          >
            Cetak / Print A5
          </button>

          {admin && (
            <button
              type="button"
              className="btn wa-price-btn btn-sm"
              onClick={handleShareWhatsApp}
              title={
                inv.customerPhone
                  ? `Share langsung ke WhatsApp ${inv.customerPhone}`
                  : 'Isi nomor WA Customer di panel kiri untuk share langsung'
              }
            >
              Share ke WA Customer
            </button>
          )}
        </div>
      </div>

      {toast && (
        <div className="inv-toast no-print" role="status">
          {toast}
        </div>
      )}

      {/* WORKSPACE: LEFT ADMIN EDITOR + RIGHT LIVE A5 PREVIEW */}
      <div className={`inv-workspace ${admin ? 'is-admin-split' : 'is-customer-center'}`}>
        {admin && (
          <aside className="inv-editor card no-print" aria-label="Editor Invoice Admin">
            <div className="inv-editor-head">
              <h3>Pengaturan &amp; Isi Invoice</h3>
              <small>Semua perubahan langsung terhitung otomatis pada pratinjau A5 di samping.</small>
            </div>

            {/* 1. Nomor & Tanggal */}
            <fieldset className="inv-fieldset">
              <legend>Nomor &amp; Tanggal Invoice</legend>
              <div className="inv-grid-2">
                <label className="inv-field inv-span-2">
                  <span>Nomor Invoice (Otomatis Reset / Bulan)</span>
                  <input
                    type="text"
                    value={inv.invoiceNumber}
                    onChange={(e) => updateField('invoiceNumber', e.target.value)}
                    placeholder="HFR-XII-26-001"
                  />
                </label>
                <label className="inv-field">
                  <span>Invoice Date</span>
                  <input
                    type="date"
                    value={inv.invoiceDate}
                    onChange={(e) => updateField('invoiceDate', e.target.value)}
                  />
                </label>
                <label className="inv-field">
                  <span>Due Date Invoice</span>
                  <input
                    type="date"
                    value={inv.dueDate}
                    onChange={(e) => updateField('dueDate', e.target.value)}
                  />
                </label>
              </div>
            </fieldset>

            {/* 2. Bill To */}
            <fieldset className="inv-fieldset">
              <legend>Bill To &amp; WhatsApp Customer</legend>
              <div className="inv-grid-2">
                <label className="inv-field">
                  <span>Nama Customer</span>
                  <input
                    type="text"
                    value={inv.customerName}
                    onChange={(e) => updateField('customerName', e.target.value)}
                    placeholder="Nama Lengkap / Perusahaan"
                  />
                </label>
                <label className="inv-field">
                  <span>No. WA Customer (Share)</span>
                  <input
                    type="tel"
                    value={inv.customerPhone}
                    onChange={(e) => updateField('customerPhone', e.target.value)}
                    placeholder="0812xxxxxxxx"
                  />
                </label>
                <label className="inv-field inv-span-2">
                  <span>Street, Address</span>
                  <input
                    type="text"
                    value={inv.billToAddress}
                    onChange={(e) => updateField('billToAddress', e.target.value)}
                    placeholder="Alamat jalan / hotel / kantor customer"
                  />
                </label>
                <label className="inv-field inv-span-2">
                  <span>City State, Zip Code</span>
                  <input
                    type="text"
                    value={inv.billToCity}
                    onChange={(e) => updateField('billToCity', e.target.value)}
                    placeholder="Medan, Sumatera Utara 20144"
                  />
                </label>
              </div>
            </fieldset>

            {/* 3. Line Items */}
            <fieldset className="inv-fieldset">
              <legend>Rincian Item &amp; Harga (Auto-Kalkulasi)</legend>
              <div className="inv-items-editor">
                {inv.items.map((item, idx) => (
                  <div className="inv-item-row" key={item.id || idx}>
                    <div className="inv-item-row-top">
                      <span className="inv-item-idx">#{idx + 1}</span>
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateItem(idx, { description: e.target.value })}
                        placeholder="Deskripsi unit / layanan"
                        aria-label={`Deskripsi item ${idx + 1}`}
                      />
                      {inv.items.length > 1 && (
                        <button
                          type="button"
                          className="inv-item-del"
                          onClick={() => removeItem(idx)}
                          title="Hapus baris"
                          aria-label="Hapus baris"
                        >
                          ×
                        </button>
                      )}
                    </div>
                    <div className="inv-item-row-nums">
                      <label className="inv-mini-field">
                        <span>Qty</span>
                        <input
                          type="number"
                          min={1}
                          step={1}
                          value={item.qty}
                          onChange={(e) => updateItem(idx, { qty: Math.max(0, Number(e.target.value)) })}
                        />
                      </label>
                      <label className="inv-mini-field">
                        <span>Satuan</span>
                        <input
                          type="text"
                          value={item.unit}
                          onChange={(e) => updateItem(idx, { unit: e.target.value })}
                          placeholder="hari"
                        />
                      </label>
                      <label className="inv-mini-field inv-mini-price">
                        <span>Price (Rp)</span>
                        <input
                          type="number"
                          min={0}
                          step={50000}
                          value={item.price}
                          onChange={(e) => updateItem(idx, { price: Math.max(0, Number(e.target.value)) })}
                        />
                      </label>
                    </div>
                  </div>
                ))}
                <button type="button" className="btn light btn-sm inv-add-item-btn" onClick={addItem}>
                  + Tambah Item Layanan
                </button>
              </div>
            </fieldset>

            {/* 4. Custom DP %, Discount %, Tax %, Paid */}
            <fieldset className="inv-fieldset">
              <legend>Down Payment (Custom %), Diskon, Pajak &amp; Terbayar</legend>
              <div className="inv-dp-chips">
                <span>DP Cepat:</span>
                {[20, 30, 50, 100].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    className={`inv-dp-chip ${inv.dpPercent === pct ? 'active' : ''}`}
                    onClick={() => handleDpPercentChange(pct)}
                  >
                    {pct}%{pct === 20 ? ' (Default)' : ''}
                  </button>
                ))}
              </div>
              <div className="inv-grid-2">
                <label className="inv-field">
                  <span>Custom DP (%)</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={inv.dpPercent}
                    onChange={(e) => handleDpPercentChange(Number(e.target.value))}
                  />
                </label>
                <label className="inv-field">
                  <span>Discount (%)</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step={0.5}
                    value={inv.discountPercent}
                    onChange={(e) =>
                      updateField('discountPercent', Math.max(0, Math.min(100, Number(e.target.value))))
                    }
                  />
                </label>
                <label className="inv-field">
                  <span>Tax / Pajak (%)</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step={0.5}
                    value={inv.taxPercent}
                    onChange={(e) =>
                      updateField('taxPercent', Math.max(0, Math.min(100, Number(e.target.value))))
                    }
                  />
                </label>
                <label className="inv-field">
                  <span>Paid / Sudah Dibayar (Rp)</span>
                  <input
                    type="number"
                    min={0}
                    step={50000}
                    value={inv.paidAmount}
                    onChange={(e) => updateField('paidAmount', Math.max(0, Number(e.target.value)))}
                  />
                </label>
              </div>
            </fieldset>

            {/* 5. Rekening, Payment Terms & Notes */}
            <fieldset className="inv-fieldset">
              <legend>Rekening Pembayaran, Payment Terms &amp; Notes</legend>
              <div className="inv-grid-2">
                <label className="inv-field">
                  <span>Bank</span>
                  <input
                    type="text"
                    value={inv.bankName}
                    onChange={(e) => updateField('bankName', e.target.value)}
                  />
                </label>
                <label className="inv-field">
                  <span>No. Rekening</span>
                  <input
                    type="text"
                    value={inv.bankAccount}
                    onChange={(e) => updateField('bankAccount', e.target.value)}
                  />
                </label>
                <label className="inv-field inv-span-2">
                  <span>Atas Nama Rekening</span>
                  <input
                    type="text"
                    value={inv.bankHolder}
                    onChange={(e) => updateField('bankHolder', e.target.value)}
                  />
                </label>
                <label className="inv-field inv-span-2">
                  <span>Payment Terms</span>
                  <textarea
                    rows={2}
                    value={inv.paymentTerms}
                    onChange={(e) => updateField('paymentTerms', e.target.value)}
                  />
                </label>
                <label className="inv-field inv-span-2">
                  <span>Notes (Pisahkan per baris untuk poin)</span>
                  <textarea
                    rows={3}
                    value={inv.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="Tulis catatan tambahan untuk customer..."
                  />
                </label>
              </div>
            </fieldset>
          </aside>
        )}

        {/* RIGHT: PIXEL-PERFECT A5 LUXURY INVOICE SHEET */}
        <div className="inv-preview-stage">
          <div className="inv-a5-sheet" ref={sheetRef}>
            {/* Decorative gold top bar */}
            <div className="inv-gold-ribbon" />

            {/* HEADER BAND */}
            <header className="inv-a5-header">
              <div className="inv-a5-brand">
                <img
                  src="/hifara-light.svg"
                  alt="Logo HIFARA"
                  className="inv-a5-logo"
                  crossOrigin="anonymous"
                />
                <div className="inv-a5-company-meta">
                  <span className="inv-a5-company-name">{INVOICE_COMPANY.name}</span>
                  <span className="inv-a5-company-sub">Luxury Mobility &amp; Executive Rental · Medan</span>
                </div>
              </div>

              <div className="inv-a5-heading">
                <h1 className="inv-a5-bold-title">INVOICE</h1>
                <div className="inv-a5-number-pill">{inv.invoiceNumber}</div>
              </div>
            </header>

            {/* BILL TO & META DATES */}
            <section className="inv-a5-meta-row">
              <div className="inv-a5-billto">
                <span className="inv-a5-kicker">BILL TO :</span>
                <strong className="inv-a5-cust-name">{inv.customerName || 'Pelanggan HIFARA'}</strong>
                <p>{inv.billToAddress || 'Kota Medan'}</p>
                <p>{inv.billToCity || 'Medan, Sumatera Utara'}</p>
                {inv.customerPhone && <p className="inv-a5-cust-phone">WA: {inv.customerPhone}</p>}
              </div>

              <div className="inv-a5-dates">
                <div className="inv-a5-date-item">
                  <span>Invoice Date</span>
                  <strong>{formatInvoiceDateIndo(inv.invoiceDate)}</strong>
                </div>
                <div className="inv-a5-date-item">
                  <span>Due Date Invoice</span>
                  <strong>{formatInvoiceDateIndo(inv.dueDate)}</strong>
                </div>
                <div className="inv-a5-date-item">
                  <span>Ref. Booking</span>
                  <strong>{inv.sourceCode}</strong>
                </div>
                <div className={`inv-a5-status-chip is-${totals.paymentStatus.toLowerCase().replace(/\s+/g, '-')}`}>
                  {totals.paymentStatus}
                </div>
              </div>
            </section>

            {/* ITEMS TABLE */}
            <section className="inv-a5-table-wrap">
              <table className="inv-a5-table">
                <thead>
                  <tr>
                    <th className="col-no">#</th>
                    <th className="col-item">ITEM</th>
                    <th className="col-qty">QTY</th>
                    <th className="col-price">PRICE</th>
                    <th className="col-amt">AMOUNT (TOTAL)</th>
                  </tr>
                </thead>
                <tbody>
                  {inv.items.map((it, idx) => {
                    const lineTotal = Math.round((Number(it.qty) || 0) * (Number(it.price) || 0));
                    return (
                      <tr key={it.id || idx}>
                        <td className="col-no">{idx + 1}.</td>
                        <td className="col-item">{it.description || '-'}</td>
                        <td className="col-qty">
                          {it.qty} {it.unit}
                        </td>
                        <td className="col-price">{formatInvoiceRp(it.price)}</td>
                        <td className="col-amt">{formatInvoiceRp(lineTotal)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>

            {/* LOWER SPLIT: BANK + TERMS + NOTES | TOTALS */}
            <section className="inv-a5-lower">
              <div className="inv-a5-left-info">
                <div className="inv-a5-bank-card">
                  <span className="inv-a5-kicker">REKENING PEMBAYARAN</span>
                  <div className="inv-a5-bank-line">
                    <span>Bank</span>
                    <strong>{inv.bankName || INVOICE_COMPANY.bankName}</strong>
                  </div>
                  <div className="inv-a5-bank-line">
                    <span>No. Rekening</span>
                    <strong className="inv-a5-acc-num">{inv.bankAccount || INVOICE_COMPANY.bankAccount}</strong>
                  </div>
                  <div className="inv-a5-bank-holder">
                    a.n. {inv.bankHolder || INVOICE_COMPANY.bankHolder}
                  </div>
                </div>

                {inv.paymentTerms && (
                  <div className="inv-a5-terms-block">
                    <span className="inv-a5-kicker">PAYMENT TERMS :</span>
                    <p>{inv.paymentTerms}</p>
                  </div>
                )}

                {noteLines.length > 0 && (
                  <div className="inv-a5-notes-block">
                    <span className="inv-a5-kicker">NOTES :</span>
                    <ul>
                      {noteLines.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="inv-a5-totals-card">
                <div className="inv-a5-tot-row">
                  <span>Sub Total</span>
                  <strong>{formatInvoiceRp(totals.subTotal)}</strong>
                </div>
                <div className="inv-a5-tot-row">
                  <span>Discount ({totals.discountPct}%)</span>
                  <strong>
                    {totals.discountAmount > 0 ? `-${formatInvoiceRp(totals.discountAmount)}` : 'Rp. 0'}
                  </strong>
                </div>
                <div className="inv-a5-tot-row">
                  <span>Tax ({totals.taxPct}%)</span>
                  <strong>{formatInvoiceRp(totals.taxAmount)}</strong>
                </div>
                <div className="inv-a5-tot-row is-dp">
                  <span>Down Payment ({totals.dpPct}%)</span>
                  <strong>{formatInvoiceRp(totals.dpAmount)}</strong>
                </div>
                <div className="inv-a5-tot-row is-paid">
                  <span>Paid</span>
                  <strong>{formatInvoiceRp(totals.paidAmount)}</strong>
                </div>

                <div className="inv-a5-grand-box">
                  <span>Total Payment</span>
                  <strong>{formatInvoiceRp(totals.totalPayment)}</strong>
                </div>
              </div>
            </section>

            {/* FOOTER BAND: ADDRESS - WEBSITE - SOCIAL MEDIA */}
            <footer className="inv-a5-footer">
              <div className="inv-a5-footer-addr">{companyAddress}</div>
              <div className="inv-a5-footer-links">
                <span>🌐 {cleanHost}</span>
                <span className="inv-a5-dot">•</span>
                <span>IG · TikTok · Facebook : <strong>{INVOICE_COMPANY.socialHandle}</strong></span>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
