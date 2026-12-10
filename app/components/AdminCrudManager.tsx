'use client';
import { useEffect, useMemo, useState } from 'react';
import ImageDropField from './ImageDropField';
import type { Field } from '../../lib/modules';

type Row = Record<string, any>;

const formatIDR = (n: unknown) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(n) || 0);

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
  const [previewItem, setPreviewItem] = useState<Row | null>(null);
  const [editItem, setEditItem] = useState<Row | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleteItem, setDeleteItem] = useState<Row | null>(null);

  const hasImage = fields.some((f) => f.name === 'image_url');
  const hasPrice = fields.some((f) => f.name === 'price');
  const hasCapacity = fields.some((f) => f.name === 'capacity');
  const hasKind = fields.some((f) => f.name === 'kind');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) =>
      `${it.name || ''} ${it.title || ''} ${it.slug || ''} ${it.kind || ''} ${it.description || ''} ${it.body || ''}`
        .toLowerCase()
        .includes(q)
    );
  }, [items, query]);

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

  function renderFormFields(data?: Row) {
    return (
      <div className="admin-form-grid">
        {fields.map((f) => (
          <div key={f.name} className={f.span === 2 || f.name === 'image_url' ? 'field-span-2' : ''}>
            {f.name === 'image_url' ? (
              <ImageDropField
                name={f.name}
                label="Foto / Gambar (Drag & Drop atau Pilih Preset)"
                defaultValue={data?.[f.name] || ''}
              />
            ) : f.type === 'checkbox' ? (
              <label className="check">
                <input type="checkbox" name={f.name} defaultChecked={!!data?.[f.name]} />
                <span>{f.label}</span>
              </label>
            ) : f.type === 'textarea' ? (
              <label>
                {f.label}
                <textarea
                  name={f.name}
                  defaultValue={data?.[f.name] ?? ''}
                  required={f.required}
                  placeholder={f.placeholder}
                  maxLength={10000}
                />
              </label>
            ) : (
              <label>
                {f.label}
                <input
                  name={f.name}
                  type={f.type || 'text'}
                  defaultValue={data?.[f.name] ?? ''}
                  required={f.required}
                  placeholder={f.placeholder}
                  min={f.type === 'number' ? 0 : undefined}
                  step={f.type === 'number' ? 1 : undefined}
                />
              </label>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="crud-manager">
      <div className="crud-toolbar card">
        <div className="crud-toolbar-left">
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
          <span className="crud-count-pill">{filtered.length} Data</span>
        </div>

        <button type="button" className="btn gold btn-shine" onClick={() => setCreating(true)}>
          + Tambah {title}
        </button>
      </div>

      {filtered.length ? (
        <div className="tablebox crud-table-wrap">
          <table>
            <thead>
              <tr>
                {hasImage && <th style={{ width: 84 }}>Foto</th>}
                <th>Nama / Judul</th>
                {hasCapacity && <th>Kapasitas</th>}
                {hasPrice && <th>Tarif</th>}
                {hasKind && <th>Tugas / Peran</th>}
                <th>Status</th>
                <th style={{ width: 170, textAlign: 'right' }}>Aksi</th>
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

                return (
                  <tr key={x.id}>
                    {hasImage && (
                      <td>
                        {x.image_url ? (
                          <img src={x.image_url} alt={x.name || x.title} className="crud-row-thumb" />
                        ) : (
                          <span className="crud-no-thumb">—</span>
                        )}
                      </td>
                    )}
                    <td>
                      <strong className="crud-row-title">{x.name || x.title}</strong>
                      {x.slug && <div className="crud-row-sub">/{x.slug}</div>}
                      {x.phone && <div className="crud-row-sub">{x.phone}</div>}
                    </td>
                    {hasCapacity && <td>{x.capacity} Penumpang</td>}
                    {hasPrice && (
                      <td>{x.quote_only ? 'Penawaran Khusus' : formatIDR(x.price)}</td>
                    )}
                    {hasKind && <td>{x.kind}</td>}
                    <td>
                      <span className={`pill ${isStatusActive ? 'terkonfirmasi' : 'dibatalkan'}`}>
                        {statusLabel}
                      </span>
                    </td>
                    <td>
                      <div className="crud-row-actions">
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
          Belum ada data {title.toLowerCase()} yang cocok. Klik <strong>+ Tambah {title}</strong> untuk menambahkan.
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
              ×
            </button>
            <span className="eyebrow">Preview Detail · {title}</span>
            <h3>{previewItem.name || previewItem.title}</h3>
            {previewItem.image_url && (
              <img
                src={previewItem.image_url}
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
                      : String(val ?? '—') || '—';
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
            <div className="modal-actions" style={{ marginTop: 20 }}>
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
              ×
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
            <form action={action} className="modal-actions">
              <input type="hidden" name="mode" value="delete" />
              <input type="hidden" name="page" value={page} />
              <input type="hidden" name="id" value={deleteItem.id} />
              <input type="hidden" name="back" value={`/admin/${page}`} />
              <button type="button" className="btn light" onClick={() => setDeleteItem(null)}>
                Batal
              </button>
              <button type="submit" className="btn danger">
                Ya, Hapus Permanen
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
