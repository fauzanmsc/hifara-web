'use client';
import { useMemo, useState } from 'react';
import { useFormStatus } from 'react-dom';

export type AdminFaqRow = {
  id: string;
  slug: string;
  category: string;
  question: string;
  answer: string;
  published: boolean;
};

const FAQ_CATEGORIES = [
  'Reservasi',
  'Pembayaran',
  'Armada & Driver',
  'Bandara & Rute',
  'Korporat & Event',
  'Dokumentasi',
  'Umum',
];

function SubmitBtn({ label, pendingLabel = 'Menyimpan…' }: { label: string; pendingLabel?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn gold btn-shine btn-sm" disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  );
}

export default function AdminFaqManager({
  items,
  action,
}: {
  items: AdminFaqRow[];
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [statusTab, setStatusTab] = useState<'all' | 'published' | 'draft'>('all');
  const [catFilter, setCatFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [modalItem, setModalItem] = useState<AdminFaqRow | 'new' | null>(null);
  const [draftCategory, setDraftCategory] = useState('Reservasi');
  const [draftPublished, setDraftPublished] = useState(true);

  const stats = useMemo(() => {
    const pub = items.filter((x) => x.published).length;
    const draft = items.length - pub;
    const cats = new Set(items.map((x) => x.category || 'Umum'));
    return { total: items.length, pub, draft, catCount: cats.size, categories: Array.from(cats) };
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (statusTab === 'published' && !item.published) return false;
      if (statusTab === 'draft' && item.published) return false;
      if (catFilter !== 'all' && item.category !== catFilter) return false;
      if (!q) return true;
      return `${item.category} ${item.question} ${item.answer}`.toLowerCase().includes(q);
    });
  }, [items, statusTab, catFilter, query]);

  function openNew() {
    setDraftCategory('Reservasi');
    setDraftPublished(true);
    setModalItem('new');
  }

  function openEdit(item: AdminFaqRow) {
    setDraftCategory(item.category || 'Umum');
    setDraftPublished(item.published);
    setModalItem(item);
  }

  return (
    <div className="crud-manager inv-board-root">
      {/* 4 HERO KPI CARDS */}
      <div className="inv-kpi-grid">
        <div className="inv-kpi-card is-gold">
          <div className="inv-kpi-ico is-gold" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Total FAQ</span>
            <strong className="inv-kpi-val is-gold">{stats.total}</strong>
            <span className="inv-kpi-sub">Pertanyaan terdaftar</span>
          </div>
        </div>

        <div className="inv-kpi-card is-emerald">
          <div className="inv-kpi-ico is-emerald" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Dipublikasikan</span>
            <strong className="inv-kpi-val is-emerald">{stats.pub}</strong>
            <span className="inv-kpi-sub">Tampil live di /faq &amp; Beranda</span>
          </div>
        </div>

        <div className="inv-kpi-card is-sky">
          <div className="inv-kpi-ico is-sky" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
              <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
              <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Disembunyikan (Draf)</span>
            <strong className="inv-kpi-val is-sky">{stats.draft}</strong>
            <span className="inv-kpi-sub">Tidak tampil di publik</span>
          </div>
        </div>

        <div className="inv-kpi-card is-wallet">
          <div className="inv-kpi-ico is-wallet" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h16M4 12h16M4 18h10" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Kategori Aktif</span>
            <strong className="inv-kpi-val is-emerald">{stats.catCount}</strong>
            <span className="inv-kpi-sub">Topik bantuan pelanggan</span>
          </div>
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter status FAQ">
            {[
              { key: 'all', label: 'Semua FAQ', count: stats.total },
              { key: 'published', label: 'Publik', count: stats.pub },
              { key: 'draft', label: 'Draf', count: stats.draft },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={statusTab === t.key}
                className={`crud-tab-btn ${statusTab === t.key ? 'active' : ''}`}
                onClick={() => setStatusTab(t.key as typeof statusTab)}
              >
                <span>{t.label}</span>
                <span className="inv-tab-count">{t.count}</span>
              </button>
            ))}
          </div>

          <div className="crud-toolbar-right">
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="ops-filter-select"
              aria-label="Filter kategori FAQ"
            >
              <option value="all">Semua Kategori</option>
              {stats.categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <div className="crud-search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari pertanyaan atau jawaban..."
              />
            </div>

            <button type="button" className="btn gold btn-sm" onClick={openNew}>
              + Tambah FAQ
            </button>
          </div>
        </div>
      </div>

      {/* FAQ CARDS LIST */}
      {filtered.length > 0 ? (
        <div className="faq-admin-list">
          {filtered.map((item, idx) => (
            <article key={item.id} className={`faq-admin-card ${item.published ? '' : 'is-draft'}`}>
              <div className="faq-admin-head">
                <div className="faq-admin-badges">
                  <span className="inv-term-num" style={{ marginTop: 0 }}>
                    {idx + 1}
                  </span>
                  <span className="dt-mini-tag is-gold">{item.category}</span>
                  <span className={`inv-pay-pill ${item.published ? 'is-paid' : 'is-unpaid'}`}>
                    <span className="inv-pay-dot" aria-hidden="true" />
                    {item.published ? 'Publik' : 'Draf'}
                  </span>
                </div>

                <div className="dt-cta-group">
                  <form action={action} style={{ display: 'inline' }}>
                    <input type="hidden" name="mode" value="toggle_faq_publish" />
                    <input type="hidden" name="faq_id" value={item.id} />
                    <input type="hidden" name="next_published" value={item.published ? 'false' : 'true'} />
                    <input type="hidden" name="back" value="/admin/faq" />
                    <button
                      type="submit"
                      className="btn light btn-xs"
                      title={item.published ? 'Sembunyikan dari website' : 'Tampilkan di website'}
                    >
                      {item.published ? 'Jadikan Draf' : 'Publikasikan'}
                    </button>
                  </form>

                  <button
                    type="button"
                    className="inv-ico-btn is-pay"
                    aria-label={`Edit FAQ ${item.question}`}
                    data-tip="Edit"
                    onClick={() => openEdit(item)}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
                    </svg>
                  </button>

                  <form action={action} style={{ display: 'inline' }}>
                    <input type="hidden" name="mode" value="delete_faq" />
                    <input type="hidden" name="faq_id" value={item.id} />
                    <input type="hidden" name="back" value="/admin/faq" />
                    <button
                      type="submit"
                      className="inv-ico-btn is-del"
                      aria-label={`Hapus FAQ ${item.question}`}
                      data-tip="Hapus"
                      onClick={(e) => {
                        if (!window.confirm(`Hapus FAQ "${item.question}" secara permanen?`)) {
                          e.preventDefault();
                        }
                      }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </form>
                </div>
              </div>

              <h3 className="faq-admin-q">{item.question}</h3>
              <p className="faq-admin-a">{item.answer}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="blank inv-empty-state">
          <span>
            Belum ada data FAQ sesuai filter. Klik <strong>+ Tambah FAQ</strong> untuk menambahkan pertanyaan dan jawaban baru ke halaman <code>/faq</code>.
          </span>
        </div>
      )}

      {/* MODAL TAMBAH / EDIT FAQ */}
      {modalItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalItem(null);
          }}
        >
          <div className="modal-card modal-crud-dark pay-manage-modal hfr-modal">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup modal FAQ"
              onClick={() => setModalItem(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="hfr-modal-head">
              <div className="hfr-modal-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>
              <div>
                <span className="eyebrow">Konten &amp; CMS · FAQ</span>
                <h3>{modalItem === 'new' ? 'Tambah FAQ Baru' : 'Edit Pertanyaan & Jawaban FAQ'}</h3>
                <p className="crud-modal-sub" style={{ marginBottom: 0 }}>
                  FAQ yang dipublikasikan otomatis tampil pada halaman publik /faq dan bagian FAQ Beranda.
                </p>
              </div>
            </div>

            <form action={action} className="form pay-modal-form hfr-modern-form">
              <input type="hidden" name="mode" value="save_faq" />
              <input type="hidden" name="back" value="/admin/faq" />
              {modalItem !== 'new' && <input type="hidden" name="faq_id" value={modalItem.id} />}

              <div className="hfr-form-section">
                <div className="admin-form-grid">
                  <label className="inv-field">
                    <span>Kategori FAQ *</span>
                    <select
                      name="category"
                      value={draftCategory}
                      onChange={(e) => setDraftCategory(e.target.value)}
                    >
                      {FAQ_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                      {draftCategory && !FAQ_CATEGORIES.includes(draftCategory) && (
                        <option value={draftCategory}>{draftCategory}</option>
                      )}
                    </select>
                  </label>

                  <div className="inv-field" style={{ justifyContent: 'flex-end' }}>
                    <span>Status Tampil di Website</span>
                    <input
                      type="hidden"
                      name="published"
                      value={draftPublished ? 'true' : 'false'}
                    />
                    <div className="faq-seg-switch" role="radiogroup" aria-label="Status tampil FAQ">
                      <button
                        type="button"
                        role="radio"
                        aria-checked={draftPublished}
                        className={`faq-seg-opt is-pub ${draftPublished ? 'is-active' : ''}`}
                        onClick={() => setDraftPublished(true)}
                      >
                        <span className="faq-seg-dot" aria-hidden="true" />
                        <span>Publik (Tampil)</span>
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={!draftPublished}
                        className={`faq-seg-opt is-draft ${!draftPublished ? 'is-active' : ''}`}
                        onClick={() => setDraftPublished(false)}
                      >
                        <span className="faq-seg-dot" aria-hidden="true" />
                        <span>Draf (Sembunyi)</span>
                      </button>
                    </div>
                  </div>

                  <label className="inv-field field-span-2">
                    <span>Pertanyaan (Question) *</span>
                    <input
                      type="text"
                      name="question"
                      required
                      autoComplete="off"
                      defaultValue={modalItem === 'new' ? '' : modalItem.question}
                      placeholder="Contoh: Apakah harga sewa sudah termasuk driver dan BBM?"
                    />
                  </label>

                  <label className="inv-field field-span-2">
                    <span>Jawaban (Answer) *</span>
                    <textarea
                      name="answer"
                      rows={4}
                      required
                      defaultValue={modalItem === 'new' ? '' : modalItem.answer}
                      placeholder="Tulis jawaban lengkap, jelas, dan informatif untuk calon pelanggan..."
                    />
                  </label>
                </div>
              </div>

              <div className="admin-form-actions hfr-modal-foot">
                <button type="button" className="btn light btn-sm" onClick={() => setModalItem(null)}>
                  Batal
                </button>
                <SubmitBtn label={modalItem === 'new' ? 'Simpan FAQ Baru' : 'Simpan Perubahan'} />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
