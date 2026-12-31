'use client';

import { useEffect } from 'react';
import { useFormStatus } from 'react-dom';

function DeleteModalBody({
  title,
  itemBadge,
  description,
  confirmLabel,
  onClose,
}: {
  title: string;
  itemBadge?: string;
  description: React.ReactNode;
  confirmLabel: string;
  onClose: () => void;
}) {
  const { pending } = useFormStatus();

  return (
    <div
      className={`del-modal-card ${pending ? 'is-deleting' : ''}`}
      onClick={(e) => e.stopPropagation()}
    >
      {pending && (
        <div className="del-progress-bar" aria-hidden="true">
          <span />
        </div>
      )}

      <div className={`del-icon-orb ${pending ? 'is-spinning' : ''}`} aria-hidden="true">
        {pending ? (
          <span className="del-spinner-ring" />
        ) : (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        )}
      </div>

      <h3 className="del-title">{pending ? 'Menghapus Data...' : title}</h3>

      {itemBadge && <span className="del-item-pill">{itemBadge}</span>}

      <p className="del-desc">
        {pending
          ? 'Mohon tunggu sebentar, sistem sedang menghapus data secara permanen dari database.'
          : description}
      </p>

      <div className="del-actions">
        <button
          type="button"
          className="btn r2r-btn-soft del-btn"
          onClick={onClose}
          disabled={pending}
        >
          Batal
        </button>
        <button type="submit" className="btn del-btn-danger del-btn" disabled={pending}>
          {pending ? (
            <>
              <span className="del-btn-spin" aria-hidden="true" />
              <span>Menghapus...</span>
            </>
          ) : (
            <span>{confirmLabel}</span>
          )}
        </button>
      </div>
    </div>
  );
}

export default function ConfirmDeleteModal({
  open,
  title,
  itemBadge,
  description,
  confirmLabel = 'Hapus Permanen',
  action,
  fields,
  onClose,
}: {
  open: boolean;
  title: string;
  itemBadge?: string;
  description: React.ReactNode;
  confirmLabel?: string;
  action: (formData: FormData) => void | Promise<void>;
  fields: Record<string, string>;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop del-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <form action={action} className="del-modal-form-wrap">
        {Object.entries(fields).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}
        <DeleteModalBody
          title={title}
          itemBadge={itemBadge}
          description={description}
          confirmLabel={confirmLabel}
          onClose={onClose}
        />
      </form>
    </div>
  );
}
