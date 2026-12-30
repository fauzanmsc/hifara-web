'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useFormStatus } from 'react-dom';
import { MediaPreviewModal, type MediaPreviewItem } from './MediaPreviewModal';
import FileDropPreviewField from './FileDropPreviewField';
import WhatsAppIcon from './WhatsAppIcon';
import {
  ticketStatusLabel,
  type SupportTicketRecord,
  type SupportTicketStatus,
} from '../../lib/support-tickets';

function fmtTimeId(iso?: string) {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 16);
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Jakarta',
  });
}

function waHref(phone: string, text: string) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '#';
  const wa = digits.startsWith('0')
    ? `62${digits.slice(1)}`
    : digits.startsWith('8')
    ? `62${digits}`
    : digits;
  return `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
}

function SubmitBtn({ label, busy }: { label: string; busy: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn gold btn-shine btn-sm" disabled={pending}>
      {pending ? busy : label}
    </button>
  );
}

export default function SupportTicketCenter({
  mode,
  tickets,
  initialTicketId = '',
  bookingCodes = [],
  isPartner = false,
  backPath,
  action,
}: {
  mode: 'admin' | 'user';
  tickets: SupportTicketRecord[];
  initialTicketId?: string;
  bookingCodes?: string[];
  isPartner?: boolean;
  backPath: string;
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [statusFilter, setStatusFilter] = useState<'all' | SupportTicketStatus>('all');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    initialTicketId || tickets[0]?.id || ''
  );
  const [createOpen, setCreateOpen] = useState(false);
  const [replyFileName, setReplyFileName] = useState('');
  const [mediaPreview, setMediaPreview] = useState<MediaPreviewItem | null>(null);

  const counts = useMemo(() => {
    let open = 0;
    let inProgress = 0;
    let resolved = 0;
    for (const t of tickets) {
      if (t.status === 'open') open += 1;
      else if (t.status === 'in_progress') inProgress += 1;
      else resolved += 1;
    }
    return { open, inProgress, resolved, total: tickets.length };
  }, [tickets]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets.filter((t) => {
      if (statusFilter !== 'all' && t.status !== statusFilter) return false;
      if (!q) return true;
      return `${t.code} ${t.subject} ${t.senderName} ${t.senderCompany} ${t.bookingCode} ${t.category}`
        .toLowerCase()
        .includes(q);
    });
  }, [tickets, statusFilter, search]);

  const activeTicket = useMemo(() => {
    const found = tickets.find((t) => t.id === selectedId);
    return found || filtered[0] || null;
  }, [tickets, filtered, selectedId]);

  return (
    <div className="r2r-dash tkt-hub">
      {/* Executive Header */}
      <div className="r2r-hero-banner">
        <div className="r2r-hero-copy">
          <div className="r2r-hero-badges">
            <span className="r2r-live-badge">
              <span className="r2r-live-dot" aria-hidden="true" />
              {mode === 'admin'
                ? 'Pusat Ticket & Chat Admin HIFARA'
                : isPartner
                ? 'Chat & Ticket Support Mitra Rental (R2R)'
                : 'Pusat Bantuan & Ticket HIFARA'}
            </span>
            <span className="r2r-term-badge">{counts.open + counts.inProgress} Ticket Aktif</span>
          </div>
          <h1>
            {mode === 'admin'
              ? 'Ticket Laporan & Chat Mitra / Pelanggan'
              : 'Chat Admin & Ticket Report'}
          </h1>
          <p>
            {mode === 'admin'
              ? 'Jawab pertanyaan Mitra R2R dan pelanggan secara langsung, tinjau lampiran via popup, dan selesaikan status ticket terpusat.'
              : 'Kirim pertanyaan, laporan operasional, atau konfirmasi tagihan langsung ke Admin HIFARA dalam thread ticket terpantau.'}
          </p>
        </div>

        <div className="r2r-hero-actions">
          {mode === 'user' && (
            <button
              type="button"
              className="btn gold btn-shine btn-sm"
              onClick={() => setCreateOpen(true)}
            >
              + Buat Ticket / Chat Baru
            </button>
          )}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="r2r-kpi-grid is-3-col">
        <div className={`r2r-kpi-card ${counts.open > 0 ? 'is-gold-ring' : ''}`}>
          <span className="r2r-kpi-ico is-amber" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </span>
          <div>
            <small>Ticket Terbuka (Open)</small>
            <strong>{counts.open} Ticket</strong>
          </div>
        </div>

        <div className="r2r-kpi-card">
          <span className="r2r-kpi-ico is-blue" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15 14" />
            </svg>
          </span>
          <div>
            <small>Sedang Diproses Admin</small>
            <strong>{counts.inProgress} Ticket</strong>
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
            <small>Ticket Selesai (Resolved)</small>
            <strong>{counts.resolved} Ticket</strong>
          </div>
        </div>
      </div>

      {/* 2-Column Ticket Workspace */}
      <div className="tkt-split">
        {/* Left: Ticket Inbox List */}
        <aside className="dash-card tkt-list-pane">
          <div className="tkt-list-head">
            <input
              type="search"
              className="r2r-search-input tkt-search"
              placeholder="Cari kode ticket, subjek, nama..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="r2r-filter-pills">
              {[
                ['all', `Semua (${counts.total})`],
                ['open', `Terbuka (${counts.open})`],
                ['in_progress', `Diproses (${counts.inProgress})`],
                ['resolved', `Selesai (${counts.resolved})`],
              ].map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  className={`r2r-filter-pill ${statusFilter === k ? 'is-active' : ''}`}
                  onClick={() => setStatusFilter(k as 'all' | SupportTicketStatus)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="tkt-list-scroll">
            {filtered.length === 0 ? (
              <div className="r2r-empty-box">
                <p style={{ marginBottom: 10 }}>
                  {mode === 'user'
                    ? 'Belum ada ticket bantuan. Klik tombol di atas untuk mulai chat dengan Admin HIFARA.'
                    : 'Belum ada ticket pada filter ini.'}
                </p>
                {mode === 'user' && (
                  <button
                    type="button"
                    className="btn gold btn-sm"
                    onClick={() => setCreateOpen(true)}
                  >
                    + Buat Ticket Baru
                  </button>
                )}
              </div>
            ) : (
              filtered.map((t) => {
                const lastMsg = t.messages[t.messages.length - 1];
                const isSel = activeTicket?.id === t.id;
                const needsReply =
                  mode === 'admin'
                    ? t.status !== 'resolved' && t.lastSenderRole !== 'admin'
                    : t.status !== 'resolved' && t.lastSenderRole === 'admin';
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`tkt-list-item ${isSel ? 'is-active' : ''} ${
                      needsReply ? 'is-unread' : ''
                    }`}
                    onClick={() => setSelectedId(t.id)}
                  >
                    <div className="tkt-item-top">
                      <span className="r2r-code-tag">{t.code}</span>
                      <div className="tkt-item-badges">
                        {t.priority === 'high' && (
                          <span className="tkt-prio-pill">Mendesak</span>
                        )}
                        <span
                          className={`r2r-bill-pill is-${
                            t.status === 'resolved'
                              ? 'paid'
                              : t.status === 'in_progress'
                              ? 'pending'
                              : 'menunggu_validasi'
                          }`}
                        >
                          {ticketStatusLabel(t.status)}
                        </span>
                      </div>
                    </div>
                    <strong className="tkt-item-subject">{t.subject}</strong>
                    <div className="tkt-item-sender">
                      {t.senderRole === 'partner' ? (
                        <span className="tkt-role-chip is-r2r">Mitra R2R</span>
                      ) : (
                        <span className="tkt-role-chip">Pelanggan</span>
                      )}
                      <span>
                        {t.senderCompany ? `${t.senderCompany} · ${t.senderName}` : t.senderName}
                      </span>
                    </div>
                    {lastMsg && <p className="tkt-item-preview">{lastMsg.body}</p>}
                    <div className="tkt-item-foot">
                      <small>{t.category}</small>
                      <small>{fmtTimeId(t.lastMessageAt)}</small>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Right: Active Chat Conversation */}
        <section className="dash-card tkt-chat-pane">
          {!activeTicket ? (
            <div className="r2r-empty-box tkt-empty-chat">
              <h3>Pilih Ticket untuk Membuka Percakapan</h3>
              <p>
                {mode === 'user'
                  ? 'Atau buat ticket baru untuk menghubungi Admin HIFARA terkait booking, pembayaran, atau operasional.'
                  : 'Pilih salah satu ticket di sebelah kiri untuk membalas pertanyaan mitra/pelanggan.'}
              </p>
              {mode === 'user' && (
                <button
                  type="button"
                  className="btn gold btn-shine btn-sm"
                  onClick={() => setCreateOpen(true)}
                >
                  + Mulai Chat / Buat Ticket
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Thread Header */}
              <div className="tkt-chat-head">
                <div className="tkt-chat-head-copy">
                  <div className="r2r-bill-title-row">
                    <span className="r2r-code-tag">{activeTicket.code}</span>
                    <span className="tkt-cat-pill">{activeTicket.category}</span>
                    {activeTicket.priority === 'high' && (
                      <span className="tkt-prio-pill">Prioritas Mendesak</span>
                    )}
                    <span
                      className={`r2r-bill-pill is-${
                        activeTicket.status === 'resolved'
                          ? 'paid'
                          : activeTicket.status === 'in_progress'
                          ? 'pending'
                          : 'menunggu_validasi'
                      }`}
                    >
                      {ticketStatusLabel(activeTicket.status)}
                    </span>
                  </div>
                  <h2>{activeTicket.subject}</h2>
                  <small className="muted">
                    {activeTicket.senderCompany
                      ? `${activeTicket.senderCompany} (PIC: ${activeTicket.senderName})`
                      : activeTicket.senderName}
                    {activeTicket.bookingCode && (
                      <>
                        {' · '}Booking:{' '}
                        <Link
                          href={
                            mode === 'admin'
                              ? `/admin/invoice?kode=${encodeURIComponent(activeTicket.bookingCode)}`
                              : `/akun/invoice/${encodeURIComponent(activeTicket.bookingCode)}`
                          }
                          className="tkt-booking-link"
                        >
                          {activeTicket.bookingCode}
                        </Link>
                      </>
                    )}
                  </small>
                </div>

                {/* Status Actions */}
                <div className="tkt-status-actions">
                  {mode === 'admin' && activeTicket.senderPhone && (
                    <a
                      href={waHref(
                        activeTicket.senderPhone,
                        `Halo ${activeTicket.senderName}, menindaklanjuti Ticket ${activeTicket.code} (${activeTicket.subject}) di HIFARA...`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="btn r2r-btn-soft btn-xs"
                    >
                      <WhatsAppIcon size={13} />
                      <span>WA</span>
                    </a>
                  )}

                  {mode === 'admin' && activeTicket.status === 'open' && (
                    <form action={action}>
                      <input type="hidden" name="mode" value="ticket_status" />
                      <input type="hidden" name="back" value={backPath} />
                      <input type="hidden" name="ticket_id" value={activeTicket.id} />
                      <input type="hidden" name="status" value="in_progress" />
                      <button type="submit" className="btn r2r-btn-soft btn-xs">
                        Tandai Diproses
                      </button>
                    </form>
                  )}

                  {activeTicket.status !== 'resolved' ? (
                    <form action={action}>
                      <input type="hidden" name="mode" value="ticket_status" />
                      <input type="hidden" name="back" value={backPath} />
                      <input type="hidden" name="ticket_id" value={activeTicket.id} />
                      <input type="hidden" name="status" value="resolved" />
                      <button type="submit" className="btn btn-csv-green btn-xs">
                        ✓ Selesaikan Ticket
                      </button>
                    </form>
                  ) : (
                    <form action={action}>
                      <input type="hidden" name="mode" value="ticket_status" />
                      <input type="hidden" name="back" value={backPath} />
                      <input type="hidden" name="ticket_id" value={activeTicket.id} />
                      <input type="hidden" name="status" value="open" />
                      <button type="submit" className="btn r2r-btn-soft btn-xs">
                        Buka Kembali
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Chat Bubbles */}
              <div className="tkt-messages">
                {activeTicket.messages.map((m) => {
                  const isMine =
                    mode === 'admin' ? m.senderRole === 'admin' : m.senderRole !== 'admin';
                  return (
                    <div
                      key={m.id}
                      className={`tkt-bubble-row ${isMine ? 'is-mine' : 'is-theirs'}`}
                    >
                      <div className={`tkt-bubble ${isMine ? 'is-mine' : 'is-theirs'}`}>
                        <div className="tkt-bubble-meta">
                          <strong>{m.senderName}</strong>
                          <span className="tkt-bubble-role">
                            {m.senderRole === 'admin'
                              ? 'Admin HIFARA'
                              : m.senderRole === 'partner'
                              ? 'Mitra R2R'
                              : 'Pelanggan'}
                          </span>
                          <small>{fmtTimeId(m.createdAt)}</small>
                        </div>
                        <p className="tkt-bubble-body">{m.body}</p>
                        {m.attachmentUrl && (
                          <div className="tkt-bubble-attach">
                            <button
                              type="button"
                              className="btn r2r-btn-soft btn-xs"
                              onClick={() =>
                                setMediaPreview({
                                  url: m.attachmentUrl || '',
                                  title: m.attachmentName || `Lampiran ${activeTicket.code}`,
                                  subtitle: `Dikirim oleh ${m.senderName} · ${fmtTimeId(
                                    m.createdAt
                                  )}`,
                                })
                              }
                            >
                              📎 Lihat Lampiran{m.attachmentName ? `: ${m.attachmentName}` : ''}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Reply Composer */}
              <form action={action} className="tkt-composer">
                <input type="hidden" name="mode" value="ticket_reply" />
                <input type="hidden" name="back" value={backPath} />
                <input type="hidden" name="ticket_id" value={activeTicket.id} />

                <textarea
                  name="message"
                  rows={2}
                  required
                  placeholder={
                    activeTicket.status === 'resolved'
                      ? 'Ticket ini sudah selesai. Tulis balasan jika ingin membuka kembali percakapan...'
                      : mode === 'admin'
                      ? 'Tulis balasan untuk Mitra / Pelanggan...'
                      : 'Tulis balasan ke Admin HIFARA...'
                  }
                />

                <div className="tkt-composer-bar">
                  <label className="r2r-file-trigger tkt-attach-btn">
                    <span>
                      {replyFileName ? `📎 ${replyFileName}` : '📎 Lampirkan Gambar / PDF'}
                    </span>
                    <input
                      type="file"
                      name="attachment_file"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      onChange={(e) => setReplyFileName(e.target.files?.[0]?.name || '')}
                    />
                  </label>
                  <SubmitBtn label="Kirim Balasan →" busy="Mengirim..." />
                </div>
              </form>
            </>
          )}
        </section>
      </div>

      {/* CREATE NEW TICKET MODAL */}
      {createOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Buat Ticket Bantuan Baru"
          onClick={() => setCreateOpen(false)}
        >
          <div className="modal-box r2r-pay-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className="eyebrow">Ticket Report &amp; Chat Admin</span>
                <h3>Buat Ticket Baru ke Admin HIFARA</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Tutup modal"
                onClick={() => setCreateOpen(false)}
              >
                ×
              </button>
            </div>

            <form action={action} className="r2r-pay-form">
              <input type="hidden" name="mode" value="ticket_create" />
              <input type="hidden" name="back" value={backPath} />

              <label className="r2r-field">
                <span>Subjek / Judul Kendala *</span>
                <input
                  type="text"
                  name="subject"
                  required
                  minLength={3}
                  placeholder="Contoh: Konfirmasi perubahan jam jemput unit Alphard / Validasi DP..."
                />
              </label>

              <div className="r2r-grid-2">
                <label className="r2r-field">
                  <span>Kategori Ticket *</span>
                  <select name="category" defaultValue={isPartner ? 'Kemitraan R2R' : 'Booking & Unit'}>
                    <option value="Booking & Unit">Booking &amp; Unit</option>
                    <option value="Pembayaran & Tagihan">Pembayaran &amp; Tagihan</option>
                    <option value="Kendala Operasional">Kendala Operasional</option>
                    <option value="Kemitraan R2R">Kemitraan R2R</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </label>

                <label className="r2r-field">
                  <span>Prioritas</span>
                  <select name="priority" defaultValue="normal">
                    <option value="normal">Normal</option>
                    <option value="high">Mendesak (Urgent)</option>
                  </select>
                </label>
              </div>

              <label className="r2r-field">
                <span>Kode Booking Terkait (Opsional)</span>
                <input
                  type="text"
                  name="booking_code"
                  list="tkt-booking-codes"
                  placeholder="Contoh: HFR-XXXXXX (kosongkan jika pertanyaan umum)"
                />
                {bookingCodes.length > 0 && (
                  <datalist id="tkt-booking-codes">
                    {bookingCodes.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                )}
              </label>

              <label className="r2r-field">
                <span>Detail Pertanyaan / Laporan *</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  minLength={3}
                  placeholder="Jelaskan pertanyaan atau kendala Anda secara singkat dan jelas..."
                />
              </label>

              <FileDropPreviewField
                name="attachment_file"
                label="Lampiran Gambar / Dokumen (Opsional)"
                hint="Seret atau klik untuk melampirkan gambar / PDF (maks. 4 MB)"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                previewTitle="Lampiran Ticket"
              />

              <div className="r2r-modal-actions">
                <button
                  type="button"
                  className="btn r2r-btn-soft"
                  onClick={() => setCreateOpen(false)}
                >
                  Batal
                </button>
                <SubmitBtn label="Kirim Ticket ke Admin" busy="Mengirim..." />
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
