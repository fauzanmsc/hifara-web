'use client';
import { useState } from 'react';

export default function OfflineBookingTrigger({
  modalSlot,
}: {
  modalSlot: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="btn gold btn-shine btn-sm" onClick={() => setOpen(true)}>
        + Reservasi Offline
      </button>

      {open && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="modal-card modal-crud-dark modal-crud-form modal-offline-wide">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup form"
              onClick={() => setOpen(false)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="offline-modal-head">
              <div>
                <span className="eyebrow">Reservasi Internal / Offline</span>
                <h3>Tambah Reservasi Baru</h3>
              </div>
              <span className="rule-chip">Admin Input</span>
            </div>
            {modalSlot}
          </div>
        </div>
      )}
    </>
  );
}
