'use client';
import { useEffect, useMemo, useState } from 'react';
import ImageDropField from './ImageDropField';
import CurrencyInput from './CurrencyInput';
import WhatsAppIcon from './WhatsAppIcon';
import type { Field } from '../../lib/modules';

type Row = Record<string, any>;

const formatIDR = (n: unknown) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(n) || 0);

function getAddonThumb(row: Row) {
  if (row.image_url) return String(row.image_url);
  const hay = `${row.name || ''} ${row.description || ''}`.toLowerCase();
  if (hay.includes('all') || hay.includes('lengkap') || hay.includes('bundl')) {
    return '/images/addons/all-in-dokumentasi.jpg';
  }
  if (hay.includes('drone') || hay.includes('aerial')) {
    return '/images/addons/aerial-drone-4k.jpg';
  }
  if (
    hay.includes('video') ||
    hay.includes('reel') ||
    hay.includes('sinematik') ||
    hay.includes('cinematik')
  ) {
    return '/images/addons/videografi-cinematik-reels.jpg';
  }
  return '/images/addons/fotografi-profesional.jpg';
}

function getPublicUrlForItem(page: string, row: Row): string | null {
  const slug = String(row.slug || '').trim().replace(/^\/+/, '');
  if (page === 'armada') return slug ? `/armada/${slug}` : '/armada';
  if (page === 'paket') return '/paket-rental';
  if (page === 'layanan-tambahan') return '/layanan-tambahan';
  if (page === 'konten') {
    const low = slug.toLowerCase();
    if (!low) return '/';
    if (low.startsWith('galeri-')) return '/galeri';
    if (low === 'faq' || low.startsWith('faq-')) return '/faq';
    if (low.startsWith('testimoni-')) return '/#testimoni';
    if (low.startsWith('mitra-')) return '/#mitra';
    return `/${slug}`;
  }
  return null;
}

function getContentCategory(slug: string) {
  const s = String(slug || '').toLowerCase();
  if (s.startsWith('galeri-')) return { key: 'galeri', label: 'Galeri', color: '#38bdf8' };
  if (s.startsWith('faq-')) return { key: 'faq', label: 'FAQ', color: '#f0cf70' };
  if (s.startsWith('testimoni-')) return { key: 'testimoni', label: 'Testimoni', color: '#34d399' };
  if (s.startsWith('mitra-')) return { key: 'mitra', label: 'Mitra', color: '#a78bfa' };
  return { key: 'halaman', label: 'Halaman', color: '#fb923c' };
}

function getInitials(name: string) {
  return (name || 'HF')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
}

export default function AdminCrudManager({
  page,
  title,
  subtitle,
  fields,
  canDelete = true,
  items,
  action,
}: {
  page: string;
  title: string;
  subtitle: string;
  fields: Field[];
  canDelete?: boolean;
  items: Row[];
  action: (formData: FormData) => void | Promise<void>;
}) {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('all');
  const [previewItem, setPreviewItem] = useState<Row | null>(null);
  const [editItem, setEditItem] = useState<Row | null>(null);
  const [creating, setCreating] = useState(false);
  const [createPresetSlug, setCreatePresetSlug] = useState('');
  const [deleteItem, setDeleteItem] = useState<Row | null>(null);

  const isCrew = page === 'pengemudi-kru';
  const isAddons = page === 'layanan-tambahan';
  const isKonten = page === 'konten';
  const hasImage = fields.some((f) => f.name === 'image_url') || isAddons;
  const hasPrice = fields.some((f) => f.name === 'price');
  const hasCapacity = fields.some((f) => f.name === 'capacity');
  const hasKind = fields.some((f) => f.name === 'kind');

  const stats = useMemo(() => {
    const activeCount = items.filter((x) =>
      x.active !== undefined ? !!x.active : x.published !== undefined ? !!x.published : true
    ).length;
    const inactiveCount = items.length - activeCount;

    if (isKonten) {
      const galeri = items.filter((x) => String(x.slug || '').startsWith('galeri-')).length;
      const faqTesti = items.filter((x) => {
        const s = String(x.slug || '');
        return s.startsWith('faq-') || s.startsWith('testimoni-') || s.startsWith('mitra-');
      }).length;
      return [
        { label: 'Total Konten', value: String(items.length), accent: '#f0cf70' },
        { label: 'Dipublikasikan', value: String(activeCount), accent: '#34d399' },
        { label: 'Foto Galeri', value: String(galeri), accent: '#38bdf8' },
        { label: 'FAQ / Testimoni / Mitra', value: String(faqTesti), accent: '#a78bfa' },
      ];
    }
    if (isAddons) {
      const avg = items.length
        ? Math.round(items.reduce((t, x) => t + Number(x.price || 0), 0) / items.length)
        : 0;
      return [
        { label: 'Total Layanan', value: String(items.length), accent: '#f0cf70' },
        { label: 'Layanan Aktif', value: String(activeCount), accent: '#34d399' },
        { label: 'Nonaktif', value: String(inactiveCount), accent: '#fb7185' },
        { label: 'Rata-rata Tarif', value: formatIDR(avg), accent: '#38bdf8' },
      ];
    }
    if (isCrew) {
      const chauffeurs = items.filter((x) =>
        `${x.kind || ''}`.toLowerCase().includes('supir') ||
        `${x.kind || ''}`.toLowerCase().includes('driver') ||
        `${x.kind || ''}`.toLowerCase().includes('chauffeur') ||
        `${x.kind || ''}`.toLowerCase().includes('pengemudi')
      ).length;
      return [
        { label: 'Total Kru', value: String(items.length), accent: '#f0cf70' },
        { label: 'Siap Tugas', value: String(activeCount), accent: '#34d399' },
        { label: 'Driver / Pengemudi', value: String(chauffeurs), accent: '#38bdf8' },
        { label: 'Kru Dokumentasi / Lain', value: String(Math.max(0, items.length - chauffeurs)), accent: '#a78bfa' },
      ];
    }
    return [
      { label: `Total ${title}`, value: String(items.length), accent: '#f0cf70' },
      { label: 'Aktif / Publik', value: String(activeCount), accent: '#34d399' },
      { label: 'Nonaktif / Draf', value: String(inactiveCount), accent: '#fb7185' },
    ];
  }, [items, isKonten, isAddons, isCrew, title]);

  const filterTabs = useMemo(() => {
    if (isKonten) {
      return [
        { key: 'all', label: 'Semua' },
        { key: 'galeri', label: 'Galeri' },
        { key: 'faq', label: 'FAQ' },
        { key: 'testimoni', label: 'Testimoni' },
        { key: 'mitra', label: 'Mitra' },
        { key: 'halaman', label: 'Halaman & Legal' },
      ];
    }
    return [
      { key: 'all', label: 'Semua' },
      { key: 'active', label: 'Aktif' },
      { key: 'inactive', label: 'Nonaktif' },
    ];
  }, [isKonten]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (tab !== 'all') {
        if (isKonten) {
          if (getContentCategory(it.slug).key !== tab) return false;
        } else {
          const isAct = it.active !== undefined ? !!it.active : !!it.published;
          if (tab === 'active' && !isAct) return false;
          if (tab === 'inactive' && isAct) return false;
        }
      }
      if (!q) return true;
      return `${it.name || ''} ${it.title || ''} ${it.slug || ''} ${it.kind || ''} ${it.phone || ''} ${it.description || ''} ${it.body || ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, query, tab, isKonten]);

  useEffect(() => {
    if (!previewItem && !editItem && !creating && !deleteItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewItem(null);
        setEditItem(null);
        setCreating(false);
        setDeleteItem(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewItem, editItem, creating, deleteItem]);

  function openCreate(prefix = '') {
    setCreatePresetSlug(prefix);
    setCreating(true);
  }

  function renderFormFields(data?: Row) {
    return (
      <div className="admin-form-grid">
        {fields.map((f) => {
          const initialVal =
            f.name === 'slug' && !data && createPresetSlug
              ? createPresetSlug
              : data?.[f.name] ?? '';
          return (
            <div key={f.name} className={f.span === 2 || f.name === 'image_url' ? 'field-span-2' : ''}>
              {f.name === 'image_url' ? (
                <ImageDropField
                  name={f.name}
                  label="Foto / Gambar (Drag & Drop atau Pilih Preset)"
                  defaultValue={data?.[f.name] || ''}
                />
              ) : f.type === 'checkbox' ? (
                <label className="check">
                  <input type="checkbox" name={f.name} defaultChecked={data ? !!data[f.name] : true} />
                  <span>{f.label}</span>
                </label>
              ) : f.type === 'textarea' ? (
                <label>
                  {f.label}
                  <textarea
                    name={f.name}
                    defaultValue={initialVal}
                    required={f.required}
                    placeholder={f.placeholder}
                    maxLength={10000}
                  />
                </label>
              ) : f.type === 'number' &&
                ['price', 'daily_price', 'base_price', 'total', 'amount'].includes(f.name) ? (
                <label>
                  {f.label}
                  <CurrencyInput
                    name={f.name}
                    defaultValue={Number(initialVal) || 0}
                    required={f.required}
                    placeholder={f.placeholder || '0'}
                    ariaLabel={f.label}
                  />
                </label>
              ) : (
                <label>
                  {f.label}
                  <input
                    name={f.name}
                    type={f.type || 'text'}
                    defaultValue={initialVal}
                    required={f.required}
                    placeholder={f.placeholder}
                    min={f.type === 'number' ? 0 : undefined}
                    step={f.type === 'number' ? 1 : undefined}
                  />
                </label>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="crud-manager">
      {/* Adaptive KPI Mini Strip */}
      <div className="admin-mini-stats">
        {stats.map((st) => (
          <div className="dash-card admin-mini-stat" key={st.label}>
            <small>{st.label}</small>
            <strong style={{ color: st.accent }}>{st.value}</strong>
          </div>
        ))}
      </div>

      {/* Filter Tabs + Search + Add Toolbar */}
      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label={`Filter ${title}`}>
            {filterTabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                className={`crud-tab-btn ${tab === t.key ? 'active' : ''}`}
                onClick={() => setTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="crud-toolbar-right">
            <div className="crud-search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Cari ${title.toLowerCase()}...`}
                aria-label={`Cari ${title}`}
              />
            </div>

            <button type="button" className="btn gold btn-shine" onClick={() => openCreate('')}>
              + Tambah {title}
            </button>
          </div>
        </div>

        {isKonten && (
          <div className="cms-quick-bar">
            <small>Buat cepat:</small>
            <button type="button" className="cms-quick-chip" onClick={() => openCreate('galeri-')}>
              + Foto Galeri
            </button>
            <button type="button" className="cms-quick-chip" onClick={() => openCreate('faq-')}>
              + Item FAQ
            </button>
            <button type="button" className="cms-quick-chip" onClick={() => openCreate('testimoni-')}>
              + Testimoni Klien
            </button>
            <button type="button" className="cms-quick-chip" onClick={() => openCreate('mitra-')}>
              + Mitra Bisnis
            </button>
          </div>
        )}
      </div>

      {filtered.length ? (
        <div className="tablebox crud-table-wrap">
          <table>
            <thead>
              <tr>
                {hasImage && <th style={{ width: 84 }}>Visual</th>}
                {isCrew && <th style={{ width: 58 }}>Kru</th>}
                <th>{isKonten ? 'Judul & Kategori' : isCrew ? 'Nama & Kontak' : 'Nama / Judul'}</th>
                {hasCapacity && <th>Kapasitas</th>}
                {hasPrice && <th>Tarif</th>}
                {hasKind && <th>Peran / Tugas</th>}
                {(isKonten || isAddons) && <th>Ringkasan</th>}
                <th>Status</th>
                <th style={{ width: 192, textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((x) => {
                const isStatusActive =
                  x.active !== undefined ? !!x.active : x.published !== undefined ? !!x.published : true;
                const statusLabel =
                  x.active !== undefined
                    ? x.active
                      ? 'Aktif'
                      : 'Nonaktif'
                    : x.published !== undefined
                    ? x.published
                      ? 'Publik'
                      : 'Draf'
                    : 'Aktif';
                const cmsCat = isKonten ? getContentCategory(x.slug) : null;
                const publicUrl = getPublicUrlForItem(page, x);
                const rowThumb = isAddons ? getAddonThumb(x) : x.image_url;
                const cleanWa = String(x.phone || '').replace(/\D/g, '');
                const waNumber = cleanWa.startsWith('0') ? '62' + cleanWa.slice(1) : cleanWa;

                return (
                  <tr key={x.id}>
                    {hasImage && (
                      <td>
                        {rowThumb ? (
                          <img src={rowThumb} alt={x.name || x.title} className="crud-row-thumb" />
                        ) : (
                          <span className="crud-no-thumb">-</span>
                        )}
                      </td>
                    )}
                    {isCrew && (
                      <td>
                        <span className="crew-avatar-badge">{getInitials(x.name)}</span>
                      </td>
                    )}
                    <td>
                      <strong className="crud-row-title">{x.name || x.title}</strong>
                      <div className="crud-row-meta">
                        {cmsCat && (
                          <span
                            className="cms-cat-pill"
                            style={{ borderColor: cmsCat.color, color: cmsCat.color }}
                          >
                            {cmsCat.label}
                          </span>
                        )}
                        {publicUrl ? (
                          <a
                            href={publicUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="crud-row-url-link"
                            title={`Buka halaman ${publicUrl}`}
                          >
                            {publicUrl} ↗
                          </a>
                        ) : (
                          x.slug && <span className="crud-row-sub">/{x.slug}</span>
                        )}
                        {isCrew && x.phone && (
                          <a
                            href={`https://wa.me/${waNumber}`}
                            target="_blank"
                            rel="noreferrer"
                            className="crew-wa-link"
                          >
                            <WhatsAppIcon size={13} />
                            <span>{x.phone}</span>
                          </a>
                        )}
                      </div>
                    </td>
                    {hasCapacity && <td><strong>{x.capacity}</strong> Seat</td>}
                    {hasPrice && (
                      <td>
                        <strong style={{ color: '#f0cf70' }}>
                          {x.quote_only ? 'Penawaran Khusus' : formatIDR(x.price)}
                        </strong>
                      </td>
                    )}
                    {hasKind && (
                      <td>
                        <span className="rule-chip">{x.kind}</span>
                      </td>
                    )}
                    {(isKonten || isAddons) && (
                      <td>
                        <div className="crud-clamp-2">{x.body || x.description || '-'}</div>
                      </td>
                    )}
                    <td>
                      <span className={`pill ${isStatusActive ? 'terkonfirmasi' : 'dibatalkan'}`}>
                        {statusLabel}
                      </span>
                    </td>
                    <td>
                      <div className="crud-row-actions">
                        {publicUrl && (
                          <a
                            href={publicUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="crud-act-btn act-link"
                            title={`Buka halaman langsung (${publicUrl})`}
                            aria-label={`Buka halaman ${x.name || x.title}`}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                              <polyline points="15 3 21 3 21 9" />
                              <line x1="10" y1="14" x2="21" y2="3" />
                            </svg>
                          </a>
                        )}
                        <button
                          type="button"
                          className="crud-act-btn act-view"
                          title="Preview detail"
                          aria-label="Preview detail"
                          onClick={() => setPreviewItem(x)}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="crud-act-btn act-edit"
                          title="Edit data"
                          aria-label="Edit data"
                          onClick={() => setEditItem(x)}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
                          </svg>
                        </button>
                        {canDelete && (
                          <button
                            type="button"
                            className="crud-act-btn act-del"
                            title="Hapus data"
                            aria-label="Hapus data"
                            onClick={() => setDeleteItem(x)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M3 6h18" />
                              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="blank">
          Belum ada data {title.toLowerCase()} pada filter ini. Klik <strong>+ Tambah {title}</strong> untuk menambahkan.
        </div>
      )}

      {/* PREVIEW DETAIL MODAL */}
      {previewItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewItem(null);
          }}
        >
          <div className="modal-card modal-crud-dark">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup preview"
              onClick={() => setPreviewItem(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className="eyebrow">Preview Detail · {title}</span>
            <h3>{previewItem.name || previewItem.title}</h3>
            {(previewItem.image_url || isAddons) && (
              <img
                src={isAddons ? getAddonThumb(previewItem) : previewItem.image_url}
                alt={previewItem.name || previewItem.title}
                className="crud-preview-hero"
              />
            )}
            <div className="crud-preview-grid">
              {fields
                .filter((f) => f.name !== 'image_url')
                .map((f) => {
                  const val = previewItem[f.name];
                  const display =
                    f.type === 'checkbox'
                      ? val
                        ? 'Ya / Aktif'
                        : 'Tidak / Nonaktif'
                      : f.name === 'price'
                      ? formatIDR(val)
                      : String(val ?? '-') || '-';
                  return (
                    <div
                      key={f.name}
                      className={`crud-preview-item ${f.span === 2 ? 'field-span-2' : ''}`}
                    >
                      <small>{f.label}</small>
                      <div className="pre">{display}</div>
                    </div>
                  );
                })}
            </div>
            <div className="modal-actions modal-actions-row" style={{ marginTop: 20 }}>
              {getPublicUrlForItem(page, previewItem) && (
                <a
                  href={getPublicUrlForItem(page, previewItem) || '/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn outline"
                >
                  Buka Halaman Publik ↗
                </a>
              )}
              <button
                type="button"
                className="btn gold"
                onClick={() => {
                  const item = previewItem;
                  setPreviewItem(null);
                  setEditItem(item);
                }}
              >
                Edit Data Ini
              </button>
              <button type="button" className="btn light" onClick={() => setPreviewItem(null)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {(creating || editItem) && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setCreating(false);
              setEditItem(null);
            }
          }}
        >
          <div className="modal-card modal-crud-dark modal-crud-form">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup form"
              onClick={() => {
                setCreating(false);
                setEditItem(null);
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className="eyebrow">{editItem ? 'Edit Data' : 'Tambah Data Baru'}</span>
            <h3>{editItem ? `Perbarui ${title}` : `Tambah ${title}`}</h3>
            <p className="crud-modal-sub">{subtitle}</p>
            <form className="form" action={action}>
              <input type="hidden" name="mode" value="save" />
              <input type="hidden" name="page" value={page} />
              <input type="hidden" name="id" value={editItem?.id || ''} />
              <input type="hidden" name="back" value={`/admin/${page}`} />
              {renderFormFields(editItem || undefined)}
              <div className="admin-form-actions" style={{ marginTop: 8 }}>
                <button
                  type="button"
                  className="btn light"
                  onClick={() => {
                    setCreating(false);
                    setEditItem(null);
                  }}
                >
                  Batal
                </button>
                <button type="submit" className="btn gold btn-shine">
                  {editItem ? 'Simpan Perubahan' : 'Simpan ke Database'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDeleteItem(null);
          }}
        >
          <div className="modal-card modal-alert tone-warning">
            <div className="modal-icon" aria-hidden="true">!</div>
            <h3>Hapus Data Ini?</h3>
            <p className="modal-text">
              Data <strong>{deleteItem.name || deleteItem.title}</strong> akan dihapus permanen dari
              database Supabase.
            </p>
            <form action={action} className="modal-actions modal-actions-row">
              <input type="hidden" name="mode" value="delete" />
              <input type="hidden" name="page" value={page} />
              <input type="hidden" name="id" value={deleteItem.id} />
              <input type="hidden" name="back" value={`/admin/${page}`} />
              <button type="button" className="btn light" onClick={() => setDeleteItem(null)}>
                Batal
              </button>
              <button type="submit" className="btn danger">
                Ya, Hapus
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
