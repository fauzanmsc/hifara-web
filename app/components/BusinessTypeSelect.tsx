'use client';

import { useEffect, useRef, useState } from 'react';
import type { R2RBusinessType } from '../../lib/r2r';

type BusinessOption = {
  value: R2RBusinessType;
  code: string;
  title: string;
  subtitle: string;
};

const OPTIONS: BusinessOption[] = [
  {
    value: 'CV',
    code: 'CV',
    title: 'CV',
    subtitle: 'Commanditaire Vennootschap',
  },
  {
    value: 'PT',
    code: 'PT',
    title: 'PT',
    subtitle: 'Perseroan Terbatas',
  },
  {
    value: 'Usaha Rental',
    code: 'RT',
    title: 'Usaha Rental / Travel',
    subtitle: 'Bisnis operasional rental & biro travel',
  },
  {
    value: 'Perorangan',
    code: 'PR',
    title: 'Perorangan',
    subtitle: 'Pemilik armada / pengelola mandiri',
  },
];

export default function BusinessTypeSelect({
  name = 'business_type',
  label = 'Bentuk Usaha',
  defaultValue = 'CV',
  required = true,
}: {
  name?: string;
  label?: string;
  defaultValue?: R2RBusinessType;
  required?: boolean;
}) {
  const [value, setValue] = useState<R2RBusinessType>(defaultValue || 'CV');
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

  const activeOpt = OPTIONS.find((o) => o.value === value) || OPTIONS[0];

  return (
    <div className={`lux-select-root ${open ? 'is-open' : ''}`} ref={rootRef}>
      <span className="lux-select-label">
        {label}
        {required && (
          <span className="req-star" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </span>
      <input type="hidden" name={name} value={value} />

      <button
        type="button"
        className={`lux-select-trigger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="lux-select-val">
          <span className="lux-select-code">{activeOpt.code}</span>
          <span className="lux-select-val-text">
            <strong>{activeOpt.title}</strong>
            <small>{activeOpt.subtitle}</small>
          </span>
        </span>
        <span className="lux-select-chev" aria-hidden="true">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {open && (
        <div
          ref={popRef}
          className="lux-select-popover"
          role="listbox"
          aria-label={label}
        >
          <div className="lux-select-pop-head">
            <span>Pilih Bentuk Usaha</span>
          </div>
          <div className="lux-select-list">
            {OPTIONS.map((opt) => {
              const selected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={`lux-select-item ${selected ? 'is-selected' : ''}`}
                  onClick={() => {
                    setValue(opt.value);
                    setOpen(false);
                  }}
                >
                  <span className="lux-select-code">{opt.code}</span>
                  <span className="lux-select-item-copy">
                    <strong>{opt.title}</strong>
                    <small>{opt.subtitle}</small>
                  </span>
                  <span className="lux-select-check" aria-hidden="true">
                    {selected ? (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
