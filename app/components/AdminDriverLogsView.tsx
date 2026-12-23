'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import type {
  DriverRecord,
  DriverWageRecord,
  FuelExpenseRecord,
} from '../../lib/ops-types';
import { formatInvoiceDateShort, formatInvoiceRp } from '../../lib/invoice';

type TimelineLog = {
  id: string;
  date: string;
  type: 'trip' | 'bbm';
  driverName: string;
  vehicleName: string;
  headline: string;
  detail: string;
  bookingCode: string;
  amount: number;
  statusLabel: string;
  statusTone: 'is-paid' | 'is-unpaid';
};

export default function AdminDriverLogsView({
  drivers,
  wages,
  fuelExpenses,
}: {
  drivers: DriverRecord[];
  wages: DriverWageRecord[];
  fuelExpenses: FuelExpenseRecord[];
}) {
  const [typeFilter, setTypeFilter] = useState<'all' | 'trip' | 'bbm'>('all');
  const [driverFilter, setDriverFilter] = useState('all');
  const [query, setQuery] = useState('');

  const driverNames = useMemo(() => {
    const s = new Set<string>();
    drivers.forEach((d) => d.fullName && s.add(d.fullName));
    wages.forEach((w) => w.driverName && s.add(w.driverName));
    fuelExpenses.forEach((f) => f.driverName && s.add(f.driverName));
    return Array.from(s).sort();
  }, [drivers, wages, fuelExpenses]);

  const allLogs = useMemo<TimelineLog[]>(() => {
    const list: TimelineLog[] = [];
    for (const w of wages) {
      list.push({
        id: `trip-${w.id}`,
        date: w.startDate,
        type: 'trip',
        driverName: w.driverName,
        vehicleName: w.vehicleName,
        headline: `Bertugas membawa ${w.vehicleName} selama ${w.days} hari`,
        detail: `Periode ${formatInvoiceDateShort(w.startDate)} – ${formatInvoiceDateShort(w.endDate)}${
          w.notes ? ` · ${w.notes}` : ''
        }`,
        bookingCode: w.bookingCode,
        amount: w.totalAmount,
        statusLabel: w.paymentStatus === 'sudah_dibayar' ? 'Upah Dibayar' : 'Upah Tertunda',
        statusTone: w.paymentStatus === 'sudah_dibayar' ? 'is-paid' : 'is-unpaid',
      });
    }
    for (const f of fuelExpenses) {
      list.push({
        id: `bbm-${f.id}`,
        date: f.date,
        type: 'bbm',
        driverName: f.driverName,
        vehicleName: f.vehicleName,
        headline: `Menerima dana operasional BBM (${f.vehicleName})`,
        detail: f.notes || 'Dana BBM operasional perjalanan',
        bookingCode: f.bookingCode,
        amount: f.amount,
        statusLabel: f.completionStatus === 'selesai' ? 'Nota SPBU Selesai' : 'Menunggu Nota SPBU',
        statusTone: f.completionStatus === 'selesai' ? 'is-paid' : 'is-unpaid',
      });
    }
    return list.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }, [wages, fuelExpenses]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allLogs.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (driverFilter !== 'all' && item.driverName !== driverFilter) return false;
      if (!q) return true;
      return `${item.driverName} ${item.vehicleName} ${item.headline} ${item.detail} ${item.bookingCode}`
        .toLowerCase()
        .includes(q);
    });
  }, [allLogs, typeFilter, driverFilter, query]);

  const groupedByDate = useMemo(() => {
    const map = new Map<string, TimelineLog[]>();
    for (const log of filtered) {
      const k = log.date || 'Tanpa Tanggal';
      const arr = map.get(k) || [];
      arr.push(log);
      map.set(k, arr);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const activeDriverCount = useMemo(
    () => new Set(allLogs.map((l) => l.driverName)).size,
    [allLogs]
  );
  const totalDutyDays = useMemo(
    () => wages.reduce((s, w) => s + Math.max(1, w.days), 0),
    [wages]
  );

  return (
    <div className="crud-manager inv-board-root">
      {/* 4 TIMELINE ACTIVITY KPIs */}
      <div className="inv-kpi-grid">
        <div className="inv-kpi-card is-gold">
          <div className="inv-kpi-ico is-gold" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Total Aktivitas</span>
            <strong className="inv-kpi-val is-gold">{allLogs.length}</strong>
            <span className="inv-kpi-sub">Log penugasan &amp; BBM</span>
          </div>
        </div>

        <div className="inv-kpi-card is-sky">
          <div className="inv-kpi-ico is-sky" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
              <circle cx="7.5" cy="17.5" r="1.5" />
              <circle cx="16.5" cy="17.5" r="1.5" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Penugasan Trip</span>
            <strong className="inv-kpi-val is-sky">{wages.length}</strong>
            <span className="inv-kpi-sub">Total {totalDutyDays} hari operasional</span>
          </div>
        </div>

        <div className="inv-kpi-card is-emerald">
          <div className="inv-kpi-ico is-emerald" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 22V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" />
              <path d="M14 13h2a2 2 0 0 1 2 2v3a2 2 0 0 0 4 0v-7l-3-3" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Aktivitas BBM</span>
            <strong className="inv-kpi-val is-emerald">{fuelExpenses.length}</strong>
            <span className="inv-kpi-sub">Pengisian &amp; nota SPBU</span>
          </div>
        </div>

        <div className="inv-kpi-card is-wallet">
          <div className="inv-kpi-ico is-wallet" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Driver Bertugas</span>
            <strong className="inv-kpi-val is-emerald">{activeDriverCount}</strong>
            <span className="inv-kpi-sub">Dari {drivers.length} driver terdaftar</span>
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="crud-toolbar card">
        <div className="crud-toolbar-top">
          <div className="crud-tab-pills" role="tablist" aria-label="Filter tipe aktivitas driver">
            {[
              { key: 'all', label: 'Semua Log', count: allLogs.length },
              { key: 'trip', label: 'Penugasan Trip', count: wages.length },
              { key: 'bbm', label: 'Pengeluaran BBM', count: fuelExpenses.length },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={typeFilter === t.key}
                className={`crud-tab-btn ${typeFilter === t.key ? 'active' : ''}`}
                onClick={() => setTypeFilter(t.key as typeof typeFilter)}
              >
                <span>{t.label}</span>
                <span className="inv-tab-count">{t.count}</span>
              </button>
            ))}
          </div>

          <div className="crud-toolbar-right">
            <select
              value={driverFilter}
              onChange={(e) => setDriverFilter(e.target.value)}
              className="ops-filter-select"
              aria-label="Filter nama driver"
            >
              <option value="all">Semua Driver</option>
              {driverNames.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>

            <div className="crud-search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari aktivitas, unit, kode..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* VERTICAL DATE-GROUPED TIMELINE FEED */}
      {groupedByDate.length > 0 ? (
        <div className="drv-timeline-root">
          {groupedByDate.map(([dateKey, items]) => (
            <section className="drv-timeline-group" key={dateKey}>
              <div className="drv-timeline-date-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                <span>{formatInvoiceDateShort(dateKey)}</span>
                <small>({items.length} aktivitas)</small>
              </div>

              <div className="drv-timeline-items">
                {items.map((item) => (
                  <div className={`drv-timeline-card is-${item.type}`} key={item.id}>
                    <span className={`drv-timeline-node is-${item.type}`} aria-hidden="true" />
                    <div className="drv-timeline-body">
                      <div className="drv-timeline-head">
                        <div className="drv-timeline-badges">
                          <span className={`drv-type-badge is-${item.type}`}>
                            {item.type === 'trip' ? 'Penugasan Trip' : 'Operasional BBM'}
                          </span>
                          <strong className="drv-timeline-driver">{item.driverName}</strong>
                          {item.bookingCode && (
                            <span className="inv-date-chip">{item.bookingCode}</span>
                          )}
                        </div>
                        <span className={`inv-pay-pill ${item.statusTone}`}>
                          <span className="inv-pay-dot" aria-hidden="true" />
                          {item.statusLabel}
                        </span>
                      </div>
                      <div className="drv-timeline-headline">{item.headline}</div>
                      <div className="drv-timeline-foot">
                        <span className="drv-timeline-detail">{item.detail}</span>
                        <strong className="drv-timeline-amount">
                          {formatInvoiceRp(item.amount)}
                        </strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="blank inv-empty-state">
          <span>
            Belum ada log aktivitas driver. Catat penugasan di{' '}
            <Link href="/admin/upah-driver" style={{ color: '#f0cf70', fontWeight: 700 }}>
              Upah Driver
            </Link>{' '}
            atau dana BBM di{' '}
            <Link href="/admin/kelola-bbm" style={{ color: '#f0cf70', fontWeight: 700 }}>
              Kelola BBM
            </Link>
            .
          </span>
        </div>
      )}
    </div>
  );
}
