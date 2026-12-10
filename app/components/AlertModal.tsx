'use client';
import { useEffect, useState } from 'react';

type AlertProps = {
  message?: string;
  title?: string;
  tone?: 'info' | 'success' | 'warning';
};

function detectTone(msg: string): 'info' | 'success' | 'warning' {
  const lower = msg.toLowerCase();
  if (lower.includes('berhasil') || lower.includes('disimpan') || lower.includes('diterima') || lower.includes('dibuat') || lower.includes('dikirim')) {
    return 'success';
  }
  if (lower.includes('gagal') || lower.includes('ditolak') || lower.includes('tidak') || lower.includes('salah') || lower.includes('belum') || lower.includes('wajib')) {
    return 'warning';
  }
  return 'info';
}

export default function AlertModal({ message, title, tone }: AlertProps) {
  const [text, setText] = useState(message || '');
  const [open, setOpen] = useState(!!message);

  useEffect(() => {
    if (message) {
      setText(message);
      setOpen(true);
    }
  }, [message]);

  useEffect(() => {
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<{ message?: string }>).detail;
      if (detail?.message) {
        setText(detail.message);
        setOpen(true);
      }
    };
    window.addEventListener('hifara:alert', onCustom);
    return () => window.removeEventListener('hifara:alert', onCustom);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function handleClose() {
    setOpen(false);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('pesan')) {
        url.searchParams.delete('pesan');
        window.history.replaceState({}, '', url.pathname + (url.search ? url.search : '') + url.hash);
      }
    } catch {
      /* ignore URL cleanup failure */
    }
  }

  if (!open || !text) return null;

  const resolvedTone = tone || detectTone(text);
  const heading =
    title ||
    (resolvedTone === 'success'
      ? 'Konfirmasi Berhasil'
      : resolvedTone === 'warning'
      ? 'Perhatian'
      : 'Informasi HIFARA');

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hifara-alert-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className={`modal-card modal-alert tone-${resolvedTone}`}>
        <div className="modal-icon" aria-hidden="true">
          {resolvedTone === 'success' ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          ) : resolvedTone === 'warning' ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
              <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
          )}
        </div>
        <h3 id="hifara-alert-title">{heading}</h3>
        <p className="modal-text">{text}</p>
        <div className="modal-actions">
          <button type="button" className="btn gold" onClick={handleClose} autoFocus>
            Mengerti
          </button>
        </div>
      </div>
    </div>
  );
}
