'use client';
import { useEffect, useMemo, useRef, useState } from 'react';

const MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

const pad2 = (n: number) => String(n).padStart(2, '0');

function parseVal(v: string, withTime: boolean) {
  if (!v) return null;
  const m = v.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
  if (!m) return null;
  return {
    year: Number(m[1]),
    month: Number(m[2]) - 1,
    day: Number(m[3]),
    hour: withTime ? Number(m[4] ?? 9) : 0,
    minute: withTime ? Number(m[5] ?? 0) : 0,
  };
}

function formatIso(y: number, m: number, d: number, h: number, min: number, withTime: boolean) {
  const base = `${y}-${pad2(m + 1)}-${pad2(d)}`;
  return withTime ? `${base}T${pad2(h)}:${pad2(min)}` : base;
}

export default function LuxuryDatePicker({
  name,
  label,
  mode = 'datetime',
  value: controlledValue,
  defaultValue = '',
  minDate = '',
  required = false,
  showRequiredStar = false,
  error = '',
  buttonId,
  buttonRef,
  onValueChange,
}: {
  name: string;
  label: string;
  mode?: 'date' | 'datetime';
  value?: string;
  defaultValue?: string;
  minDate?: string;
  required?: boolean;
  showRequiredStar?: boolean;
  error?: string;
  buttonId?: string;
  buttonRef?: React.Ref<HTMLButtonElement>;
  onValueChange?: (val: string) => void;
}) {
  const withTime = mode === 'datetime';
  const [innerValue, setInnerValue] = useState(controlledValue ?? defaultValue ?? '');
  const value = controlledValue !== undefined ? controlledValue : innerValue;
  const [open, setOpen] = useState(false);

  const today = useMemo(() => new Date(), []);
  const todayYmd = `${today.getFullYear()}-${pad2(today.getMonth() + 1)}-${pad2(today.getDate())}`;
  const parsed = useMemo(() => parseVal(value, withTime), [value, withTime]);

  const [viewYear, setViewYear] = useState(parsed?.year ?? today.getFullYear());
  const [viewMonth, setViewMonth] = useState(parsed?.month ?? today.getMonth());
  const [hour, setHour] = useState(parsed?.hour ?? 9);
  const [minute, setMinute] = useState(parsed?.minute ?? 0);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const hiddenRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (controlledValue === undefined) {
      setInnerValue(defaultValue || '');
    }
  }, [defaultValue, controlledValue]);

  useEffect(() => {
    if (parsed) {
      setViewYear(parsed.year);
      setViewMonth(parsed.month);
      setHour(parsed.hour);
      setMinute(parsed.minute);
    }
  }, [parsed]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function commitValue(nextVal: string) {
    if (controlledValue === undefined) setInnerValue(nextVal);
    onValueChange?.(nextVal);
    requestAnimationFrame(() => {
      if (hiddenRef.current) {
        hiddenRef.current.dispatchEvent(new Event('input', { bubbles: true }));
        hiddenRef.current.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  }

  function isDisabledDay(y: number, m: number, d: number) {
    if (!minDate) return false;
    const ymd = `${y}-${pad2(m + 1)}-${pad2(d)}`;
    return ymd < minDate;
  }

  function pickDay(day: number) {
    if (isDisabledDay(viewYear, viewMonth, day)) return;
    const iso = formatIso(viewYear, viewMonth, day, hour, minute, withTime);
    commitValue(iso);
    if (!withTime) setOpen(false);
  }

  function updateTime(nextH: number, nextM: number) {
    setHour(nextH);
    setMinute(nextM);
    const baseY = parsed?.year ?? viewYear;
    const baseM = parsed?.month ?? viewMonth;
    const baseD = parsed?.day ?? today.getDate();
    commitValue(formatIso(baseY, baseM, baseD, nextH, nextM, true));
  }

  function prevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  function pickToday() {
    if (minDate && todayYmd < minDate) return;
    const y = today.getFullYear();
    const m = today.getMonth();
    const d = today.getDate();
    setViewYear(y);
    setViewMonth(m);
    commitValue(formatIso(y, m, d, hour, minute, withTime));
    if (!withTime) setOpen(false);
  }

  const cells = useMemo(() => {
    const firstDow = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const arr: (number | null)[] = [];
    for (let i = 0; i < firstDow; i++) arr.push(null);
    for (let d = 1; d <= daysInMonth; d++) arr.push(d);
    return arr;
  }, [viewYear, viewMonth]);

  const displayLabel = parsed
    ? `${parsed.day} ${MONTHS[parsed.month] || MONTHS_SHORT[parsed.month]} ${parsed.year}${
        withTime ? ` · ${pad2(parsed.hour)}:${pad2(parsed.minute)} WIB` : ''
      }`
    : withTime
    ? 'Pilih tanggal & jam'
    : 'Pilih tanggal';

  const errId = buttonId ? `${buttonId}-error` : undefined;
  const canPickToday = !minDate || todayYmd >= minDate;

  return (
    <div className={`lux-date-root ${error ? 'has-error' : ''}`} ref={rootRef}>
      <span className="lux-date-label">
        {label}
        {(showRequiredStar || required) && (
          <span className="req-star" aria-hidden="true">
            *
          </span>
        )}
      </span>
      <input
        ref={hiddenRef}
        type="text"
        name={name}
        value={value}
        onChange={() => {}}
        required={required}
        tabIndex={-1}
        aria-hidden="true"
        className="lux-date-hidden"
      />

      <button
        ref={buttonRef}
        id={buttonId}
        type="button"
        className={`lux-date-trigger ${open ? 'is-open' : ''} ${parsed ? 'has-val' : ''} ${
          error ? 'is-invalid' : ''
        }`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-invalid={Boolean(error)}
        aria-describedby={error && errId ? errId : undefined}
      >
        <span className="lux-date-text">{displayLabel}</span>
        <span className="lux-date-ico" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        </span>
      </button>

      {open && (
        <div className="lux-cal-popover" role="dialog" aria-label={`Pilih ${label}`}>
          <div className="lux-cal-head">
            <button type="button" className="lux-cal-nav" onClick={prevMonth} aria-label="Bulan sebelumnya">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <strong>
              {MONTHS[viewMonth]} {viewYear}
            </strong>
            <button type="button" className="lux-cal-nav" onClick={nextMonth} aria-label="Bulan berikutnya">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="lux-cal-weekdays">
            {DAYS.map((d, idx) => (
              <span key={d} className={idx === 0 ? 'is-sunday' : undefined}>
                {d}
              </span>
            ))}
          </div>

          <div className="lux-cal-grid">
            {cells.map((d, i) => {
              if (!d) return <span key={`e-${i}`} className="lux-cal-empty" />;
              const disabled = isDisabledDay(viewYear, viewMonth, d);
              const isSunday = i % 7 === 0;
              const isSelected =
                parsed && parsed.year === viewYear && parsed.month === viewMonth && parsed.day === d;
              const isToday =
                today.getFullYear() === viewYear &&
                today.getMonth() === viewMonth &&
                today.getDate() === d;
              return (
                <button
                  key={d}
                  type="button"
                  disabled={disabled}
                  className={`lux-cal-day ${isSunday ? 'is-sunday' : ''} ${isSelected ? 'selected' : ''} ${
                    isToday ? 'today' : ''
                  } ${disabled ? 'disabled' : ''}`}
                  onClick={() => pickDay(d)}
                >
                  {d}
                </button>
              );
            })}
          </div>

          {withTime && (
            <div className="lux-cal-time-panel">
              <div className="lux-time-section">
                <span className="lux-time-sec-label">Jam Ideal (WIB)</span>
                <div className="lux-time-presets">
                  {[
                    { label: 'Pagi', h: 7 },
                    { label: 'Siang', h: 12 },
                    { label: 'Sore', h: 16 },
                    { label: 'Malam', h: 20 },
                  ].map((p) => (
                    <button
                      key={p.h}
                      type="button"
                      className={`lux-time-preset ${hour === p.h ? 'is-active' : ''}`}
                      onClick={() => updateTime(p.h, 0)}
                    >
                      <span>{p.label}</span>
                      <strong>{pad2(p.h)}:00</strong>
                    </button>
                  ))}
                </div>
              </div>
              <div className="lux-time-divider" aria-hidden="true" />
              <div className="lux-time-section">
                <span className="lux-time-sec-label">Pilih Jam Lainnya (WIB)</span>
                <div className="lux-time-grid is-compact">
                  {Array.from({ length: 19 }, (_, idx) => idx + 5).map((h) => (
                    <button
                      key={h}
                      type="button"
                      className={`lux-time-slot ${hour === h ? 'is-selected' : ''}`}
                      onClick={() => updateTime(h, 0)}
                    >
                      {pad2(h)}:00
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="lux-cal-foot">
            <button
              type="button"
              className="lux-cal-link"
              onClick={() => {
                commitValue('');
                setOpen(false);
              }}
            >
              Hapus
            </button>
            <div className="lux-cal-foot-right">
              {canPickToday && (
                <button type="button" className="lux-cal-link accent" onClick={pickToday}>
                  Hari Ini
                </button>
              )}
              <button type="button" className="lux-cal-done" onClick={() => setOpen(false)}>
                Selesai
              </button>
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
