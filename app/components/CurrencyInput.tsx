'use client';
import { useEffect, useState } from 'react';

function formatDots(num: number): string {
  const safe = Math.max(0, Math.round(Number(num) || 0));
  if (!safe) return '0';
  return new Intl.NumberFormat('id-ID').format(safe);
}

function parseDigits(raw: string): number {
  const cleaned = raw.replace(/\D/g, '');
  if (!cleaned) return 0;
  return parseInt(cleaned, 10) || 0;
}

export default function CurrencyInput({
  name,
  value,
  defaultValue = 0,
  onValueChange,
  placeholder = '0',
  required = false,
  ariaLabel,
  className = '',
}: {
  name?: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (val: number) => void;
  placeholder?: string;
  required?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState<number>(() =>
    Math.max(0, Math.round(Number(isControlled ? value : defaultValue) || 0))
  );

  useEffect(() => {
    if (isControlled) {
      setInternal(Math.max(0, Math.round(Number(value) || 0)));
    }
  }, [isControlled, value]);

  const currentVal = isControlled ? Math.max(0, Math.round(Number(value) || 0)) : internal;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = parseDigits(e.target.value);
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  };

  const handleClear = () => {
    if (!isControlled) setInternal(0);
    onValueChange?.(0);
  };

  return (
    <div className={`rp-input-wrap ${currentVal > 0 ? 'has-value' : ''} ${className}`}>
      <span className="rp-input-prefix" aria-hidden="true">
        Rp
      </span>
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={currentVal > 0 ? formatDots(currentVal) : ''}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        aria-label={ariaLabel}
        className="rp-input-field"
      />
      {currentVal > 0 && (
        <button
          type="button"
          className="rp-input-clear"
          onClick={handleClear}
          aria-label="Kosongkan nominal"
          tabIndex={-1}
        >
          ×
        </button>
      )}
      {name && <input type="hidden" name={name} value={currentVal} />}
    </div>
  );
}
