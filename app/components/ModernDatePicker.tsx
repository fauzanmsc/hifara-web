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

const MONTHS_SHORT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const DAYS_SHORT_ID = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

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
  return `${String(p.d).padStart(2, '0')} ${MONTHS_SHORT_ID[p.m]} ${p.y}`;
}

function getTodayJakartaYmd(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
}

export default function ModernDatePicker({
  name,
  value,
  defaultValue = '',
  onChange,
  required = false,
  placeholder = 'Pilih tanggal…',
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
    const firstDayJs = new Date(viewYear, viewMonth, 1).getDay(); // 0=Sun..6=Sat
    const mondayIdx = (firstDayJs + 6) % 7; // 0=Mon..6=Sun
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const out: Array<{ ymd: string; day: number } | null> = [];
    for (let i = 0; i < mondayIdx; i++) out.push(null);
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
    <div className={`hfr-date-wrap ${open ? 'is-open' : ''}`} ref={wrapRef}>
      {/* Hidden input carries YYYY-MM-DD value for Server Actions + native required validation */}
      <input
        type="text"
        name={name}
        value={currentVal}
        required={required}
        readOnly
        tabIndex={-1}
        aria-hidden="true"
        className="hfr-date-hidden"
      />

      <button
        type="button"
        className={`hfr-date-trigger ${displayText ? 'has-value' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={ariaLabel || placeholder}
      >
        <span className="hfr-date-ico" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="3" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        </span>
        <span className="hfr-date-text">{displayText || placeholder}</span>
        <span className="hfr-date-chevron" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {open && (
        <div ref={popoverRef} className="hfr-date-popover" role="dialog" aria-label="Pilih tanggal">
          <div className="hfr-date-nav">
            <button
              type="button"
              className="hfr-date-nav-btn"
              onClick={() => stepMonth(-1)}
              aria-label="Bulan sebelumnya"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <div className="hfr-date-selects">
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                aria-label="Pilih bulan"
              >
                {MONTHS_ID.map((m, idx) => (
                  <option key={m} value={idx}>
                    {m}
                  </option>
                ))}
              </select>
              <select
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                aria-label="Pilih tahun"
              >
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              className="hfr-date-nav-btn"
              onClick={() => stepMonth(1)}
              aria-label="Bulan berikutnya"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="hfr-date-weekdays" aria-hidden="true">
            {DAYS_SHORT_ID.map((d) => (
              <span key={d} className={d === 'Min' ? 'is-sunday' : undefined}>
                {d}
              </span>
            ))}
          </div>

          <div className="hfr-date-grid">
            {cells.map((c, idx) =>
              c ? (
                <button
                  key={c.ymd}
                  type="button"
                  className={`hfr-date-cell ${idx % 7 === 6 ? 'is-sunday' : ''} ${
                    c.ymd === currentVal ? 'is-selected' : ''
                  } ${c.ymd === todayYmd ? 'is-today' : ''}`}
                  onClick={() => commit(c.ymd)}
                >
                  {c.day}
                </button>
              ) : (
                <span key={`empty-${idx}`} className="hfr-date-empty" />
              )
            )}
          </div>

          <div className="hfr-date-footer">
            <button type="button" className="hfr-date-chip" onClick={() => commit(todayYmd)}>
              Hari Ini
            </button>
            {quickPreset === 'sim' && (
              <>
                <button
                  type="button"
                  className="hfr-date-chip is-gold"
                  onClick={() => addYearsFromToday(1)}
                >
                  +1 Thn
                </button>
                <button
                  type="button"
                  className="hfr-date-chip is-gold"
                  onClick={() => addYearsFromToday(5)}
                >
                  +5 Thn
                </button>
              </>
            )}
            {!required && currentVal && (
              <button
                type="button"
                className="hfr-date-chip is-muted"
                onClick={() => commit('')}
              >
                Reset
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
