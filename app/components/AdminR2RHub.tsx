'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import WhatsAppIcon from './WhatsAppIcon';
import { MediaPreviewModal, type MediaPreviewItem } from './MediaPreviewModal';
import {
  normalizeR2RPaymentStage,
  r2rBillStatusLabel,
  r2rPartnerStatusLabel,
  r2rPaymentStageLabel,
  type R2RBillStatus,
  type R2RBillingItem,
  type R2RPartnerRecord,
  type R2RPartnerStatus,
  type R2RPartnerSummary,
  type R2RPaymentRecord,
} from '../../lib/r2r';

function fmtRp(n: number) {
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.max(0, Math.round(n)));
}

function fmtDateShort(iso?: string) {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  });
}

function normalizeWaHref(rawPhone: string, text: string): string {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (!digits) return '#';
  const wa = digits.startsWith('0')
    ? `62${digits.slice(1)}`
    : digits.startsWith('8')
    ? `62${digits}`
    : digits;
  return `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
}

export default function AdminR2RHub({
  partners,
  billingItems,
  summary,
  payments,
  initialTab = 'mitra',
  action,
}: {
  partners: R2RPartnerRecord[];
  billingItems: R2RBillingItem[];
  summary: R2RPartnerSummary;
  payments: R2RPaymentRecord[];
  initialTab?: string;
  action: (formData: FormData) => void | Promise<void>;
}) {
  const normalizedTab =
    initialTab === 'unit' || initialTab === 'pembayaran' ? initialTab : 'mitra';
  const [tab, setTab] = useState<'mitra' | 'unit' | 'pembayaran'>(normalizedTab);
  const [partnerFilter, setPartnerFilter] = useState<'all' | R2RPartnerStatus>('all');
  const [billFilter, setBillFilter] = useState<'all' | R2RBillStatus>('all');
  const [search, setSearch] = useState('');
  const [selectedPartner, setSelectedPartner] = useState<R2RPartnerRecord | null>(null);
  const [validatingPay, setValidatingPay] = useState<R2RPaymentRecord | null>(null);
  const [mediaPreview, setMediaPreview] = useState<MediaPreviewItem | null>(null);

  const pendingApprovals = useMemo(
    () => partners.filter((p) => p.status === 'pending'),
    [partners]
  );
  const approvedPartners = useMemo(
    () => partners.filter((p) => p.status === 'approved'),
    [partners]
  );
  const pendingPayments = useMemo(
    () => payments.filter((p) => p.status === 'menunggu_validasi'),
    [payments]
  );

  const partnerMap = useMemo(() => {
    const m = new Map<string, R2RPartnerRecord>();
    for (const p of partners) m.set(p.id, p);
    return m;
  }, [partners]);

  const filteredPartners = useMemo(() => {
    const q = search.trim().toLowerCase();
    return partners.filter((p) => {
      if (partnerFilter !== 'all' && p.status !== partnerFilter) return false;
      if (!q) return true;
      return `${p.companyName} ${p.picName} ${p.picPhone} ${p.officeAddress} ${p.city}`
        .toLowerCase()
        .includes(q);
    });
  }, [partners, partnerFilter, search]);

  const filteredBills = useMemo(() => {
    const q = search.trim().toLowerCase();
    return billingItems.filter((b) => {
      if (billFilter !== 'all' && b.billStatus !== billFilter) return false;
      if (!q) return true;
      return `${b.bookingCode} ${b.partnerCompany} ${b.partnerName} ${b.fleetName} ${b.destination}`
        .toLowerCase()
        .includes(q);
    });
  }, [billingItems, billFilter, search]);

  return (
    <div className="ops-hub r2r-admin-hub">
      {/* KPI Summary Cards */}
      <div className="r2r-kpi-grid">
        <div className="r2r-kpi-card">
          <span className="r2r-kpi-ico is-gold" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </span>
          <div>
            <small>Mitra R2R Aktif</small>
            <strong>{approvedPartners.length} Partner</strong>
          </div>
        </div>

        <div className={`r2r-kpi-card ${pendingApprovals.length > 0 ? 'is-gold-ring' : ''}`}>
          <span className="r2r-kpi-ico is-amber" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15 14" />
            </svg>
          </span>
          <div>
            <small>Menunggu Approval</small>
            <strong>{pendingApprovals.length} Pengajuan</strong>
          </div>
        </div>

        <div className="r2r-kpi-card">
          <span className="r2r-kpi-ico is-blue" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 17h2a1 1 0 0 0 1-1v-3a2 2 0 0 0-1.4-1.9L18 10l-2.4-3.6A2 2 0 0 0 14 5.5H8.5a2 2 0 0 0-1.7 1L4.6 10l-1.9.9A2 2 0 0 0 2 12.7V16a1 1 0 0 0 1 1h2" />
              <circle cx="7.5" cy="17" r="2" />
              <circle cx="16.5" cy="17" r="2" />
            </svg>
          </span>
          <div>
            <small>Unit Aktif di Mitra</small>
            <strong>{summary.activeUnitsCount} Unit</strong>
          </div>
        </div>

        <div className={`r2r-kpi-card ${summary.overdueCount > 0 ? 'is-danger-ring' : ''}`}>
          <span className="r2r-kpi-ico is-red" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </span>
          <div>
            <small>Piutang Berjalan / Overdue</small>
            <strong>
              {fmtRp(summary.outstandingAmount)} ({summary.overdueCount} Overdue)
            </strong>
          </div>
        </div>

        <div className="r2r-kpi-card">
          <span className="r2r-kpi-ico is-green" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </span>
          <div>
            <small>Tervalidasi (Paid)</small>
            <strong>{fmtRp(summary.paidAmount)}</strong>
          </div>
        </div>
      </div>

      {/* Tabs + Search Bar */}
      <div className="r2r-admin-bar">
        <div className="r2r-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'mitra'}
            className={`r2r-tab ${tab === 'mitra' ? 'is-active' : ''}`}
            onClick={() => setTab('mitra')}
          >
            Approval &amp; Database Mitra ({partners.length})
            {pendingApprovals.length > 0 && (
              <span className="r2r-tab-count is-gold">{pendingApprovals.length}</span>
            )}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'unit'}
            className={`r2r-tab ${tab === 'unit' ? 'is-active' : ''}`}
            onClick={() => setTab('unit')}
          >
            Monitoring Unit R2R ({billingItems.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'pembayaran'}
            className={`r2r-tab ${tab === 'pembayaran' ? 'is-active' : ''}`}
            onClick={() => setTab('pembayaran')}
          >
            Validasi Pembayaran &amp; Piutang
            {(pendingPayments.length > 0 || summary.overdueCount > 0) && (
              <span className="r2r-tab-count is-red">
                {pendingPayments.length + summary.overdueCount}
              </span>
            )}
          </button>
        </div>

        <input
          type="search"
          className="r2r-search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama bisnis, PIC, WA, kode booking..."
        />
      </div>

      {/* TAB 1: PARTNER APPROVAL & DIRECTORY */}
      {tab === 'mitra' && (
        <section className="dash-card r2r-admin-card">
          <div className="r2r-panel-head">
            <div>
              <h3>Pengajuan &amp; Daftar Mitra R2R</h3>
              <p className="muted" style={{ margin: 0 }}>
                Verifikasi identitas usaha rental, setujui akses Dashboard Khusus Mitra R2R, dan
                atur termin pembayaran (TOP).
              </p>
            </div>
            <div className="r2r-filter-pills">
              {[
                ['all', 'Semua'],
                ['pending', 'Menunggu Approval'],
                ['approved', 'Aktif'],
                ['rejected', 'Ditolak'],
                ['suspended', 'Ditangguhkan'],
              ].map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  className={`r2r-filter-pill ${partnerFilter === k ? 'is-active' : ''}`}
                  onClick={() => setPartnerFilter(k as 'all' | R2RPartnerStatus)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {filteredPartners.length === 0 ? (
            <div className="r2r-empty-box">
              <p>Belum ada data pengajuan / mitra R2R pada filter ini.</p>
            </div>
          ) : (
            <div className="r2r-partner-grid">
              {filteredPartners.map((p) => {
                const pBills = billingItems.filter((b) => b.partnerId === p.id);
                const pDebt = pBills
                  .filter((b) => b.billStatus !== 'paid')
                  .reduce((s, b) => s + b.remainingAmount, 0);
                const waUrl = normalizeWaHref(
                  p.picPhone,
                  `Halo ${p.picName} (${p.companyName}), kami dari Tim Admin HIFARA terkait Kemitraan R2R.`
                );

                return (
                  <article key={p.id} className={`r2r-partner-card is-${p.status}`}>
                    <div className="r2r-partner-top">
                      <div className="r2r-partner-brand">
                        {p.logoUrl && (
                          <img
                            src={p.logoUrl}
                            alt={`Logo ${p.companyName}`}
                            className="r2r-partner-logo"
                          />
                        )}
                        <div>
                          <span className="r2r-type-badge">{p.businessType}</span>
                          <h4>{p.companyName}</h4>
                          <small>
                            PIC: <strong>{p.picName}</strong> ({p.picPosition}) · {p.picPhone}
                          </small>
                        </div>
                      </div>
                      <span
                        className={`r2r-bill-pill is-${
                          p.status === 'approved'
                            ? 'paid'
                            : p.status === 'pending'
                            ? 'menunggu_validasi'
                            : 'overdue'
                        }`}
                      >
                        {r2rPartnerStatusLabel(p.status)}
                      </span>
                    </div>

                    <div className="r2r-partner-details">
                      <div>
                        <small>Alamat Kantor</small>
                        <p>
                          {p.officeAddress}
                          {p.city ? `, ${p.city}` : ''}
                        </p>
                      </div>
                      {(p.picKtpNumber || p.npwpNumber || p.deedNumber) && (
                        <div className="r2r-legal-meta">
                          {p.picKtpNumber && (
                            <span>
                              NIK: <strong>{p.picKtpNumber}</strong>
                            </span>
                          )}
                          {p.npwpNumber && (
                            <span>
                              NPWP: <strong>{p.npwpNumber}</strong>
                            </span>
                          )}
                          {p.deedNumber && (
                            <span>
                              Akta/NIB: <strong>{p.deedNumber}</strong>
                            </span>
                          )}
                        </div>
                      )}
                      <div className="r2r-partner-stats">
                        <div>
                          <small>Termin (TOP)</small>
                          <strong>H+{p.paymentTermDays}</strong>
                        </div>
                        <div>
                          <small>Total Sewa</small>
                          <strong>{pBills.length} Trip</strong>
                        </div>
                        <div>
                          <small>Utang Aktif</small>
                          <strong className={pDebt > 0 ? 'is-red-txt' : ''}>{fmtRp(pDebt)}</strong>
                        </div>
                      </div>
                      {p.notes && (
                        <p className="r2r-partner-note">Catatan Mitra: {p.notes}</p>
                      )}
                      {p.approvalNote && (
                        <p className="r2r-val-note">Catatan Admin: {p.approvalNote}</p>
                      )}
                    </div>

                    <div className="r2r-partner-actions">
                      <button
                        type="button"
                        className="btn gold btn-sm"
                        onClick={() => setSelectedPartner(p)}
                      >
                        {p.status === 'pending' ? 'Proses Approval' : 'Kelola / Ubah Status'}
                      </button>
                      {p.picPhotoUrl && (
                        <button
                          type="button"
                          className="btn r2r-btn-soft btn-xs"
                          onClick={() =>
                            setMediaPreview({
                              url: p.picPhotoUrl || '',
                              title: `Foto PIC / Owner - ${p.companyName}`,
                              subtitle: `PIC: ${p.picName} (${p.picPosition})`,
                            })
                          }
                        >
                          Foto PIC
                        </button>
                      )}
                      {p.ktpUrl && (
                        <button
                          type="button"
                          className="btn r2r-btn-soft btn-xs"
                          onClick={() =>
                            setMediaPreview({
                              url: p.ktpUrl,
                              title: `KTP PIC / Owner - ${p.companyName}`,
                              subtitle: `NIK: ${p.picKtpNumber || '-'} · PIC: ${p.picName}`,
                            })
                          }
                        >
                          Lihat KTP
                        </button>
                      )}
                      {p.npwpUrl && (
                        <button
                          type="button"
                          className="btn r2r-btn-soft btn-xs"
                          onClick={() =>
                            setMediaPreview({
                              url: p.npwpUrl || '',
                              title: `Dokumen NPWP - ${p.companyName}`,
                              subtitle: `NPWP: ${p.npwpNumber || '-'}`,
                            })
                          }
                        >
                          NPWP
                        </button>
                      )}
                      {p.deedUrl && (
                        <button
                          type="button"
                          className="btn r2r-btn-soft btn-xs"
                          onClick={() =>
                            setMediaPreview({
                              url: p.deedUrl || '',
                              title: `Dokumen Pendirian CV/PT - ${p.companyName}`,
                              subtitle: `No. Akta / NIB: ${p.deedNumber || '-'}`,
                            })
                          }
                        >
                          Akta CV/PT
                        </button>
                      )}
                      {p.picPhone && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn r2r-btn-soft btn-xs"
                        >
                          <WhatsAppIcon size={14} />
                          <span>WA PIC</span>
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: R2R UNIT MONITORING */}
      {tab === 'unit' && (
        <section className="dash-card r2r-admin-card">
          <div className="r2r-panel-head">
            <div>
              <h3>Monitoring Pemakaian Unit oleh Mitra R2R</h3>
              <p className="muted" style={{ margin: 0 }}>
                Daftar seluruh unit armada HIFARA yang sedang dirental atau selesai dipakai oleh
                Mitra R2R.
              </p>
            </div>
          </div>

          {filteredBills.length === 0 ? (
            <div className="r2r-empty-box">
              <p>Belum ada transaksi pemakaian unit dari Mitra R2R.</p>
            </div>
          ) : (
            <div className="ops-table-scroll">
              <table className="ops-table">
                <thead>
                  <tr>
                    <th>Kode &amp; Mitra R2R</th>
                    <th>Unit Armada</th>
                    <th>Jadwal &amp; Durasi</th>
                    <th>Status Layanan</th>
                    <th>Status Tagihan</th>
                    <th>Total / Sisa</th>
                    <th className="sticky-action-col">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBills.map((b) => (
                    <tr key={b.bookingId || b.bookingCode}>
                      <td>
                        <strong>{b.bookingCode}</strong>
                        <div className="muted">{b.partnerCompany}</div>
                        <small className="muted">PIC: {b.partnerName}</small>
                      </td>
                      <td>
                        <strong>{b.fleetName}</strong>
                        <div className="muted">{b.packageName}</div>
                      </td>
                      <td>
                        <strong>
                          {fmtDateShort(b.startAt)} - {fmtDateShort(b.endAt)}
                        </strong>
                        <div className="muted">{b.days} Hari</div>
                      </td>
                      <td>
                        <span className={`pill ${b.bookingStatus}`}>
                          {b.bookingStatus.replaceAll('_', ' ')}
                        </span>
                      </td>
                      <td>
                        <span className={`r2r-bill-pill is-${b.billStatus}`}>
                          {r2rBillStatusLabel(b.billStatus)}
                        </span>
                        <div className="muted" style={{ fontSize: 11, marginTop: 2 }}>
                          JT: {fmtDateShort(b.dueDate)}
                        </div>
                      </td>
                      <td>
                        <strong>{fmtRp(b.totalDue)}</strong>
                        {b.remainingAmount > 0 && (
                          <div className="is-red-txt" style={{ fontSize: 11.5 }}>
                            Sisa: {fmtRp(b.remainingAmount)}
                          </div>
                        )}
                      </td>
                      <td className="sticky-action-col">
                        <div className="r2r-row-actions">
                          <Link
                            href={`/admin/reservasi/${b.bookingId}`}
                            className="btn light btn-xs"
                          >
                            Detail
                          </Link>
                          <Link
                            href={`/admin/invoice?kode=${encodeURIComponent(b.bookingCode)}`}
                            className="btn gold btn-xs"
                          >
                            Invoice
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: PAYMENT VALIDATION & DEBT MONITORING */}
      {tab === 'pembayaran' && (
        <div className="r2r-pay-admin-stack">
          {/* Pending Proof Verification Queue */}
          <section className="dash-card r2r-admin-card">
            <div className="r2r-panel-head">
              <div>
                <h3>Antrean Validasi Bukti Pembayaran Mitra ({pendingPayments.length})</h3>
                <p className="muted" style={{ margin: 0 }}>
                  Periksa bukti transfer dari mitra ke rekening PT HIFARA GROUP lalu validasi agar
                  status tagihan menjadi <strong>Paid</strong> dan masuk ke Laporan Keuangan.
                </p>
              </div>
            </div>

            {pendingPayments.length === 0 ? (
              <div className="r2r-empty-box">
                <p>Semua bukti pembayaran mitra sudah divalidasi.</p>
              </div>
            ) : (
              <div className="r2r-val-queue">
                {pendingPayments.map((py) => {
                  const pr = partnerMap.get(py.partnerId);
                  const stage = normalizeR2RPaymentStage(py.paymentType, py.note);
                  return (
                    <article key={py.id} className="r2r-val-card">
                      <button
                        type="button"
                        className="r2r-val-thumb r2r-val-thumb-btn"
                        onClick={() =>
                          setMediaPreview({
                            url: py.proofUrl,
                            title: `Bukti ${r2rPaymentStageLabel(stage)} - ${py.bookingCode}`,
                            subtitle: `${pr?.companyName || 'Mitra R2R'} · ${fmtRp(
                              py.amount
                            )} · ${fmtDateShort(py.paymentDate)}`,
                          })
                        }
                      >
                        {py.proofUrl.toLowerCase().endsWith('.pdf') ? (
                          <span className="r2r-pdf-chip">PDF</span>
                        ) : (
                          <img src={py.proofUrl} alt={`Bukti ${py.bookingCode}`} />
                        )}
                      </button>
                      <div className="r2r-val-body">
                        <div className="r2r-bill-title-row">
                          <span className="r2r-code-tag">{py.bookingCode}</span>
                          <span className={`r2r-stage-chip is-${stage}`}>
                            {r2rPaymentStageLabel(stage)}
                          </span>
                          <span className="r2r-bill-pill is-menunggu_validasi">
                            Menunggu Validasi
                          </span>
                        </div>
                        <h4>{pr?.companyName || 'Mitra R2R'}</h4>
                        <p style={{ margin: '2px 0 6px' }}>
                          Nominal: <strong>{fmtRp(py.amount)}</strong> · Tanggal Transfer:{' '}
                          {fmtDateShort(py.paymentDate)}
                        </p>
                        {py.note && <small className="muted">Catatan Mitra: {py.note}</small>}
                      </div>
                      <div className="r2r-val-actions">
                        <button
                          type="button"
                          className="btn gold btn-sm"
                          onClick={() => setValidatingPay(py)}
                        >
                          Validasi / Tolak
                        </button>
                        <button
                          type="button"
                          className="btn r2r-btn-soft btn-sm"
                          onClick={() =>
                            setMediaPreview({
                              url: py.proofUrl,
                              title: `Bukti ${r2rPaymentStageLabel(stage)} - ${py.bookingCode}`,
                              subtitle: `${pr?.companyName || 'Mitra R2R'} · ${fmtRp(py.amount)}`,
                            })
                          }
                        >
                          Lihat Bukti
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Full Receivables / Debt Tracker */}
          <section className="dash-card r2r-admin-card">
            <div className="r2r-panel-head">
              <div>
                <h3>Monitoring Tagihan &amp; Piutang Mitra R2R</h3>
              </div>
              <div className="r2r-filter-pills">
                {[
                  ['all', 'Semua'],
                  ['overdue', 'Overdue'],
                  ['pending', 'Pending'],
                  ['menunggu_validasi', 'Menunggu Validasi'],
                  ['paid', 'Paid'],
                ].map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    className={`r2r-filter-pill ${billFilter === k ? 'is-active' : ''}`}
                    onClick={() => setBillFilter(k as 'all' | R2RBillStatus)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {filteredBills.length === 0 ? (
              <div className="r2r-empty-box">
                <p>Tidak ada tagihan R2R pada filter ini.</p>
              </div>
            ) : (
              <div className="ops-table-scroll">
                <table className="ops-table">
                  <thead>
                    <tr>
                      <th>Kode &amp; Mitra</th>
                      <th>Unit</th>
                      <th>Jatuh Tempo</th>
                      <th>Total Tagihan</th>
                      <th>Terbayar (Paid)</th>
                      <th>Sisa Piutang</th>
                      <th>Status</th>
                      <th className="sticky-action-col">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBills.map((b) => {
                      const waRemindUrl = normalizeWaHref(
                        b.partnerPhone,
                        `Halo ${b.partnerName} (${b.partnerCompany}), pengingat tagihan Kemitraan R2R HIFARA kode *${b.bookingCode}* (${b.fleetName}) sebesar *${fmtRp(b.remainingAmount)}* dengan jatuh tempo ${fmtDateShort(b.dueDate)}. Mohon unggah bukti transfer ke rekening resmi PT HIFARA GROUP melalui Dashboard Mitra R2R. Terima kasih.`
                      );
                      return (
                        <tr key={b.bookingId || b.bookingCode}>
                          <td>
                            <strong>{b.bookingCode}</strong>
                            <div className="muted">{b.partnerCompany}</div>
                          </td>
                          <td>{b.fleetName}</td>
                          <td>
                            <strong>{fmtDateShort(b.dueDate)}</strong>
                          </td>
                          <td>{fmtRp(b.totalDue)}</td>
                          <td className="is-green-txt">{fmtRp(b.paidValidated)}</td>
                          <td className={b.remainingAmount > 0 ? 'is-red-txt' : 'is-muted-zero'}>
                            <strong>
                              {b.remainingAmount > 0 ? fmtRp(b.remainingAmount) : '-'}
                            </strong>
                          </td>
                          <td>
                            <span className={`r2r-bill-pill is-${b.billStatus}`}>
                              {r2rBillStatusLabel(b.billStatus)}
                            </span>
                          </td>
                          <td className="sticky-action-col">
                            <div className="r2r-row-actions">
                              {b.billStatus !== 'paid' && b.partnerPhone && (
                                <a
                                  href={waRemindUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="btn light btn-xs"
                                  title="Kirim Pengingat WA"
                                >
                                  <WhatsAppIcon size={13} />
                                  <span>Tagih WA</span>
                                </a>
                              )}
                              <Link
                                href={`/admin/invoice?kode=${encodeURIComponent(b.bookingCode)}`}
                                className="btn gold btn-xs"
                              >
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
            )}
          </section>
        </div>
      )}

      {/* MODAL: APPROVE / REJECT / SUSPEND PARTNER */}
      {selectedPartner && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Proses Approval Mitra R2R"
          onClick={() => setSelectedPartner(null)}
        >
          <div className="modal-box r2r-pay-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="eyebrow">Approval &amp; Pengaturan Mitra R2R</span>
                <h3>{selectedPartner.companyName}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Tutup"
                onClick={() => setSelectedPartner(null)}
              >
                ×
              </button>
            </div>

            <form action={action} className="r2r-pay-form">
              <input type="hidden" name="mode" value="r2r_update_partner" />
              <input type="hidden" name="partner_id" value={selectedPartner.id} />
              <input type="hidden" name="partner_user_id" value={selectedPartner.userId} />

              <div className="r2r-pay-summary-strip">
                <div>
                  <small>PIC</small>
                  <strong>{selectedPartner.picName}</strong>
                </div>
                <div>
                  <small>WhatsApp</small>
                  <strong>{selectedPartner.picPhone}</strong>
                </div>
                <div>
                  <small>Bentuk Usaha</small>
                  <strong>{selectedPartner.businessType}</strong>
                </div>
              </div>

              <div className="r2r-grid-2">
                <label className="r2r-field">
                  <span>Keputusan Status Kemitraan *</span>
                  <select name="next_status" defaultValue={selectedPartner.status === 'pending' ? 'approved' : selectedPartner.status}>
                    <option value="approved">Setujui / Aktifkan Mitra R2R</option>
                    <option value="pending">Menunggu Persetujuan</option>
                    <option value="rejected">Tolak Pengajuan</option>
                    <option value="suspended">Tangguhkan Sementara</option>
                  </select>
                </label>

                <label className="r2r-field">
                  <span>Termin Pembayaran / TOP (Hari) *</span>
                  <input
                    type="number"
                    name="payment_term_days"
                    min={0}
                    max={90}
                    defaultValue={selectedPartner.paymentTermDays}
                    required
                  />
                </label>
              </div>

              <label className="r2r-field">
                <span>Catatan Approval / Alasan (Tampil ke Mitra)</span>
                <textarea
                  name="approval_note"
                  rows={2}
                  defaultValue={selectedPartner.approvalNote}
                  placeholder="Contoh: Disetujui dengan termin H+7, pembayaran wajib ke rekening PT HIFARA GROUP."
                />
              </label>

              <div className="r2r-modal-actions">
                <button
                  type="button"
                  className="btn light"
                  onClick={() => setSelectedPartner(null)}
                >
                  Batal
                </button>
                <button type="submit" className="btn gold btn-shine">
                  Simpan Keputusan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: VALIDATE / REJECT PARTNER PAYMENT */}
      {validatingPay && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Validasi Pembayaran Mitra R2R"
          onClick={() => setValidatingPay(null)}
        >
          <div className="modal-box r2r-pay-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="eyebrow">Validasi Pembayaran R2R</span>
                <h3>
                  {validatingPay.bookingCode} · {fmtRp(validatingPay.amount)}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Tutup"
                onClick={() => setValidatingPay(null)}
              >
                ×
              </button>
            </div>

            <form action={action} className="r2r-pay-form">
              <input type="hidden" name="mode" value="r2r_validate_payment" />
              <input type="hidden" name="payment_id" value={validatingPay.id} />

              {validatingPay.proofUrl && (
                <div className="r2r-modal-proof-box">
                  {validatingPay.proofUrl.toLowerCase().endsWith('.pdf') ? (
                    <button
                      type="button"
                      className="btn r2r-btn-soft btn-sm"
                      onClick={() =>
                        setMediaPreview({
                          url: validatingPay.proofUrl,
                          title: `Bukti ${r2rPaymentStageLabel(
                            normalizeR2RPaymentStage(validatingPay.paymentType, validatingPay.note)
                          )} - ${validatingPay.bookingCode}`,
                          subtitle: fmtRp(validatingPay.amount),
                        })
                      }
                    >
                      Buka Pratinjau PDF (Popup)
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="r2r-preview-thumb-btn"
                      onClick={() =>
                        setMediaPreview({
                          url: validatingPay.proofUrl,
                          title: `Bukti ${r2rPaymentStageLabel(
                            normalizeR2RPaymentStage(validatingPay.paymentType, validatingPay.note)
                          )} - ${validatingPay.bookingCode}`,
                          subtitle: fmtRp(validatingPay.amount),
                        })
                      }
                    >
                      <img src={validatingPay.proofUrl} alt="Bukti transfer mitra" />
                    </button>
                  )}
                </div>
              )}

              <div className="r2r-bill-title-row">
                <span
                  className={`r2r-stage-chip is-${normalizeR2RPaymentStage(
                    validatingPay.paymentType,
                    validatingPay.note
                  )}`}
                >
                  Tahap:{' '}
                  {r2rPaymentStageLabel(
                    normalizeR2RPaymentStage(validatingPay.paymentType, validatingPay.note)
                  )}
                </span>
              </div>

              <label className="r2r-field">
                <span>Keputusan Validasi *</span>
                <select name="decision" defaultValue="paid">
                  <option value="paid">Validasi &amp; Terima (Ubah ke PAID / Lunas)</option>
                  <option value="ditolak">Tolak Bukti Pembayaran</option>
                </select>
              </label>

              <label className="r2r-field">
                <span>Catatan Validasi (Opsional / Alasan jika ditolak)</span>
                <textarea
                  name="validation_note"
                  rows={2}
                  placeholder="Contoh: Mutasi diterima di rekening PT HIFARA GROUP."
                />
              </label>

              <div className="r2r-modal-actions">
                <button
                  type="button"
                  className="btn light"
                  onClick={() => setValidatingPay(null)}
                >
                  Batal
                </button>
                <button type="submit" className="btn gold btn-shine">
                  Simpan Validasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* POPUP MEDIA VIEWER (NO NEW TAB) */}
      <MediaPreviewModal item={mediaPreview} onClose={() => setMediaPreview(null)} />
    </div>
  );
}
