'use client';
import { useEffect, useMemo, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import CurrencyInput from './CurrencyInput';
import ModernDatePicker from './ModernDatePicker';
import {
  DEFAULT_PAYMENT_TERMS_LIST,
  INVOICE_COMPANY,
  INVOICE_SERVICE_PRESETS,
  OFFICIAL_FLEET_NAMES,
  RENTAL_TYPES,
  type InvoiceLineItem,
  type InvoiceRecord,
  buildCustomerGreetingWaUrl,
  buildDefaultPaymentTerms,
  buildInvoiceShareWaUrl,
  calcInvoiceTotals,
  formatInvoiceDateIndo,
  formatInvoiceDateShort,
  formatInvoiceRp,
  isBusinessRentalType,
  parsePaymentTermPoints,
  resolvePaymentTerms,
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
  const [inv, setInv] = useState<InvoiceRecord>(() => ({
    ...initialInvoice,
    paymentTerms: resolvePaymentTerms(initialInvoice.paymentTerms),
  }));
  const [termPoints, setTermPoints] = useState<string[]>(() =>
    parsePaymentTermPoints(initialInvoice.paymentTerms)
  );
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

  const syncTermPoints = (nextPoints: string[]) => {
    setTermPoints(nextPoints);
    const serialized = nextPoints
      .map((s) => s.replace(/\r?\n/g, ' ').trim())
      .filter(Boolean)
      .join('\n');
    updateField('paymentTerms', serialized);
  };

  const updateTermPoint = (idx: number, val: string) => {
    const next = termPoints.map((p, i) => (i === idx ? val : p));
    syncTermPoints(next);
  };

  const addTermPoint = () => {
    setTermPoints((prev) => [...prev, '']);
  };

  const removeTermPoint = (idx: number) => {
    const next = termPoints.filter((_, i) => i !== idx);
    syncTermPoints(next);
  };

  const resetDefaultTermPoints = () => {
    syncTermPoints([...DEFAULT_PAYMENT_TERMS_LIST]);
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

  const addItem = (presetType: 'unit' | 'service' | 'custom' = 'custom') => {
    setInv((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        presetType === 'unit'
          ? {
              id: `unit-${Date.now()}`,
              description: `Sewa ${OFFICIAL_FLEET_NAMES[0]} + Supir (12 Jam/Hari)`,
              qty: 1,
              unit: 'hari',
              price: 0,
            }
          : presetType === 'service'
          ? {
              id: `svc-${Date.now()}`,
              description: INVOICE_SERVICE_PRESETS[0].label,
              qty: 1,
              unit: INVOICE_SERVICE_PRESETS[0].unit,
              price: 0,
            }
          : {
              id: `item-${Date.now()}`,
              description: 'Layanan Tambahan / Lainnya',
              qty: 1,
              unit: 'paket',
              price: 0,
            },
      ],
    }));
  };

  const applyUnitPreset = (idx: number, unitName: string) => {
    if (!unitName) return;
    const dest = inv.rentalDestination ? ` — ${inv.rentalDestination}` : ' + Supir (12 Jam/Hari)';
    updateItem(idx, {
      description: `Sewa ${unitName}${dest}`,
      unit: 'hari',
    });
  };

  const applyServicePreset = (idx: number, serviceLabel: string) => {
    if (!serviceLabel) return;
    const found = INVOICE_SERVICE_PRESETS.find((x) => x.label === serviceLabel);
    updateItem(idx, {
      description: serviceLabel,
      unit: found?.unit || 'paket',
    });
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
      showToast('Gagal mengunduh PDF. Silakan coba kembali.');
    } finally {
      setDownloading(false);
    }
  };

  const handleShareWhatsApp = async () => {
    if (sharing) return;
    setSharing(true);
    try {
      const waUrl = buildInvoiceShareWaUrl(inv);
      const caption = new URL(waUrl).searchParams.get('text') || '';

      try {
        if (navigator.clipboard?.writeText && caption) {
          await navigator.clipboard.writeText(caption);
        }
      } catch {
        // ignore clipboard permission
      }

      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (admin && !inv.forwardedToCustomer) {
        const updated: InvoiceRecord = {
          ...inv,
          forwardedToCustomer: true,
          forwardedAt: new Date().toISOString(),
        };
        setInv(updated);
        persistInvoice(updated, 'Caption invoice dibuka di WhatsApp & ditandai sudah diteruskan.');
      } else {
        showToast('Caption invoice berhasil dibuka di WhatsApp.');
      }
    } finally {
      setSharing(false);
    }
  };

  const directChatWaUrl = useMemo(
    () => buildCustomerGreetingWaUrl(inv.customerName, inv.customerPhone),
    [inv.customerName, inv.customerPhone]
  );

  const noteLines = useMemo(() => {
    return (inv.notes || '')
      .split(/\r?\n/)
      .map((s) => s.replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean);
  }, [inv.notes]);

  const termLines = useMemo(() => {
    return (inv.paymentTerms || '')
      .split(/\r?\n/)
      .map((s) => s.replace(/^(?:\d+[.)]\s*|[-•*]\s*)/, '').trim())
      .filter(Boolean);
  }, [inv.paymentTerms]);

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

          <button
            type="button"
            className="btn light btn-sm"
            onClick={handleDownloadPdf}
            disabled={downloading}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>{downloading ? 'Menyiapkan PDF...' : 'Download PDF'}</span>
          </button>

          {admin && (
            <button
              type="button"
              className="btn wa-price-btn btn-sm"
              onClick={handleShareWhatsApp}
              disabled={sharing}
              title={
                inv.customerPhone
                  ? `Share caption invoice ke WA ${inv.customerPhone}`
                  : 'Isi nomor WA Customer untuk share langsung'
              }
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              <span>{sharing ? 'Membuka...' : 'Share ke WA'}</span>
            </button>
          )}

          {admin && (
            <a
              href={directChatWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn light btn-sm"
              title={
                inv.customerPhone
                  ? `Chat langsung ke WA ${inv.customerName || inv.customerPhone}`
                  : 'Chat langsung ke WhatsApp Customer'
              }
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span>Chat Customer</span>
            </a>
          )}

          {admin && onSave && (
            <button
              type="button"
              className="btn gold btn-shine btn-sm"
              disabled={isPending}
              onClick={() => persistInvoice(inv, 'Data invoice berhasil disimpan ke database.')}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              <span>{isPending ? 'Menyimpan...' : 'Simpan'}</span>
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
                    <div className="inv-field">
                      <span>Invoice Date</span>
                      <ModernDatePicker
                        name="inv_date_ui"
                        value={inv.invoiceDate}
                        onChange={(v) => updateField('invoiceDate', v)}
                        ariaLabel="Invoice Date"
                      />
                    </div>
                    <div className="inv-field">
                      <span>Due Date Invoice</span>
                      <ModernDatePicker
                        name="inv_due_ui"
                        value={inv.dueDate}
                        onChange={(v) => updateField('dueDate', v)}
                        ariaLabel="Due Date Invoice"
                      />
                    </div>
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
                    <div className="inv-field">
                      <span>Tanggal Sewa (Dari)</span>
                      <ModernDatePicker
                        name="inv_start_ui"
                        value={inv.rentalStartDate || ''}
                        onChange={(v) => updateField('rentalStartDate', v)}
                        ariaLabel="Tanggal Sewa Dari"
                      />
                    </div>
                    <div className="inv-field">
                      <span>Tanggal Sewa (Sampai)</span>
                      <ModernDatePicker
                        name="inv_end_ui"
                        value={inv.rentalEndDate || ''}
                        onChange={(v) => updateField('rentalEndDate', v)}
                        ariaLabel="Tanggal Sewa Sampai"
                      />
                    </div>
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
                  <legend>Rincian Unit Kendaraan, Layanan &amp; Harga (Auto-Format Rp.)</legend>
                  <div className="inv-items-editor">
                    {inv.items.map((item, idx) => (
                      <div className="inv-item-row" key={item.id || idx}>
                        <div className="inv-item-picker-bar">
                          <select
                            aria-label={`Pilih unit armada untuk item ${idx + 1}`}
                            defaultValue=""
                            onChange={(e) => {
                              applyUnitPreset(idx, e.target.value);
                              e.target.value = '';
                            }}
                          >
                            <option value="">+ Pilih Unit Armada…</option>
                            {OFFICIAL_FLEET_NAMES.map((u) => (
                              <option key={u} value={u}>
                                {u}
                              </option>
                            ))}
                          </select>
                          <select
                            aria-label={`Pilih layanan tambahan untuk item ${idx + 1}`}
                            defaultValue=""
                            onChange={(e) => {
                              applyServicePreset(idx, e.target.value);
                              e.target.value = '';
                            }}
                          >
                            <option value="">+ Pilih Layanan…</option>
                            {INVOICE_SERVICE_PRESETS.map((svc) => (
                              <option key={svc.label} value={svc.label}>
                                {svc.label}
                              </option>
                            ))}
                          </select>
                        </div>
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
                    <div className="inv-add-btn-row">
                      <button
                        type="button"
                        className="btn gold btn-sm inv-add-item-btn"
                        onClick={() => addItem('unit')}
                      >
                        + Tambah Unit Kendaraan
                      </button>
                      <button
                        type="button"
                        className="btn light btn-sm inv-add-item-btn"
                        onClick={() => addItem('service')}
                      >
                        + Tambah Layanan / Lainnya
                      </button>
                    </div>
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
                    <div className="inv-field inv-span-2">
                      <span className="inv-field-head-row">
                        <span>Payment Terms (Poin Bernomor)</span>
                        <button
                          type="button"
                          className="inv-inline-reset-btn"
                          onClick={resetDefaultTermPoints}
                          title="Kembalikan ke 4 poin Payment Terms standar HIFARA"
                        >
                          Reset Standar (4 Poin)
                        </button>
                      </span>

                      <div className="inv-terms-builder">
                        {termPoints.map((pt, idx) => (
                          <div className="inv-term-row" key={idx}>
                            <span className="inv-term-num" aria-hidden="true">
                              {idx + 1}
                            </span>
                            <textarea
                              rows={2}
                              value={pt}
                              onChange={(e) => updateTermPoint(idx, e.target.value)}
                              placeholder={`Tulis poin ketentuan pembayaran ke-${idx + 1}...`}
                              aria-label={`Payment Term poin ${idx + 1}`}
                            />
                            <button
                              type="button"
                              className="inv-term-del"
                              onClick={() => removeTermPoint(idx)}
                              title={`Hapus poin ${idx + 1}`}
                              aria-label={`Hapus poin ${idx + 1}`}
                            >
                              ×
                            </button>
                          </div>
                        ))}

                        <button
                          type="button"
                          className="inv-term-add-btn"
                          onClick={addTermPoint}
                        >
                          + Tambah Poin Payment Terms
                        </button>
                      </div>
                    </div>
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

                {termLines.length > 0 && (
                  <div className="inv-a5-terms-block">
                    <span className="inv-a5-kicker">PAYMENT TERMS :</span>
                    <ol>
                      {termLines.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ol>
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
