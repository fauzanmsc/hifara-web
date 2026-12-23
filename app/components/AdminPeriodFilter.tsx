'use client';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import ModernDatePicker from './ModernDatePicker';

type Mode = 'all' | 'month' | 'range';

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

function formatDateId(ymd: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return ymd;
  const [y, m, d] = ymd.split('-').map(Number);
  return `${d} ${MONTHS_ID[(m - 1) % 12]?.slice(0, 3) || m} ${y}`;
}

function formatMonthId(ym: string) {
  if (!/^\d{4}-\d{2}$/.test(ym)) return ym;
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS_ID[(m - 1) % 12] || m} ${y}`;
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

function toYmd(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export default function AdminPeriodFilter({
  basePath = '/admin',
  activeMonth = '',
  activeFrom = '',
  activeTo = '',
  totalMatched = 0,
}: {
  basePath?: string;
  activeMonth?: string;
  activeFrom?: string;
  activeTo?: string;
  totalMatched?: number;
}) {
  const router = useRouter();

  const initialMode: Mode = activeMonth
    ? 'month'
    : activeFrom || activeTo
    ? 'range'
    : 'all';

  const [mode, setMode] = useState<Mode>(initialMode);

  const now = useMemo(() => new Date(), []);
  const currentYm = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}`;
  const prevMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevYm = `${prevMonthDate.getFullYear()}-${pad2(prevMonthDate.getMonth() + 1)}`;

  const [monthVal, setMonthVal] = useState(activeMonth || currentYm);
  const [fromVal, setFromVal] = useState(activeFrom);
  const [toVal, setToVal] = useState(activeTo);

  const monthOptions = useMemo(() => {
    const list: { value: string; label: string }[] = [];
    for (let i = 0; i < 18; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const val = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
      list.push({ value: val, label: formatMonthId(val) });
    }
    if (activeMonth && !list.some((x) => x.value === activeMonth)) {
      list.unshift({ value: activeMonth, label: formatMonthId(activeMonth) });
    }
    return list;
  }, [now, activeMonth]);

  function applyAll() {
    setMode('all');
    router.push(basePath);
  }

  function applyMonth(ym: string) {
    setMode('month');
    setMonthVal(ym);
    router.push(`${basePath}?month=${encodeURIComponent(ym)}`);
  }

  function applyRange(from: string, to: string) {
    setMode('range');
    setFromVal(from);
    setToVal(to);
    const params = new URLSearchParams();
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    const qs = params.toString();
    router.push(qs ? `${basePath}?${qs}` : basePath);
  }

  function applyQuickDays(days: number) {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - (days - 1));
    applyRange(toYmd(start), toYmd(end));
  }

  const activeBadge = activeMonth
    ? `Bulan: ${formatMonthId(activeMonth)}`
    : activeFrom || activeTo
    ? `Periode: ${activeFrom ? formatDateId(activeFrom) : 'Awal'} – ${activeTo ? formatDateId(activeTo) : 'Sekarang'}`
    : 'Semua Periode';

  const isFiltered = Boolean(activeMonth || activeFrom || activeTo);

  return (
    <div className="dash-period-bar card">
      <div className="dash-period-top">
        <div className="dash-period-modes" role="tablist" aria-label="Mode filter periode dashboard">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'all'}
            className={`crud-tab-btn ${mode === 'all' ? 'active' : ''}`}
            onClick={applyAll}
          >
            Semua Data
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'month'}
            className={`crud-tab-btn ${mode === 'month' ? 'active' : ''}`}
            onClick={() => {
              setMode('month');
              if (!activeMonth) applyMonth(monthVal || currentYm);
            }}
          >
            Pilih Bulan
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'range'}
            className={`crud-tab-btn ${mode === 'range' ? 'active' : ''}`}
            onClick={() => setMode('range')}
          >
            Rentang Periode
          </button>
        </div>

        <div className="dash-period-status">
          <span className="rule-chip">
            ✦ {activeBadge} · {totalMatched} Order
          </span>
          {isFiltered && (
            <button type="button" className="btn light btn-sm" onClick={applyAll}>
              Reset
            </button>
          )}
        </div>
      </div>

      {mode === 'month' && (
        <div className="dash-period-controls">
          <div className="dash-period-chips">
            <button
              type="button"
              className={`cms-quick-chip ${activeMonth === currentYm ? 'is-picked' : ''}`}
              onClick={() => applyMonth(currentYm)}
            >
              Bulan Ini ({formatMonthId(currentYm)})
            </button>
            <button
              type="button"
              className={`cms-quick-chip ${activeMonth === prevYm ? 'is-picked' : ''}`}
              onClick={() => applyMonth(prevYm)}
            >
              Bulan Lalu ({formatMonthId(prevYm)})
            </button>
          </div>

          <div className="dash-period-inputs">
            <select
              aria-label="Pilih bulan cepat"
              className="dash-period-select"
              value={monthVal}
              onChange={(e) => applyMonth(e.target.value)}
            >
              {monthOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {mode === 'range' && (
        <form
          className="dash-period-controls"
          onSubmit={(e) => {
            e.preventDefault();
            applyRange(fromVal, toVal);
          }}
        >
          <div className="dash-period-chips">
            <button type="button" className="cms-quick-chip" onClick={() => applyQuickDays(7)}>
              7 Hari Terakhir
            </button>
            <button type="button" className="cms-quick-chip" onClick={() => applyQuickDays(30)}>
              30 Hari Terakhir
            </button>
            <button
              type="button"
              className="cms-quick-chip"
              onClick={() => applyRange(`${now.getFullYear()}-01-01`, toYmd(now))}
            >
              Tahun {now.getFullYear()}
            </button>
          </div>

          <div className="dash-period-inputs">
            <div className="dash-inline-date">
              <span>Dari</span>
              <div className="dash-period-date-box">
                <ModernDatePicker
                  name="period_from"
                  value={fromVal}
                  onChange={setFromVal}
                  placeholder="Pilih mulai…"
                  ariaLabel="Tanggal mulai periode"
                />
              </div>
            </div>
            <div className="dash-inline-date">
              <span>Sampai</span>
              <div className="dash-period-date-box">
                <ModernDatePicker
                  name="period_to"
                  value={toVal}
                  onChange={setToVal}
                  placeholder="Pilih akhir…"
                  ariaLabel="Tanggal akhir periode"
                />
              </div>
            </div>
            <button type="submit" className="btn gold btn-sm">
              Terapkan Periode
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
