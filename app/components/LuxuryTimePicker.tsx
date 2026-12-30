'use client';

import { useEffect, useRef, useState } from 'react';

const DEFAULT_SLOTS = [
  '05:00',
  '06:00',
  '07:00',
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
  '23:00',
];

const IDEAL_PRESETS = [
  { label: 'Pagi', time: '07:00' },
  { label: 'Siang', time: '12:00' },
  { label: 'Sore', time: '16:00' },
  { label: 'Malam', time: '20:00' },
];

export default function LuxuryTimePicker({
  name,
  label,
  value,
  onChange,
  slots = DEFAULT_SLOTS,
  required = false,
  showRequiredStar = false,
  error = '',
  buttonId,
  buttonRef,
  ariaLabel = 'Pilih jam operasional (WIB)',
}: {
  name?: string;
  label?: string;
  value: string;
  onChange: (hm: string) => void;
  slots?: string[];
  required?: boolean;
  showRequiredStar?: boolean;
  error?: string;
  buttonId?: string;
  buttonRef?: React.Ref<HTMLButtonElement>;
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => {
      popRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function selectTime(hm: string) {
    onChange(hm);
    setOpen(false);
  }

  const errId = buttonId ? `${buttonId}-err` : undefined;

  return (
    <div className={`lux-date-root lux-time-root ${error ? 'has-error' : ''}`} ref={rootRef}>
      {label && (
        <span className="lux-date-label">
          {label}
          {(showRequiredStar || required) && (
            <span className="req-star" aria-hidden="true">
              *
            </span>
          )}
        </span>
      )}

      {name && (
        <input
          type="text"
          name={name}
          value={value}
          onChange={() => {}}
          required={required}
          tabIndex={-1}
          aria-hidden="true"
          className="lux-date-hidden"
        />
      )}

      <button
        ref={buttonRef}
        id={buttonId}
        type="button"
        className={`lux-date-trigger ${open ? 'is-open' : ''} ${value ? 'has-val' : ''} ${
          error ? 'is-invalid' : ''
        }`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-invalid={Boolean(error)}
        aria-describedby={error && errId ? errId : undefined}
        aria-label={ariaLabel}
      >
        <span className="lux-date-text">{value ? `${value} WIB` : 'Pilih jam'}</span>
        <span className="lux-date-ico" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="9" />
            <polyline points="12 7 12 12 15.5 14" />
          </svg>
        </span>
      </button>

      {open && (
        <div
          ref={popRef}
          className="lux-cal-popover lux-time-popover"
          role="dialog"
          aria-label={ariaLabel}
        >
          <div className="lux-time-pop-head">
            <strong>Pilih Jam (WIB)</strong>
            <span className="lux-time-cur-pill">{value || '08:00'} WIB</span>
          </div>

          <div className="lux-time-section">
            <span className="lux-time-sec-label">Jam Ideal</span>
            <div className="lux-time-presets">
              {IDEAL_PRESETS.map((p) => (
                <button
                  key={p.time}
                  type="button"
                  className={`lux-time-preset ${value === p.time ? 'is-active' : ''}`}
                  onClick={() => selectTime(p.time)}
                >
                  <span>{p.label}</span>
                  <strong>{p.time}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="lux-time-divider" aria-hidden="true" />

          <div className="lux-time-section">
            <span className="lux-time-sec-label">Pilih Jam Lainnya (WIB)</span>
            <div className="lux-time-grid">
              {slots.map((t) => {
                const active = t === value;
                return (
                  <button
                    key={t}
                    type="button"
                    className={`lux-time-slot ${active ? 'is-selected' : ''}`}
                    onClick={() => selectTime(t)}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {error && (
        <p id={errId} className="field-err-msg" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
