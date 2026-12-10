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
  defaultValue = '',
  required = false,
  onValueChange,
}: {
  name: string;
  label: string;
  mode?: 'date' | 'datetime';
  defaultValue?: string;
  required?: boolean;
  onValueChange?: (val: string) => void;
}) {
  const withTime = mode === 'datetime';
  const [value, setValue] = useState(defaultValue || '');
  const [open, setOpen] = useState(false);

  const today = useMemo(() => new Date(), []);
  const parsed = useMemo(() => parseVal(value, withTime), [value, withTime]);

  const [viewYear, setViewYear] = useState(parsed?.year ?? today.getFullYear());
  const [viewMonth, setViewMonth] = useState(parsed?.month ?? today.getMonth());
  const [hour, setHour] = useState(parsed?.hour ?? 9);
  const [minute, setMinute] = useState(parsed?.minute ?? 0);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const hiddenRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setValue(defaultValue || '');
  }, [defaultValue]);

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
    setValue(nextVal);
    onValueChange?.(nextVal);
    requestAnimationFrame(() => {
      if (hiddenRef.current) {
        hiddenRef.current.dispatchEvent(new Event('input', { bubbles: true }));
        hiddenRef.current.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  }

  function pickDay(day: number) {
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
    ? `${pad2(parsed.day)} ${MONTHS_SHORT[parsed.month]} ${parsed.year}${
        withTime ? ` · ${pad2(parsed.hour)}:${pad2(parsed.minute)} WIB` : ''
      }`
    : withTime
    ? 'Pilih tanggal & jam'
    : 'Pilih tanggal';

  return (
    <div className="lux-date-root" ref={rootRef}>
      <span className="lux-date-label">{label}</span>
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
        type="button"
        className={`lux-date-trigger ${open ? 'is-open' : ''} ${parsed ? 'has-val' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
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
              ‹
            </button>
            <strong>
              {MONTHS[viewMonth]} {viewYear}
            </strong>
            <button type="button" className="lux-cal-nav" onClick={nextMonth} aria-label="Bulan berikutnya">
              ›
            </button>
          </div>

          <div className="lux-cal-weekdays">
            {DAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>

          <div className="lux-cal-grid">
            {cells.map((d, i) => {
              if (!d) return <span key={`e-${i}`} className="lux-cal-empty" />;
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
                  className={`lux-cal-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
                  onClick={() => pickDay(d)}
                >
                  {d}
                </button>
              );
            })}
          </div>

          {withTime && (
            <div className="lux-cal-time">
              <span>Jam (WIB · Waktu Pas)</span>
              <div className="lux-time-selects">
                <select
                  aria-label="Jam"
                  value={hour}
                  onChange={(e) => updateTime(Number(e.target.value), 0)}
                  style={{ width: 112 }}
                >
                  {Array.from({ length: 24 }, (_, h) => (
                    <option key={h} value={h}>
                      {pad2(h)}:00 WIB
                    </option>
                  ))}
                </select>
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
              <button type="button" className="lux-cal-link accent" onClick={pickToday}>
                Hari Ini
              </button>
              <button type="button" className="lux-cal-done" onClick={() => setOpen(false)}>
                Selesai
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
