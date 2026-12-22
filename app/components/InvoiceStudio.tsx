'use client';
import { useEffect, useMemo, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import CurrencyInput from './CurrencyInput';
import {
  INVOICE_COMPANY,
  RENTAL_TYPES,
  type InvoiceLineItem,
  type InvoiceRecord,
  buildDefaultPaymentTerms,
  buildInvoiceShareWaUrl,
  calcInvoiceTotals,
  formatInvoiceDateIndo,
  formatInvoiceDateShort,
  formatInvoiceRp,
  isBusinessRentalType,
} from '../../lib/invoice';

type Props = {
  initialInvoice: InvoiceRecord;
  companyAddress?: string;
  siteUrl?: string;
  admin?: boolean;
  backHref?: string;
  onSave?: (formData: FormData) => void | Promise<void>;
};

type EditorTab = 'info' | 'items' | 'payment';

export default function InvoiceStudio({
  initialInvoice,
  companyAddress = INVOICE_COMPANY.address,
  siteUrl = INVOICE_COMPANY.website,
  admin = false,
  backHref = '/admin/invoice',
  onSave,
}: Props) {
  const [inv, setInv] = useState<InvoiceRecord>(initialInvoice);
  const [tab, setTab] = useState<EditorTab>('info');
  const [downloading, setDownloading] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [toast, setToast] = useState('');
  const [isPending, startTransition] = useTransition();
  const [previewScale, setPreviewScale] = useState(1);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const stageWrapRef = useRef<HTMLDivElement | null>(null);

  // Measure preview column width so the exact 559×794 (A5) sheet scales proportionally 1:1 without shifting layout
  useEffect(() => {
    const el = stageWrapRef.current;
    if (!el) return;
    const recalc = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setPreviewScale(Math.min(1, w / 559));
      }
    };
    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const totals = useMemo(() => calcInvoiceTotals(inv), [inv]);
  const cleanHost = useMemo(
    () => siteUrl.replace(/^https?:\/\//i, '').replace(/\/+$/, '') || INVOICE_COMPANY.website,
    [siteUrl]
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? '' : cur)), 5200);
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

  const buildPdfFile = async (): Promise<{ blob: Blob; file: File; filename: string } | null> => {
    const el = sheetRef.current;
    if (!el) return null;

    const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
      import('html2canvas'),
      import('jspdf'),
    ]);

    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    // Clone the exact 559×794 A5 sheet offscreen at scale 1 (no CSS transform) so PDF output is 100% 1:1 identical with zero cropping or text shift!
    const host = document.createElement('div');
    host.style.position = 'fixed';
    host.style.left = '-10000px';
    host.style.top = '0';
    host.style.width = '559px';
    host.style.height = '794px';
    host.style.overflow = 'hidden';
    host.style.background = '#ffffff';
    host.style.zIndex = '-1';
    const clone = el.cloneNode(true) as HTMLDivElement;
    clone.style.transform = 'none';
    clone.style.width = '559px';
    clone.style.minWidth = '559px';
    clone.style.maxWidth = '559px';
    clone.style.height = '794px';
    clone.style.minHeight = '794px';
    clone.style.boxShadow = 'none';
    clone.style.border = '0';
    clone.style.borderRadius = '0';
    clone.style.margin = '0';
    host.appendChild(clone);
    document.body.appendChild(host);

    try {
      // Wait for all images inside clone to be decoded
      const imgs = Array.from(clone.querySelectorAll('img'));
      await Promise.all(
        imgs.map(
          (img) =>
            img.complete
              ? Promise.resolve()
              : new Promise<void>((res) => {
                  img.onload = () => res();
                  img.onerror = () => res();
                })
        )
      );

      const canvas = await html2canvas(clone, {
        scale: 3,
        width: 559,
        height: 794,
        windowWidth: 559,
        windowHeight: 794,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a5', // Exact full-bleed A5: 148mm x 210mm
        compress: true,
      });

      pdf.addImage(imgData, 'PNG', 0, 0, 148, 210, undefined, 'FAST');

      const safeFile = (inv.invoiceNumber || inv.sourceCode || 'INVOICE-HIFARA')
        .replace(/[^A-Za-z0-9-_]/g, '_')
        .trim();
      const filename = `${safeFile}.pdf`;
      const blob = pdf.output('blob');
      const file = new File([blob], filename, { type: 'application/pdf' });
      return { blob, file, filename };
    } finally {
      host.remove();
    }
  };

  const triggerBlobDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const built = await buildPdfFile();
      if (!built) throw new Error('no-element');
      triggerBlobDownload(built.blob, built.filename);
      showToast(`Invoice PDF berhasil diunduh (${built.filename}).`);
    } catch {
      showToast('Gagal membuat PDF otomatis. Gunakan tombol Cetak PDF → Simpan sebagai PDF.');
    } finally {
      setDownloading(false);
    }
  };

  const handleShareWhatsApp = async () => {
    if (sharing) return;
    setSharing(true);
    try {
      const waUrl = buildInvoiceShareWaUrl(inv);
      const caption = decodeURIComponent(waUrl.split('text=')[1] || '');
      const built = await buildPdfFile();

      // Copy caption to clipboard as convenience
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(caption);
        }
      } catch {
        // ignore clipboard permission
      }

      // 1. Mobile / Safari native Share Sheet (sends PDF file + Caption directly into WhatsApp!)
      const navAny = navigator as Navigator & {
        canShare?: (data?: ShareData) => boolean;
      };
      if (built && navAny.canShare && navAny.canShare({ files: [built.file] })) {
        try {
          await navigator.share({
            title: `Invoice ${inv.invoiceNumber}`,
            text: caption,
            files: [built.file],
          });
          if (admin && !inv.forwardedToCustomer) {
            const updated: InvoiceRecord = {
              ...inv,
              forwardedToCustomer: true,
              forwardedAt: new Date().toISOString(),
            };
            setInv(updated);
            persistInvoice(updated, 'PDF + Caption dibagikan & ditandai sudah diteruskan ke customer.');
          } else {
            showToast('Invoice PDF + Caption berhasil dibagikan.');
          }
          return;
        } catch (err) {
          // If user dismissed share sheet, stop; otherwise fall back to desktop flow
          if (err instanceof DOMException && err.name === 'AbortError') {
            return;
          }
        }
      }

      // 2. Desktop Browsers: Auto-download PDF + open WA Customer chat pre-filled with Caption
      if (built) {
        triggerBlobDownload(built.blob, built.filename);
      }
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (admin && !inv.forwardedToCustomer) {
        const updated: InvoiceRecord = {
          ...inv,
          forwardedToCustomer: true,
          forwardedAt: new Date().toISOString(),
        };
        setInv(updated);
        persistInvoice(
          updated,
          `PDF (${built?.filename || 'Invoice.pdf'}) otomatis terunduh & WA Customer terbuka — tinggal lampirkan file PDF ke chat WA!`
        );
      } else {
        showToast(
          `PDF (${built?.filename || 'Invoice.pdf'}) otomatis terunduh & WA Customer terbuka — tinggal lampirkan file PDF ke chat WA!`
        );
      }
    } finally {
      setSharing(false);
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
      {/* TOP ACTION BAR */}
      <div className="inv-action-bar no-print">
        <div className="inv-action-left">
          <Link href={backHref} className="btn light btn-sm">
            ← Kembali
          </Link>
          <div className="inv-action-title">
            <strong>{inv.invoiceNumber}</strong>
            <span>Ref: {inv.sourceCode}</span>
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
                {inv.forwardedToCustomer ? 'Sudah Diteruskan' : 'Tandai Diteruskan'}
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
              {isPending ? 'Menyimpan...' : 'Simpan'}
            </button>
          )}

          <button
            type="button"
            className="btn gold btn-shine btn-sm"
            onClick={handleDownloadPdf}
            disabled={downloading}
          >
            {downloading ? 'Menyiapkan PDF...' : 'Download PDF'}
          </button>

          <button type="button" className="btn light btn-sm" onClick={() => window.print()}>
            Cetak PDF
          </button>

          {admin && (
            <button
              type="button"
              className="btn wa-price-btn btn-sm"
              onClick={handleShareWhatsApp}
              disabled={sharing}
              title={
                inv.customerPhone
                  ? `Share Caption + PDF ke WA ${inv.customerPhone}`
                  : 'Isi nomor WA Customer untuk share langsung'
              }
            >
              {sharing ? 'Menyiapkan...' : 'Share WA (PDF + Caption)'}
            </button>
          )}
        </div>
      </div>

      {toast && (
        <div className="inv-toast no-print" role="status">
          {toast}
        </div>
      )}

      {/* WORKSPACE: CLEAN TABBED EDITOR + STICKY LIVE PREVIEW */}
      <div className={`inv-workspace ${admin ? 'is-admin-split' : 'is-customer-center'}`}>
        {admin && (
          <aside className="inv-editor card no-print" aria-label="Editor Invoice Admin">
            <div className="inv-editor-head">
              <div>
                <h3>Pengaturan &amp; Isi Invoice</h3>
                <small>Edit data di bawah — pratinjau &amp; kalkulasi langsung terupdate otomatis.</small>
              </div>
              <div className="inv-live-pill">
                <small>Total Tagihan</small>
                <strong>{formatInvoiceRp(totals.totalPayment)}</strong>
              </div>
            </div>

            <div className="inv-editor-tabs" role="tablist" aria-label="Bagian editor invoice">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'info'}
                className={`inv-tab-btn ${tab === 'info' ? 'active' : ''}`}
                onClick={() => setTab('info')}
              >
                1. Info &amp; Bill To
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'items'}
                className={`inv-tab-btn ${tab === 'items' ? 'active' : ''}`}
                onClick={() => setTab('items')}
              >
                2. Item ({inv.items.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'payment'}
                className={`inv-tab-btn ${tab === 'payment' ? 'active' : ''}`}
                onClick={() => setTab('payment')}
              >
                3. DP &amp; Bank
              </button>
            </div>

            {tab === 'info' && (
              <div className="inv-tab-pane">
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

                <fieldset className="inv-fieldset">
                  <legend>Bill To &amp; WhatsApp Customer</legend>
                  <div className="inv-grid-2">
                    <label className="inv-field">
                      <span>Nama Profil Penyewa / PIC</span>
                      <input
                        type="text"
                        value={inv.customerName}
                        onChange={(e) => updateField('customerName', e.target.value)}
                        placeholder="Nama Lengkap Penyewa"
                      />
                    </label>
                    <label className="inv-field">
                      <span>No. WA Customer</span>
                      <input
                        type="tel"
                        value={inv.customerPhone}
                        onChange={(e) => updateField('customerPhone', e.target.value)}
                        placeholder="0812xxxxxxxx"
                      />
                    </label>
                    {isBusinessRentalType(inv.rentalType) && (
                      <label className="inv-field inv-span-2">
                        <span>
                          {inv.rentalType === 'Kebutuhan Company'
                            ? 'Nama Perusahaan / Instansi'
                            : 'Nama Bisnis Rental (R2R)'}
                        </span>
                        <input
                          type="text"
                          value={inv.businessName || ''}
                          onChange={(e) => updateField('businessName', e.target.value)}
                          placeholder="Masukkan nama bisnis / perusahaan"
                        />
                      </label>
                    )}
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

                <fieldset className="inv-fieldset">
                  <legend>Detail Kebutuhan Sewa, Tanggal &amp; Tujuan</legend>
                  <div className="inv-grid-2">
                    <label className="inv-field inv-span-2">
                      <span>Jenis Kebutuhan Sewa</span>
                      <select
                        value={inv.rentalType || RENTAL_TYPES[0]}
                        onChange={(e) => updateField('rentalType', e.target.value)}
                      >
                        {RENTAL_TYPES.map((rt) => (
                          <option key={rt} value={rt}>
                            {rt}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="inv-field">
                      <span>Tanggal Sewa (Dari)</span>
                      <input
                        type="date"
                        value={inv.rentalStartDate || ''}
                        onChange={(e) => updateField('rentalStartDate', e.target.value)}
                      />
                    </label>
                    <label className="inv-field">
                      <span>Tanggal Sewa (Sampai)</span>
                      <input
                        type="date"
                        value={inv.rentalEndDate || ''}
                        onChange={(e) => updateField('rentalEndDate', e.target.value)}
                      />
                    </label>
                    <label className="inv-field inv-span-2">
                      <span>Tujuan Perjalanan</span>
                      <input
                        type="text"
                        value={inv.rentalDestination || ''}
                        onChange={(e) => updateField('rentalDestination', e.target.value)}
                        placeholder="Contoh: Bandara Kualanamu, Berastagi, Danau Toba"
                      />
                    </label>
                  </div>
                </fieldset>
              </div>
            )}

            {tab === 'items' && (
              <div className="inv-tab-pane">
                <fieldset className="inv-fieldset">
                  <legend>Rincian Item &amp; Harga (Auto-Format Rp.)</legend>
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
                              placeholder="1"
                              value={item.qty === 0 ? '' : item.qty}
                              onChange={(e) =>
                                updateItem(idx, {
                                  qty: e.target.value === '' ? 0 : Math.max(0, Number(e.target.value)),
                                })
                              }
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
                          <div className="inv-mini-field inv-mini-price">
                            <span>Price (Rupiah)</span>
                            <CurrencyInput
                              value={item.price}
                              onValueChange={(val) => updateItem(idx, { price: val })}
                              ariaLabel={`Harga item ${idx + 1}`}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <button type="button" className="btn light btn-sm inv-add-item-btn" onClick={addItem}>
                      + Tambah Item Layanan
                    </button>
                  </div>
                </fieldset>
              </div>
            )}

            {tab === 'payment' && (
              <div className="inv-tab-pane">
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
                        placeholder="20"
                        value={inv.dpPercent === 0 ? '' : inv.dpPercent}
                        onChange={(e) =>
                          handleDpPercentChange(e.target.value === '' ? 0 : Number(e.target.value))
                        }
                      />
                    </label>
                    <label className="inv-field">
                      <span>Discount (%)</span>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        step={0.5}
                        placeholder="0"
                        value={inv.discountPercent === 0 ? '' : inv.discountPercent}
                        onChange={(e) =>
                          updateField(
                            'discountPercent',
                            e.target.value === ''
                              ? 0
                              : Math.max(0, Math.min(100, Number(e.target.value)))
                          )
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
                        placeholder="0"
                        value={inv.taxPercent === 0 ? '' : inv.taxPercent}
                        onChange={(e) =>
                          updateField(
                            'taxPercent',
                            e.target.value === ''
                              ? 0
                              : Math.max(0, Math.min(100, Number(e.target.value)))
                          )
                        }
                      />
                    </label>
                    <div className="inv-field">
                      <span>Paid / Sudah Dibayar</span>
                      <CurrencyInput
                        value={inv.paidAmount}
                        onValueChange={(val) => updateField('paidAmount', val)}
                        ariaLabel="Nominal sudah dibayar"
                      />
                    </div>
                  </div>
                </fieldset>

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
              </div>
            )}
          </aside>
        )}

        {/* RIGHT: EXACT 1:1 SCALED FULL A5 INVOICE PREVIEW */}
        <div className="inv-preview-stage" ref={stageWrapRef}>
          <div
            className="inv-a5-scale-frame"
            style={{
              width: `${Math.round(559 * previewScale)}px`,
              height: `${Math.round(794 * previewScale)}px`,
            }}
          >
            <div
              className="inv-a5-sheet"
              ref={sheetRef}
              style={{
                transform: `scale(${previewScale})`,
                transformOrigin: 'top left',
              }}
            >
            <div className="inv-gold-ribbon" />

            {/* CLEAN HEADER: LOGO ONLY ON LEFT + BOLD INVOICE ON RIGHT */}
            <header className="inv-a5-header">
              <div className="inv-a5-brand">
                <img
                  src="/hifara-light.svg"
                  alt="Logo HIFARA"
                  className="inv-a5-logo"
                  crossOrigin="anonymous"
                />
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
                {isBusinessRentalType(inv.rentalType) && inv.businessName?.trim() ? (
                  <>
                    <strong className="inv-a5-cust-name">{inv.businessName.trim()}</strong>
                    <p className="inv-a5-pic-line">Attn: {inv.customerName || 'Pelanggan HIFARA'}</p>
                  </>
                ) : (
                  <strong className="inv-a5-cust-name">{inv.customerName || 'Pelanggan HIFARA'}</strong>
                )}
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
                  <span>{totals.paymentStatus}</span>
                </div>
              </div>
            </section>

            {/* TRIP SUMMARY STRIP: JENIS KEBUTUHAN SEWA, TANGGAL SEWA, TUJUAN */}
            <section className="inv-a5-trip-strip">
              <div className="inv-a5-trip-cell">
                <span>Jenis Kebutuhan Sewa</span>
                <strong>{inv.rentalType || RENTAL_TYPES[0]}</strong>
              </div>
              <div className="inv-a5-trip-cell">
                <span>Tanggal Sewa</span>
                <div className="inv-a5-trip-dates">
                  <div>
                    <em>Dari :</em> <strong>{formatInvoiceDateShort(inv.rentalStartDate)}</strong>
                  </div>
                  <div>
                    <em>Sampai :</em>{' '}
                    <strong>{formatInvoiceDateShort(inv.rentalEndDate || inv.rentalStartDate)}</strong>
                  </div>
                </div>
              </div>
              <div className="inv-a5-trip-cell">
                <span>Tujuan Perjalanan</span>
                <strong>{inv.rentalDestination || 'Dalam Kota Medan'}</strong>
              </div>
            </section>

            {/* CLEAN ITEMS TABLE */}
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

            {/* LOWER SPLIT: BANK MANDIRI LOGO + TERMS + NOTES | TOTALS */}
            <section className="inv-a5-lower">
              <div className="inv-a5-left-info">
                <div className="inv-a5-bank-card">
                  <div className="inv-a5-bank-head">
                    <span className="inv-a5-kicker" style={{ marginBottom: 0 }}>
                      REKENING PEMBAYARAN
                    </span>
                    <img
                      src="/images/mandiri-logo.svg"
                      alt="Bank Mandiri"
                      className="inv-a5-bank-logo"
                      crossOrigin="anonymous"
                    />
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

            {/* CLEAN FULL-WIDTH FOOTER BAND */}
            <footer className="inv-a5-footer">
              <div className="inv-a5-footer-addr">{companyAddress}</div>
              <div className="inv-a5-footer-links">
                <span>{cleanHost}</span>
                <span className="inv-a5-dot">•</span>
                <span>
                  IG · TikTok · Facebook : <strong>{INVOICE_COMPANY.socialHandle}</strong>
                </span>
              </div>
            </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
