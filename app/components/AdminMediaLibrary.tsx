'use client';
import { useRef, useState } from 'react';

export type MediaAsset = {
  name: string;
  url: string;
  createdAt?: string;
};

export default function AdminMediaLibrary({
  items,
  action,
}: {
  items: MediaAsset[];
  action: (formData: FormData) => void | Promise<void>;
}) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [dragging, setDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');
  const [pickedName, setPickedName] = useState('');
  const [copied, setCopied] = useState('');
  const [lightbox, setLightbox] = useState<MediaAsset | null>(null);
  const [toDelete, setToDelete] = useState<MediaAsset | null>(null);

  const filtered = items.filter((m) =>
    m.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  function pickFile(f: File | null) {
    if (!f) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type) || f.size > 3 * 1024 * 1024) {
      return;
    }
    try {
      if (fileRef.current) {
        const dt = new DataTransfer();
        dt.items.add(f);
        fileRef.current.files = dt.files;
      }
    } catch {
      /* ignore */
    }
    setPreviewUrl(URL.createObjectURL(f));
    setPickedName(`${f.name} (${(f.size / 1024).toFixed(0)} KB)`);
  }

  async function copyUrl(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(url);
      window.setTimeout(() => setCopied(''), 2000);
    } catch {
      /* fallback */
    }
  }

  return (
    <div className="crud-manager">
      <div className="admin-mini-stats">
        <div className="dash-card admin-mini-stat">
          <small>Total File Storage</small>
          <strong style={{ color: '#f0cf70' }}>{items.length} File</strong>
        </div>
        <div className="dash-card admin-mini-stat">
          <small>Bucket Publik</small>
          <strong style={{ color: '#34d399' }}>media (CDN)</strong>
        </div>
        <div className="dash-card admin-mini-stat">
          <small>Batas Ukuran</small>
          <strong style={{ color: '#38bdf8' }}>Maks. 3 MB</strong>
        </div>
      </div>

      {/* Modern Drag & Drop Uploader */}
      <form className="card form admin-compact-card" action={action}>
        <input type="hidden" name="mode" value="media" />
        <input type="hidden" name="back" value="/admin/media" />
        <div
          className={`drop-zone ${dragging ? 'is-dragging' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            pickFile(e.dataTransfer.files?.[0] || null);
          }}
          onClick={() => fileRef.current?.click()}
        >
          <input
            ref={fileRef}
            type="file"
            name="file"
            accept=".jpg,.jpeg,.png,.webp"
            required
            className="drop-hidden-input"
            onChange={(e) => pickFile(e.target.files?.[0] || null)}
          />
          {previewUrl ? (
            <div className="drop-preview-row">
              <div className="drop-thumb-box">
                <img src={previewUrl} alt="Pratinjau unggahan" className="drop-thumb" />
              </div>
              <div className="drop-meta">
                <strong>{pickedName}</strong>
                <small>Siap diunggah ke bucket publik Supabase Storage</small>
              </div>
            </div>
          ) : (
            <div className="drop-placeholder">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <strong>Tarik &amp; lepas foto baru di sini, atau klik untuk memilih</strong>
              <small>JPG, PNG, atau WebP · Maksimal 3 MB · Otomatis mendapatkan URL CDN</small>
            </div>
          )}
        </div>
        <div className="admin-form-actions">
          <button type="submit" className="btn gold btn-shine">
            Unggah ke Media Library
          </button>
        </div>
      </form>

      {/* Search Toolbar */}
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
              placeholder="Cari nama file media..."
              aria-label="Cari media"
            />
          </div>
          <span className="crud-count-pill">{filtered.length} Gambar</span>
        </div>
      </div>

      {filtered.length ? (
        <div className="media-grid">
          {filtered.map((m) => (
            <article className="dash-card media-tile" key={m.name}>
              <div className="media-tile-img" onClick={() => setLightbox(m)}>
                <img src={m.url} alt={m.name} loading="lazy" />
                <span className="media-zoom-hint">Perbesar</span>
              </div>
              <div className="media-tile-body">
                <strong title={m.name}>{m.name}</strong>
                <div className="media-tile-actions">
                  <button
                    type="button"
                    className={`btn btn-sm ${copied === m.url ? 'gold' : 'light'}`}
                    onClick={() => copyUrl(m.url)}
                  >
                    {copied === m.url ? '✓ Tersalin' : 'Salin URL'}
                  </button>
                  <button
                    type="button"
                    className="crud-act-btn act-view"
                    title="Lihat penuh"
                    aria-label="Lihat penuh"
                    onClick={() => setLightbox(m)}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="crud-act-btn act-del"
                    title="Hapus file"
                    aria-label="Hapus file"
                    onClick={() => setToDelete(m)}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18" />
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="blank">Belum ada file gambar di Supabase Storage bucket `media`.</div>
      )}

      {lightbox && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
        >
          <div className="modal-card modal-lightbox">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup pratinjau"
              onClick={() => setLightbox(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <img src={lightbox.url} alt={lightbox.name} />
            <div className="lightbox-meta">
              <h3>{lightbox.name}</h3>
              <div className="actions" style={{ justifyContent: 'center' }}>
                <button type="button" className="btn gold btn-sm" onClick={() => copyUrl(lightbox.url)}>
                  {copied === lightbox.url ? '✓ URL Tersalin' : 'Salin URL'}
                </button>
                <a href={lightbox.url} target="_blank" rel="noreferrer" className="btn outline btn-sm">
                  Buka Tab Baru
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {toDelete && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setToDelete(null);
          }}
        >
          <div className="modal-card modal-alert tone-warning">
            <div className="modal-icon" aria-hidden="true">!</div>
            <h3>Hapus File Media?</h3>
            <p className="modal-text">
              File <strong>{toDelete.name}</strong> akan dihapus dari storage. Pastikan tidak sedang
              dipakai di armada atau galeri.
            </p>
            <form action={action} className="modal-actions modal-actions-row">
              <input type="hidden" name="mode" value="media_delete" />
              <input type="hidden" name="file_name" value={toDelete.name} />
              <button type="button" className="btn light" onClick={() => setToDelete(null)}>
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
