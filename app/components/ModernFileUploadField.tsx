'use client';
import { useEffect, useRef, useState } from 'react';

function isPdfSource(url: string, fileName?: string) {
  const f = (fileName || '').toLowerCase();
  const u = (url || '').toLowerCase();
  return f.endsWith('.pdf') || u.includes('.pdf') || u.startsWith('data:application/pdf');
}

function formatFileSize(bytes: number) {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ModernFileUploadField({
  name,
  label,
  hint = 'JPG, PNG, WebP atau PDF',
  accept = 'image/jpeg,image/png,image/webp,application/pdf',
  existingUrl = '',
  required = false,
  badgeText,
  onFileChange,
  onPreviewClick,
}: {
  name: string;
  label: string;
  hint?: string;
  accept?: string;
  existingUrl?: string;
  required?: boolean;
  badgeText?: string;
  onFileChange?: (file: File | null) => void;
  onPreviewClick?: (url: string, title: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [objectUrl, setObjectUrl] = useState<string>('');
  const [dragOver, setDragOver] = useState(false);

  // Create & revoke object URL cleanly for live thumbnail preview
  useEffect(() => {
    if (!selectedFile) {
      setObjectUrl('');
      return;
    }
    const url = URL.createObjectURL(selectedFile);
    setObjectUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [selectedFile]);

  // Reset local selection when switching to another record
  useEffect(() => {
    setSelectedFile(null);
    if (inputRef.current) inputRef.current.value = '';
  }, [existingUrl]);

  const activePreviewUrl = objectUrl || existingUrl;
  const activeIsPdf = activePreviewUrl
    ? isPdfSource(activePreviewUrl, selectedFile?.name)
    : false;
  const hasFile = Boolean(activePreviewUrl);

  function applyFile(file: File | null) {
    setSelectedFile(file);
    onFileChange?.(file);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    if (inputRef.current && typeof DataTransfer !== 'undefined') {
      const dt = new DataTransfer();
      dt.items.add(file);
      inputRef.current.files = dt.files;
    }
    applyFile(file);
  }

  function handleClearNew(e: React.MouseEvent) {
    e.stopPropagation();
    if (inputRef.current) inputRef.current.value = '';
    applyFile(null);
  }

  return (
    <div className="hfr-upload-field">
      <div className="hfr-upload-label-row">
        <span className="hfr-upload-label">
          {label}
          {required && <strong className="hfr-req-star"> *</strong>}
        </span>
        {badgeText && <span className="hfr-upload-tag">{badgeText}</span>}
      </div>

      <div
        className={`hfr-upload-zone ${dragOver ? 'is-drag' : ''} ${hasFile ? 'has-file' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          name={name}
          accept={accept}
          required={required && !existingUrl}
          className="hfr-upload-native"
          onChange={(e) => applyFile(e.target.files?.[0] || null)}
        />

        {/* Compact Thumbnail Preview (54x54) OR Upload Icon Orb */}
        {hasFile ? (
          <div
            className="hfr-upload-thumb-wrap"
            title={activeIsPdf ? 'Dokumen PDF' : 'Klik untuk perbesar pratinjau'}
            onClick={(e) => {
              if (!activePreviewUrl) return;
              if (onPreviewClick) {
                e.stopPropagation();
                onPreviewClick(activePreviewUrl, label);
              } else if (activeIsPdf) {
                e.stopPropagation();
                window.open(activePreviewUrl, '_blank', 'noopener,noreferrer');
              }
            }}
          >
            {activeIsPdf ? (
              <div className="hfr-upload-pdf-thumb" aria-label="Dokumen PDF">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <span>PDF</span>
              </div>
            ) : (
              <img src={activePreviewUrl} alt={label} className="hfr-upload-thumb-img" />
            )}
          </div>
        ) : (
          <div className="hfr-upload-ico" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
        )}

        <div className="hfr-upload-copy">
          {selectedFile ? (
            <>
              <strong className="hfr-upload-title">{selectedFile.name}</strong>
              <span className="hfr-upload-meta">
                <span className="hfr-upload-pill is-new">Siap disimpan</span>
                {formatFileSize(selectedFile.size) && (
                  <span>{formatFileSize(selectedFile.size)}</span>
                )}
              </span>
            </>
          ) : existingUrl ? (
            <>
              <strong className="hfr-upload-title">
                {activeIsPdf ? 'Dokumen PDF tersimpan' : 'Gambar tersimpan'}
              </strong>
              <span className="hfr-upload-meta">
                <span className="hfr-upload-pill is-saved">✓ Terunggah</span>
                <span>Klik untuk ganti</span>
              </span>
            </>
          ) : (
            <>
              <strong className="hfr-upload-title">Klik atau tarik file ke sini</strong>
              <span className="hfr-upload-meta">{hint}</span>
            </>
          )}
        </div>

        <div className="hfr-upload-actions">
          <span className="hfr-upload-btn-chip">{hasFile ? 'Ganti' : 'Pilih'}</span>
          {selectedFile && (
            <button
              type="button"
              className="hfr-upload-clear"
              title="Batalkan file baru"
              aria-label="Batalkan file baru"
              onClick={handleClearNew}
            >
              ×
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
