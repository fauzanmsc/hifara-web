'use client';

import { useEffect, useRef, useState } from 'react';
import { MediaPreviewModal, type MediaPreviewItem } from './MediaPreviewModal';

function formatBytes(bytes: number): string {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isPdfSource(url: string, mime = ''): boolean {
  if (mime === 'application/pdf') return true;
  const clean = String(url || '').split('?')[0].toLowerCase();
  return clean.endsWith('.pdf') || url.includes('application/pdf');
}

export default function FileDropPreviewField({
  name,
  label,
  hint = 'Seret file ke sini atau klik untuk memilih (JPG, PNG, WEBP, PDF · maks. 4 MB).',
  accept = 'image/jpeg,image/png,image/webp,application/pdf',
  existingUrl = '',
  required = false,
  previewTitle,
}: {
  name: string;
  label: string;
  hint?: string;
  accept?: string;
  existingUrl?: string;
  required?: boolean;
  previewTitle?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [localUrl, setLocalUrl] = useState('');
  const [localName, setLocalName] = useState('');
  const [localSize, setLocalSize] = useState(0);
  const [localMime, setLocalMime] = useState('');
  const [modalItem, setModalItem] = useState<MediaPreviewItem | null>(null);

  useEffect(() => {
    return () => {
      if (localUrl && localUrl.startsWith('blob:')) {
        URL.revokeObjectURL(localUrl);
      }
    };
  }, [localUrl]);

  const activeUrl = localUrl || existingUrl;
  const isPdf = isPdfSource(activeUrl, localMime);

  function applyFile(file: File | null | undefined) {
    if (!file) return;
    if (localUrl && localUrl.startsWith('blob:')) {
      URL.revokeObjectURL(localUrl);
    }
    const blobUrl = URL.createObjectURL(file);
    setLocalUrl(blobUrl);
    setLocalName(file.name);
    setLocalSize(file.size);
    setLocalMime(file.type || '');
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    if (inputRef.current) {
      const dt = new DataTransfer();
      dt.items.add(file);
      inputRef.current.files = dt.files;
    }
    applyFile(file);
  }

  function clearSelected(e: React.MouseEvent) {
    e.stopPropagation();
    if (localUrl && localUrl.startsWith('blob:')) {
      URL.revokeObjectURL(localUrl);
    }
    setLocalUrl('');
    setLocalName('');
    setLocalSize(0);
    setLocalMime('');
    if (inputRef.current) inputRef.current.value = '';
  }

  function openPicker() {
    inputRef.current?.click();
  }

  return (
    <div className="hfr-drop-field">
      <div className="hfr-drop-head">
        <span className="hfr-drop-label">
          {label}
          {required && <em className="req-star">*</em>}
        </span>
        {activeUrl && (
          <button
            type="button"
            className="btn r2r-btn-soft btn-xs"
            onClick={() =>
              setModalItem({
                url: activeUrl,
                title: previewTitle || label,
                subtitle: localName
                  ? `${localName} (${formatBytes(localSize)})`
                  : 'Dokumen tersimpan',
              })
            }
          >
            Pratinjau
          </button>
        )}
      </div>

      <div
        className={`hfr-drop-zone ${dragging ? 'is-dragging' : ''} ${
          activeUrl ? 'has-preview' : ''
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={openPicker}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPicker();
          }
        }}
        aria-label={`Unggah ${label}`}
      >
        <input
          ref={inputRef}
          type="file"
          name={name}
          accept={accept}
          required={required && !existingUrl}
          className="hfr-drop-input-hidden"
          onChange={(e) => applyFile(e.target.files?.[0])}
        />

        {/* Small Live Preview Thumbnail */}
        {activeUrl ? (
          <button
            type="button"
            className="hfr-drop-thumb"
            title="Klik untuk perbesar pratinjau"
            onClick={(e) => {
              e.stopPropagation();
              setModalItem({
                url: activeUrl,
                title: previewTitle || label,
                subtitle: localName
                  ? `${localName} (${formatBytes(localSize)})`
                  : 'Dokumen tersimpan',
              });
            }}
          >
            {isPdf ? (
              <span className="hfr-drop-pdf-badge">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <span>PDF</span>
              </span>
            ) : (
              <img src={activeUrl} alt={`Pratinjau ${label}`} />
            )}
            <span className="hfr-drop-thumb-zoom" aria-hidden="true">
              ⤢
            </span>
          </button>
        ) : (
          <span className="hfr-drop-ico" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </span>
        )}

        <div className="hfr-drop-copy">
          <strong>
            {dragging
              ? 'Lepaskan file di sini...'
              : localName
              ? localName
              : existingUrl
              ? 'Dokumen tersimpan · Klik / seret untuk ganti'
              : 'Seret file ke sini atau klik untuk pilih'}
          </strong>
          <small>
            {localName
              ? `${formatBytes(localSize)} · Siap disimpan`
              : hint}
          </small>
        </div>

        <div className="hfr-drop-actions">
          <span className="hfr-drop-pill">{activeUrl ? 'Ganti' : 'Pilih File'}</span>
          {localName && (
            <button
              type="button"
              className="hfr-drop-clear"
              onClick={clearSelected}
              title="Batalkan file terpilih"
              aria-label="Batalkan file terpilih"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <MediaPreviewModal item={modalItem} onClose={() => setModalItem(null)} />
    </div>
  );
}
