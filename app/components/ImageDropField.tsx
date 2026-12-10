'use client';
import { useRef, useState } from 'react';

const presets = [
  { label: 'Alphard Executive', url: '/images/alphard-executive.jpg' },
  { label: 'Alphard Pearl', url: '/images/alphard-pearl.jpg' },
  { label: 'Hiace Premio VIP', url: '/images/hiace-premio-vip.jpg' },
  { label: 'Hiace Executive', url: '/images/hiace-executive.jpg' },
  { label: 'Chauffeur VIP', url: '/images/chauffeur-corporate.jpg' },
];

export default function ImageDropField({
  name,
  label,
  defaultValue = '',
}: {
  name: string;
  label: string;
  defaultValue?: string;
}) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [urlValue, setUrlValue] = useState(defaultValue || '');
  const [preview, setPreview] = useState(defaultValue || '');
  const [fileInfo, setFileInfo] = useState('');
  const [err, setErr] = useState('');

  function applyFile(file: File | null) {
    setErr('');
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setErr('Format harus JPG, PNG, atau WebP.');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setErr('Ukuran gambar maksimal 3 MB.');
      return;
    }
    try {
      if (fileRef.current) {
        const dt = new DataTransfer();
        dt.items.add(file);
        fileRef.current.files = dt.files;
      }
    } catch {
      /* fallback when invoked directly via input onChange */
    }
    const objUrl = URL.createObjectURL(file);
    setPreview(objUrl);
    setFileInfo(`${file.name} (${(file.size / 1024).toFixed(0)} KB) — siap unggah ke Supabase`);
  }

  function clearFile() {
    if (fileRef.current) fileRef.current.value = '';
    setFileInfo('');
    setPreview(urlValue);
    setErr('');
  }

  return (
    <div className="drop-field">
      <span className="drop-label">{label}</span>

      <div
        className={`drop-zone ${dragging ? 'is-dragging' : ''} ${preview ? 'has-preview' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const f = e.dataTransfer.files?.[0] || null;
          applyFile(f);
        }}
        onClick={() => fileRef.current?.click()}
      >
        <input
          ref={fileRef}
          type="file"
          name="image_file"
          accept=".jpg,.jpeg,.png,.webp"
          className="drop-hidden-input"
          onChange={(e) => applyFile(e.target.files?.[0] || null)}
        />

        {preview ? (
          <div className="drop-preview-row">
            <div className="drop-thumb-box">
              <img src={preview} alt="Pratinjau gambar" className="drop-thumb" />
            </div>
            <div className="drop-meta">
              <strong>{fileInfo || 'Gambar aktif saat ini'}</strong>
              <small>Tarik file baru ke area ini atau klik untuk mengganti (JPG, PNG, WebP · maks. 3 MB)</small>
              <div className="drop-meta-actions">
                <span className="drop-change-chip">Pilih / Ganti Gambar</span>
                {fileInfo && (
                  <button
                    type="button"
                    className="drop-clear-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      clearFile();
                    }}
                  >
                    Batalkan file
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="drop-placeholder">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <strong>Tarik &amp; lepas gambar ke sini, atau klik untuk memilih</strong>
            <small>Otomatis diunggah ke Supabase Storage (JPG, PNG, WebP · maks. 3 MB)</small>
          </div>
        )}
      </div>

      {err && <small className="drop-err">{err}</small>}

      <div className="drop-url-row">
        <input
          name={name}
          type="text"
          value={urlValue}
          onChange={(e) => {
            setUrlValue(e.target.value);
            if (!fileInfo) setPreview(e.target.value);
          }}
          placeholder="Atau tempel URL https://... / pilih preset di bawah"
        />
      </div>

      <div className="drop-presets">
        {presets.map((p) => (
          <button
            type="button"
            key={p.url}
            className={`drop-preset-btn ${urlValue === p.url ? 'active' : ''}`}
            onClick={() => {
              clearFile();
              setUrlValue(p.url);
              setPreview(p.url);
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
