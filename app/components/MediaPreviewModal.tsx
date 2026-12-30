'use client';

import { useEffect, useState } from 'react';

export type MediaPreviewItem = {
  url: string;
  title?: string;
  subtitle?: string;
};

function isPdfUrl(url: string): boolean {
  const clean = String(url || '').split('?')[0].toLowerCase();
  return clean.endsWith('.pdf') || url.includes('application/pdf');
}

function isImageUrl(url: string): boolean {
  const clean = String(url || '').split('?')[0].toLowerCase();
  if (isPdfUrl(url)) return false;
  return (
    clean.endsWith('.jpg') ||
    clean.endsWith('.jpeg') ||
    clean.endsWith('.png') ||
    clean.endsWith('.webp') ||
    clean.endsWith('.gif') ||
    clean.endsWith('.svg') ||
    url.startsWith('data:image/') ||
    url.startsWith('blob:') ||
    url.includes('/storage/v1/object/')
  );
}

export function MediaPreviewModal({
  item,
  onClose,
}: {
  item: MediaPreviewItem | null;
  onClose: () => void;
}) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item || !item.url) return null;

  const pdf = isPdfUrl(item.url);
  const img = isImageUrl(item.url);

  return (
    <div
      className="modal-backdrop media-preview-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title || 'Pratinjau Lampiran'}
      onClick={onClose}
    >
      <div
        className={`modal-card media-preview-card ${pdf ? 'is-doc' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="media-preview-head">
          <div className="media-preview-title">
            <h3>{item.title || 'Pratinjau Lampiran'}</h3>
            {item.subtitle && <small>{item.subtitle}</small>}
          </div>
          <div className="media-preview-tools">
            {img && (
              <button
                type="button"
                className="btn light btn-xs"
                onClick={() => setZoomed((z) => !z)}
              >
                {zoomed ? 'Perkecil (100%)' : 'Perbesar'}
              </button>
            )}
            <a
              href={item.url}
              download
              className="btn gold btn-xs"
            >
              Unduh File
            </a>
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Tutup pratinjau"
            >
              ✕
            </button>
          </div>
        </div>

        <div className={`media-preview-stage ${zoomed ? 'is-zoomed' : ''}`}>
          {pdf ? (
            <iframe
              src={item.url}
              title={item.title || 'Pratinjau Dokumen PDF'}
              className="media-preview-iframe"
            />
          ) : img ? (
            <img
              src={item.url}
              alt={item.title || 'Pratinjau Lampiran'}
              className={`media-preview-img ${zoomed ? 'is-zoomed' : ''}`}
              onClick={() => setZoomed((z) => !z)}
            />
          ) : (
            <div className="media-preview-file-fallback">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
              <p>Lampiran file siap diunduh untuk dilihat secara lengkap.</p>
              <a href={item.url} download className="btn gold btn-sm">
                Unduh Lampiran
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProofPreviewButton({
  url,
  title = 'Bukti Lampiran',
  subtitle,
  label = 'Lihat Bukti',
  className = 'btn light btn-xs',
}: {
  url: string;
  title?: string;
  subtitle?: string;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {label}
      </button>
      {open && (
        <MediaPreviewModal
          item={{ url, title, subtitle }}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
