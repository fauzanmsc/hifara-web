'use client';
import { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';
import type { PromoCampaign } from '../../lib/promos';
import { formatPromoValidDate } from '../../lib/promos';
import ModernDatePicker from './ModernDatePicker';
import ModernFileUploadField from './ModernFileUploadField';

const PRESET_BANNERS = [
  { label: 'VIP & Corporate', url: '/images/promo/promo-vip-campaign.jpg' },
  { label: 'Luxury Wedding', url: '/images/promo/promo-wedding-bundle.jpg' },
  { label: 'Wisata Hiace', url: '/images/promo/promo-group-tour.jpg' },
];

function SubmitBtn({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn gold btn-shine btn-sm" disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  );
}

export default function AdminPromoManager({
  items,
  action,
}: {
  items: PromoCampaign[];
  action: (fd: FormData) => void | Promise<void>;
}) {
  const [search, setSearch] = useState('');
  const [filterTab, setFilterTab] = useState<'all' | 'hero' | 'active' | 'draft'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PromoCampaign | null>(null);

  // Modal controlled states
  const [formTitle, setFormTitle] = useState('');
  const [formBadge, setFormBadge] = useState('PROMO TERSEDIA');
  const [formDiscount, setFormDiscount] = useState('');
  const [formCode, setFormCode] = useState('');
  const [formValidUntil, setFormValidUntil] = useState('');
  const [formImageUrl, setFormImageUrl] = useState('/images/promo/promo-vip-campaign.jpg');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formCtaLabel, setFormCtaLabel] = useState('Klaim Promo via WA');
  const [formWaMessage, setFormWaMessage] = useState('');
  const [formTerms, setFormTerms] = useState('');
  const [formActive, setFormActive] = useState(true);
  const [formShowInHero, setFormShowInHero] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setFormTitle('');
    setFormBadge('PROMO TERSEDIA');
    setFormDiscount('Hemat hingga 15%');
    setFormCode('');
    setFormValidUntil('2027-06-30');
    setFormImageUrl('/images/promo/promo-vip-campaign.jpg');
    setFormSubtitle('');
    setFormDescription('');
    setFormCtaLabel('Klaim Promo via WA');
    setFormWaMessage('Halo Admin HIFARA, saya ingin menanyakan detail promo spesial yang sedang berlangsung.');
    setFormTerms(
      'Berlaku untuk reservasi langsung melalui website atau WhatsApp resmi HIFARA.\nReservasi minimal H-3 sebelum tanggal pemakaian.'
    );
    setFormActive(true);
    setFormShowInHero(false);
    setModalOpen(true);
  };

  const openEdit = (p: PromoCampaign) => {
    setEditing(p);
    setFormTitle(p.title);
    setFormBadge(p.badge);
    setFormDiscount(p.discountLabel);
    setFormCode(p.promoCode);
    setFormValidUntil(p.validUntil);
    setFormImageUrl(p.imageUrl);
    setFormSubtitle(p.subtitle);
    setFormDescription(p.description);
    setFormCtaLabel(p.ctaLabel);
    setFormWaMessage(p.waMessage);
    setFormTerms(p.terms.join('\n'));
    setFormActive(p.active);
    setFormShowInHero(p.showInHero);
    setModalOpen(true);
  };

  const heroActiveCount = items.filter((p) => p.active && p.showInHero).length;
  const activeCount = items.filter((p) => p.active).length;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((p) => {
      if (filterTab === 'hero' && !(p.active && p.showInHero)) return false;
      if (filterTab === 'active' && !p.active) return false;
      if (filterTab === 'draft' && p.active) return false;
      if (!q) return true;
      return `${p.title} ${p.badge} ${p.discountLabel} ${p.promoCode} ${p.subtitle}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, search, filterTab]);

  return (
    <div className="ops-hub">
      {/* KPI CARDS */}
      <div className="inv-kpi-grid">
        <div className="inv-kpi-card is-total">
          <div className="inv-kpi-ico is-total" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" />
              <line x1="7" y1="7" x2="7.01" y2="7" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span>Total Campaign</span>
            <strong>{items.length}</strong>
            <small>Promo tersimpan</small>
          </div>
        </div>

        <div className="inv-kpi-card is-wallet">
          <div className="inv-kpi-ico is-wallet" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span>Terpasang di Hero</span>
            <strong>{heroActiveCount}</strong>
            <small>
              {heroActiveCount > 0 ? 'Banner promo aktif di Beranda' : 'Beranda tampilkan armada default'}
            </small>
          </div>
        </div>

        <div className="inv-kpi-card is-done">
          <div className="inv-kpi-ico is-done" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span>Promo Publik (/promo)</span>
            <strong>{activeCount}</strong>
            <small>Tampil di halaman Promo</small>
          </div>
        </div>

        <div className="inv-kpi-card is-pending">
          <div className="inv-kpi-ico is-pending" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span>Nonaktif / Draf</span>
            <strong>{items.length - activeCount}</strong>
            <small>Disembunyikan dari publik</small>
          </div>
        </div>
      </div>

      {/* HERO STATUS BANNER INFO */}
      <div className="card promo-hero-status-bar">
        <div className="promo-hero-status-copy">
          <span className="promo-hero-status-ico" aria-hidden="true">✦</span>
          <div>
            <strong>
              {heroActiveCount > 0
                ? `${heroActiveCount} Promo sedang dipasang sebagai Banner Utama Hero Beranda`
                : 'Mode Hero Beranda: Menampilkan Foto Armada Default'}
            </strong>
            <small>
              Aktifkan tombol &ldquo;Pasang di Hero Utama&rdquo; pada promo mana pun untuk mengganti spot gambar hero beranda dengan highlight banner promo.
            </small>
          </div>
        </div>
        <a href="/promo" target="_blank" rel="noopener noreferrer" className="btn light btn-sm">
          Lihat Halaman /promo ↗
        </a>
      </div>

      {/* MODERN UNIFIED TOOLBAR (MATCHING ADMIN CRUD / FAQ SYSTEM) */}
      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter status promo">
            {[
              { k: 'all', l: 'Semua', c: items.length },
              { k: 'hero', l: 'Di Hero Utama', c: heroActiveCount },
              { k: 'active', l: 'Publik', c: activeCount },
              { k: 'draft', l: 'Draf', c: items.length - activeCount },
            ].map((t) => (
              <button
                key={t.k}
                type="button"
                role="tab"
                aria-selected={filterTab === t.k}
                className={`crud-tab-btn ${filterTab === t.k ? 'active' : ''}`}
                onClick={() => setFilterTab(t.k as typeof filterTab)}
              >
                <span>{t.l}</span>
                <span className="inv-tab-count">{t.c}</span>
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
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari judul promo, kode..."
              />
            </div>
            <button type="button" className="btn gold btn-shine btn-sm" onClick={openCreate}>
              + Tambah Promo Baru
            </button>
          </div>
        </div>
      </div>

      {/* PROMO CARDS GRID */}
      {filtered.length > 0 ? (
        <div className="admin-promo-grid">
          {filtered.map((p) => (
            <article
              key={p.id}
              className={`admin-promo-card ${p.active && p.showInHero ? 'is-hero-featured' : ''} ${!p.active ? 'is-draft' : ''}`}
            >
              <div className="admin-promo-thumb">
                <img src={p.imageUrl} alt={p.title} />
                <div className="admin-promo-thumb-scrim" aria-hidden="true" />
                <div className="admin-promo-thumb-badges">
                  <span className="admin-promo-badge-chip">{p.badge}</span>
                  {p.active && p.showInHero && (
                    <span className="admin-promo-hero-pill">★ Hero Utama</span>
                  )}
                </div>
                {p.discountLabel && (
                  <span className="admin-promo-discount-tag">{p.discountLabel}</span>
                )}
              </div>

              <div className="admin-promo-body">
                <div className="admin-promo-meta">
                  {p.promoCode ? (
                    <span className="dt-mini-tag is-gold">Kode: {p.promoCode}</span>
                  ) : (
                    <span className="dt-mini-tag">Tanpa Kode</span>
                  )}
                  <small>s/d {formatPromoValidDate(p.validUntil)}</small>
                </div>
                <h3>{p.title}</h3>
                <p>{p.subtitle || p.description}</p>

                <div className="admin-promo-controls">
                  {/* Toggle Hero Banner Highlight */}
                  <form action={action}>
                    <input type="hidden" name="mode" value="toggle_promo_hero" />
                    <input type="hidden" name="promo_id" value={p.id} />
                    <input type="hidden" name="promo_slug" value={p.slug} />
                    <input type="hidden" name="next_hero" value={p.showInHero ? 'false' : 'true'} />
                    <input type="hidden" name="back" value="/admin/promo" />
                    <button
                      type="submit"
                      className={`promo-hero-toggle-btn ${p.showInHero ? 'is-on' : ''}`}
                      title={
                        p.showInHero
                          ? 'Klik untuk copot dari gambar Hero Utama'
                          : 'Klik untuk jadikan Banner Utama Hero Beranda'
                      }
                    >
                      <span className="promo-hero-toggle-dot" aria-hidden="true" />
                      <span>{p.showInHero ? 'Hero: Aktif' : 'Pasang di Hero'}</span>
                    </button>
                  </form>

                  <div className="admin-promo-right-actions">
                    {/* Toggle Active/Draft */}
                    <form action={action}>
                      <input type="hidden" name="mode" value="toggle_promo_active" />
                      <input type="hidden" name="promo_id" value={p.id} />
                      <input type="hidden" name="promo_slug" value={p.slug} />
                      <input type="hidden" name="next_active" value={p.active ? 'false' : 'true'} />
                      <input type="hidden" name="back" value="/admin/promo" />
                      <button
                        type="submit"
                        className={`inv-pay-pill ${p.active ? 'is-paid' : 'is-unpaid'}`}
                        style={{ cursor: 'pointer' }}
                        title="Klik untuk ubah status tampil"
                      >
                        <span className="inv-pay-dot" aria-hidden="true" />
                        {p.active ? 'Publik' : 'Draf'}
                      </button>
                    </form>

                    <button
                      type="button"
                      className="inv-ico-btn is-pay"
                      aria-label={`Edit ${p.title}`}
                      data-tip="Edit"
                      onClick={() => openEdit(p)}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                      </svg>
                    </button>

                    <form
                      action={action}
                      onSubmit={(e) => {
                        if (!window.confirm(`Hapus permanen promo "${p.title}"?`)) {
                          e.preventDefault();
                        }
                      }}
                    >
                      <input type="hidden" name="mode" value="delete_promo" />
                      <input type="hidden" name="promo_id" value={p.id} />
                      <input type="hidden" name="promo_slug" value={p.slug} />
                      <input type="hidden" name="back" value="/admin/promo" />
                      <button
                        type="submit"
                        className="inv-ico-btn is-del"
                        aria-label={`Hapus ${p.title}`}
                        data-tip="Hapus"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="blank inv-empty-state">
          <span>
            Belum ada promo pada filter ini. Klik <strong>+ Tambah Promo Baru</strong> untuk membuat campaign.
          </span>
        </div>
      )}

      {/* MODERN LUXURY HIFARA MODAL TAMBAH / EDIT PROMO */}
      {modalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="modal-card modal-crud-dark pay-manage-modal hfr-modal" style={{ maxWidth: 740 }}>
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup modal promo"
              onClick={() => setModalOpen(false)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="hfr-modal-head">
              <div className="hfr-modal-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
                </svg>
              </div>
              <div>
                <span className="eyebrow">Konten &amp; CMS · Campaign Promo</span>
                <h3>{editing ? 'Edit Campaign Promo' : 'Tambah Campaign Promo Baru'}</h3>
                <p className="crud-modal-sub" style={{ marginBottom: 0 }}>
                  Kelola konten promo untuk halaman /promo dan atur apakah ingin dipasang sebagai highlight Hero Beranda.
                </p>
              </div>
            </div>

            <form
              action={action}
              className="form pay-modal-form hfr-modern-form"
              onSubmit={() => setModalOpen(false)}
            >
              <input type="hidden" name="mode" value="save_promo" />
              <input type="hidden" name="promo_id" value={editing?.id || ''} />
              <input type="hidden" name="promo_slug" value={editing?.slug || ''} />
              <input type="hidden" name="existing_image_url" value={formImageUrl} />
              <input type="hidden" name="active" value={formActive ? 'true' : 'false'} />
              <input type="hidden" name="show_in_hero" value={formShowInHero ? 'true' : 'false'} />
              <input type="hidden" name="back" value="/admin/promo" />

              {/* SECTION 01 */}
              <div className="hfr-form-section">
                <div className="hfr-form-section-title">01 · Informasi Campaign</div>
                <div className="admin-form-grid">
                  <label className="inv-field field-span-2">
                    <span>Judul Promo *</span>
                    <input
                      type="text"
                      name="title"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      placeholder="Contoh: Promo Spesial Perjalanan VIP & Corporate"
                      required
                    />
                  </label>

                  <label className="inv-field">
                    <span>Badge Promo</span>
                    <input
                      type="text"
                      name="badge"
                      value={formBadge}
                      onChange={(e) => setFormBadge(e.target.value)}
                      placeholder="PROMO TERSEDIA / EDISI WEDDING"
                    />
                  </label>

                  <label className="inv-field">
                    <span>Highlight Diskon / Benefit</span>
                    <input
                      type="text"
                      name="discount_label"
                      value={formDiscount}
                      onChange={(e) => setFormDiscount(e.target.value)}
                      placeholder="Contoh: Hemat hingga 15%"
                    />
                  </label>

                  <label className="inv-field">
                    <span>Kode Promo</span>
                    <input
                      type="text"
                      name="promo_code"
                      value={formCode}
                      onChange={(e) => setFormCode(e.target.value.toUpperCase())}
                      placeholder="Contoh: HIFARAVIP15"
                    />
                  </label>

                  <div className="inv-field">
                    <span>Berlaku Hingga</span>
                    <ModernDatePicker
                      name="valid_until"
                      value={formValidUntil}
                      onChange={setFormValidUntil}
                      placeholder="Pilih tanggal akhir promo"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 02 */}
              <div className="hfr-form-section">
                <div className="hfr-form-section-title">02 · Visual Banner Promo</div>
                <ModernFileUploadField
                  name="banner_file"
                  label="Unggah Gambar Banner Promo (Opsional jika pakai preset)"
                  accept="image/*"
                  existingUrl={formImageUrl}
                  hint="Disarankan rasio landscape 16:9 agar tampil tajam di Hero & halaman /promo"
                />
                <div className="promo-preset-row">
                  <small>Atau pilih visual campaign bawaan HIFARA:</small>
                  <div className="promo-preset-chips">
                    {PRESET_BANNERS.map((b) => (
                      <button
                        key={b.url}
                        type="button"
                        className={`promo-preset-chip ${formImageUrl === b.url ? 'active' : ''}`}
                        onClick={() => setFormImageUrl(b.url)}
                      >
                        <img src={b.url} alt={b.label} />
                        <span>{b.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* SECTION 03 */}
              <div className="hfr-form-section">
                <div className="hfr-form-section-title">03 · Narasi &amp; WhatsApp CTA</div>
                <div className="admin-form-grid">
                  <label className="inv-field field-span-2">
                    <span>Ringkasan Singkat (Tampil di Banner Hero &amp; Kartu)</span>
                    <textarea
                      name="subtitle"
                      rows={2}
                      value={formSubtitle}
                      onChange={(e) => setFormSubtitle(e.target.value)}
                      placeholder="Penjelasan singkat promo maksimal 2 kalimat..."
                    />
                  </label>

                  <label className="inv-field field-span-2">
                    <span>Deskripsi Lengkap (Tampil di Halaman /promo)</span>
                    <textarea
                      name="description"
                      rows={3}
                      value={formDescription}
                      onChange={(e) => setFormDescription(e.target.value)}
                      placeholder="Detail penawaran lengkap untuk halaman promo..."
                    />
                  </label>

                  <label className="inv-field">
                    <span>Teks Tombol CTA</span>
                    <input
                      type="text"
                      name="cta_label"
                      value={formCtaLabel}
                      onChange={(e) => setFormCtaLabel(e.target.value)}
                      placeholder="Klaim Promo via WA"
                    />
                  </label>

                  <label className="inv-field">
                    <span>Pesan Otomatis WhatsApp</span>
                    <input
                      type="text"
                      name="wa_message"
                      value={formWaMessage}
                      onChange={(e) => setFormWaMessage(e.target.value)}
                      placeholder="Halo Admin HIFARA, saya ingin klaim promo..."
                    />
                  </label>

                  <label className="inv-field field-span-2">
                    <span>Syarat &amp; Ketentuan (1 poin per baris)</span>
                    <textarea
                      name="terms"
                      rows={3}
                      value={formTerms}
                      onChange={(e) => setFormTerms(e.target.value)}
                      placeholder="Tulis satu poin syarat & ketentuan per baris..."
                    />
                  </label>
                </div>
              </div>

              {/* SECTION 04 */}
              <div className="hfr-form-section">
                <div className="hfr-form-section-title">04 · Penayangan Website</div>
                <div className="admin-form-grid">
                  <div className="inv-field">
                    <span>Tampilkan di Hero Utama Beranda</span>
                    <div className="faq-seg-switch" role="radiogroup" aria-label="Tampil di Hero Utama">
                      <button
                        type="button"
                        role="radio"
                        aria-checked={formShowInHero}
                        className={`faq-seg-opt is-pub ${formShowInHero ? 'is-active' : ''}`}
                        onClick={() => setFormShowInHero(true)}
                      >
                        <span className="faq-seg-dot" aria-hidden="true" />
                        <span>Pasang di Hero</span>
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={!formShowInHero}
                        className={`faq-seg-opt is-draft ${!formShowInHero ? 'is-active' : ''}`}
                        onClick={() => setFormShowInHero(false)}
                      >
                        <span className="faq-seg-dot" aria-hidden="true" />
                        <span>Hanya /promo</span>
                      </button>
                    </div>
                  </div>

                  <div className="inv-field">
                    <span>Status Publikasi Promo</span>
                    <div className="faq-seg-switch" role="radiogroup" aria-label="Status publikasi promo">
                      <button
                        type="button"
                        role="radio"
                        aria-checked={formActive}
                        className={`faq-seg-opt is-pub ${formActive ? 'is-active' : ''}`}
                        onClick={() => setFormActive(true)}
                      >
                        <span className="faq-seg-dot" aria-hidden="true" />
                        <span>Publik (Aktif)</span>
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={!formActive}
                        className={`faq-seg-opt is-draft ${!formActive ? 'is-active' : ''}`}
                        onClick={() => setFormActive(false)}
                      >
                        <span className="faq-seg-dot" aria-hidden="true" />
                        <span>Draf (Sembunyi)</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="admin-form-actions">
                <button type="button" className="btn light btn-sm" onClick={() => setModalOpen(false)}>
                  Batal
                </button>
                <SubmitBtn
                  label={editing ? 'Simpan Perubahan Promo' : 'Publikasikan Promo'}
                  pendingLabel="Menyimpan…"
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
