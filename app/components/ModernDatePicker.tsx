'use client';
import { useEffect, useMemo, useRef, useState } from 'react';

const MONTHS_ID = [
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

const DAYS_SHORT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

function parseYmd(ymd: string): { y: number; m: number; d: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ymd || '').trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  if (mo < 0 || mo > 11 || d < 1 || d > 31) return null;
  return { y, m: mo, d };
}

function toYmd(y: number, m: number, d: number): string {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

function formatDisplayId(ymd: string): string {
  const p = parseYmd(ymd);
  if (!p) return '';
  return `${p.d} ${MONTHS_ID[p.m]} ${p.y}`;
}

function getTodayJakartaYmd(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
}

/**
 * Unified Luxury Date Picker matching the homepage LuxuryDatePicker style
 * (navy/gold obsidian popover, red Sunday column, crisp gold active cell,
 * plus optional year quick-jump for SIM/legal document expiry dates).
 */
export default function ModernDatePicker({
  name,
  value,
  defaultValue = '',
  onChange,
  required = false,
  placeholder = 'Pilih tanggal',
  quickPreset = 'default',
  ariaLabel,
}: {
  name: string;
  value?: string;
  defaultValue?: string;
  onChange?: (ymd: string) => void;
  required?: boolean;
  placeholder?: string;
  quickPreset?: 'default' | 'sim';
  ariaLabel?: string;
}) {
  const isControlled = value !== undefined;
  const [internalVal, setInternalVal] = useState(defaultValue);
  const currentVal = isControlled ? value : internalVal;

  const todayYmd = useMemo(() => getTodayJakartaYmd(), []);
  const todayParsed = useMemo(() => parseYmd(todayYmd) || { y: 2026, m: 0, d: 1 }, [todayYmd]);

  const initialView = parseYmd(currentVal) || todayParsed;
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(initialView.y);
  const [viewMonth, setViewMonth] = useState(initialView.m);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => {
        popoverRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    }
  }, [open]);

  useEffect(() => {
    const parsed = parseYmd(currentVal);
    if (parsed) {
      setViewYear(parsed.y);
      setViewMonth(parsed.m);
    }
  }, [currentVal]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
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

  function commit(nextYmd: string) {
    if (!isControlled) setInternalVal(nextYmd);
    onChange?.(nextYmd);
    setOpen(false);
  }

  function stepMonth(delta: number) {
    let m = viewMonth + delta;
    let y = viewYear;
    if (m < 0) {
      m = 11;
      y -= 1;
    } else if (m > 11) {
      m = 0;
      y += 1;
    }
    setViewMonth(m);
    setViewYear(y);
  }

  function addYearsFromToday(years: number) {
    const t = todayParsed;
    const maxDay = new Date(t.y + years, t.m + 1, 0).getDate();
    commit(toYmd(t.y + years, t.m, Math.min(t.d, maxDay)));
  }

  const cells = useMemo(() => {
    const firstDow = new Date(viewYear, viewMonth, 1).getDay(); // 0=Sun..6=Sat
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const out: Array<{ ymd: string; day: number } | null> = [];
    for (let i = 0; i < firstDow; i++) out.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      out.push({ ymd: toYmd(viewYear, viewMonth, d), day: d });
    }
    return out;
  }, [viewYear, viewMonth]);

  const yearOptions = useMemo(() => {
    const arr: number[] = [];
    const start = Math.min(todayParsed.y - 6, viewYear - 2);
    const end = Math.max(todayParsed.y + 12, viewYear + 5);
    for (let y = start; y <= end; y++) arr.push(y);
    return arr;
  }, [todayParsed.y, viewYear]);

  const displayText = formatDisplayId(currentVal);

  return (
    <div className="lux-date-root" ref={wrapRef}>
      <input
        type="text"
        name={name}
        value={currentVal}
        required={required}
        readOnly
        tabIndex={-1}
        aria-hidden="true"
        className="lux-date-hidden hfr-date-hidden"
      />

      <button
        type="button"
        className={`lux-date-trigger ${open ? 'is-open' : ''} ${displayText ? 'has-val' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={ariaLabel || placeholder}
      >
        <span className="lux-date-text">{displayText || placeholder}</span>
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
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        </span>
      </button>

      {open && (
        <div ref={popoverRef} className="lux-cal-popover" role="dialog" aria-label="Pilih tanggal">
          <div className="lux-cal-head">
            <button
              type="button"
              className="lux-cal-nav"
              onClick={() => stepMonth(-1)}
              aria-label="Bulan sebelumnya"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                shapeRendering="geometricPrecision"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            {quickPreset === 'sim' ? (
              <div className="lux-cal-head-selects">
                <select
                  aria-label="Bulan"
                  value={viewMonth}
                  onChange={(e) => setViewMonth(Number(e.target.value))}
                >
                  {MONTHS_ID.map((m, idx) => (
                    <option key={m} value={idx}>
                      {m}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Tahun"
                  value={viewYear}
                  onChange={(e) => setViewYear(Number(e.target.value))}
                >
                  {yearOptions.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <strong>
                {MONTHS_ID[viewMonth]} {viewYear}
              </strong>
            )}

            <button
              type="button"
              className="lux-cal-nav"
              onClick={() => stepMonth(1)}
              aria-label="Bulan berikutnya"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                shapeRendering="geometricPrecision"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="lux-cal-weekdays">
            {DAYS_SHORT_ID.map((d, idx) => (
              <span key={d} className={idx === 0 ? 'is-sunday' : undefined}>
                {d}
              </span>
            ))}
          </div>

          <div className="lux-cal-grid">
            {cells.map((cell, idx) => {
              if (!cell) return <span key={`empty-${idx}`} className="lux-cal-empty" />;
              const isSelected = cell.ymd === currentVal;
              const isToday = cell.ymd === todayYmd;
              const isSunday = idx % 7 === 0;
              return (
                <button
                  key={cell.ymd}
                  type="button"
                  className={`lux-cal-day ${isSunday ? 'is-sunday' : ''} ${
                    isSelected ? 'selected' : ''
                  } ${isToday ? 'today' : ''}`}
                  onClick={() => commit(cell.ymd)}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>

          <div className="lux-cal-foot">
            <button
              type="button"
              className="lux-cal-link"
              onClick={() => {
                if (!required) commit('');
                else setOpen(false);
              }}
            >
              {required ? 'Tutup' : 'Hapus'}
            </button>
            <div className="lux-cal-foot-right">
              {quickPreset === 'sim' ? (
                <>
                  <button
                    type="button"
                    className="lux-cal-link accent"
                    onClick={() => addYearsFromToday(1)}
                  >
                    +1 Thn
                  </button>
                  <button
                    type="button"
                    className="lux-cal-link accent"
                    onClick={() => addYearsFromToday(5)}
                  >
                    +5 Thn
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="lux-cal-link accent"
                  onClick={() => commit(todayYmd)}
                >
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
    </div>
  );
}
