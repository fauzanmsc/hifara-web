'use client';
import Link from 'next/link';
import { formatInvoiceRp } from '../../lib/invoice';

export type BookingAnalyticsProps = {
  avgOrderValue: number;
  closingRatePct: number;
  repeatCustomerCount: number;
  uniqueCustomerCount: number;
  totalOrders: number;
  dayOfWeekStats: Array<{ day: string; count: number }>;
  topVehicles: Array<{ name: string; orders: number; revenue: number; sharePct: number }>;
  topDrivers: Array<{
    name: string;
    trips: number;
    totalDays: number;
    totalWages: number;
    simActive: boolean;
  }>;
  rentalTypeMix: Array<{ label: string; count: number; pct: number }>;
  topDestinations: Array<{ name: string; count: number }>;
  topCustomers: Array<{ name: string; orders: number; totalSpent: number }>;
  financialPulse: {
    totalIncome: number;
    totalExpense: number;
    netProfit: number;
    marginPct: number;
    pendingFuelCount: number;
    simWarningCount: number;
  };
};

export default function AdminBookingAnalytics(props: BookingAnalyticsProps) {
  const maxDayCount = Math.max(1, ...props.dayOfWeekStats.map((d) => d.count));
  const peakDay = [...props.dayOfWeekStats].sort((a, b) => b.count - a.count)[0];
  const topUnit = props.topVehicles[0];
  const topDriver = props.topDrivers[0];
  const repeatRate =
    props.uniqueCustomerCount > 0
      ? Math.round((props.repeatCustomerCount / props.uniqueCustomerCount) * 100)
      : 0;

  const mixColors = ['#f0cf70', '#38bdf8', '#34d399', '#a78bfa'];

  return (
    <div className="crud-manager inv-board-root">
      {/* 4 EXECUTIVE BEHAVIOR KPI CARDS */}
      <div className="inv-kpi-grid">
        <div className="inv-kpi-card is-gold">
          <div className="inv-kpi-ico is-gold" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Rata-rata Nilai Order</span>
            <strong className="inv-kpi-val is-gold">{formatInvoiceRp(props.avgOrderValue)}</strong>
            <span className="inv-kpi-sub">Average Order Value ({props.totalOrders} order)</span>
          </div>
        </div>

        <div className="inv-kpi-card is-emerald">
          <div className="inv-kpi-ico is-emerald" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Closing Rate Order</span>
            <strong className="inv-kpi-val is-emerald">{props.closingRatePct}%</strong>
            <span className="inv-kpi-sub">Terkonfirmasi &amp; selesai</span>
          </div>
        </div>

        <div className="inv-kpi-card is-sky">
          <div className="inv-kpi-ico is-sky" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="17 1 21 5 17 9" />
              <path d="M3 11V9a4 4 0 0 1 4-4h14" />
              <polyline points="7 23 3 19 7 15" />
              <path d="M21 13v2a4 4 0 0 1-4 4H3" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Repeat Customer</span>
            <strong className="inv-kpi-val is-sky">{repeatRate}%</strong>
            <span className="inv-kpi-sub">
              {props.repeatCustomerCount} dari {props.uniqueCustomerCount} pelanggan
            </span>
          </div>
        </div>

        <div className="inv-kpi-card is-wallet">
          <div className="inv-kpi-ico is-wallet" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
          </div>
          <div className="inv-kpi-body">
            <span className="inv-kpi-label">Margin Laba Bersih</span>
            <strong className="inv-kpi-val is-emerald">{props.financialPulse.marginPct}%</strong>
            <span className="inv-kpi-sub">
              Laba {formatInvoiceRp(props.financialPulse.netProfit)}
            </span>
          </div>
        </div>
      </div>

      {/* ROW 1: CUSTOMER BEHAVIOR — UNIT TERLARIS + POLA HARI PEMESANAN */}
      <div className="ba-grid-2">
        <section className="dash-card">
          <div className="dash-card-head">
            <div>
              <h3>Unit Kendaraan Terlaris</h3>
              <small>Permintaan pelanggan &amp; estimasi omzet per tipe armada</small>
            </div>
            <Link href="/admin/armada" className="dash-mini-link">
              Kelola Unit →
            </Link>
          </div>

          {props.topVehicles.length > 0 ? (
            <div className="analytics-rank-list">
              {props.topVehicles.map((u, idx) => (
                <div className="analytics-rank-item" key={u.name}>
                  <div className="analytics-rank-head">
                    <span className="analytics-rank-badge">#{idx + 1}</span>
                    <strong className="analytics-rank-name">{u.name}</strong>
                    <span className="analytics-rank-stat">
                      {u.orders} order · <strong>{u.sharePct}%</strong>
                    </span>
                  </div>
                  <div className="inv-progress-track">
                    <div
                      className="inv-progress-fill is-unpaid"
                      style={{ width: `${Math.max(8, u.sharePct)}%` }}
                    />
                  </div>
                  {u.revenue > 0 && (
                    <small className="analytics-rank-sub">
                      Estimasi omzet: {formatInvoiceRp(u.revenue)}
                    </small>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="muted" style={{ margin: 0 }}>
              Belum ada data permintaan unit pada periode ini.
            </p>
          )}
        </section>

        <section className="dash-card">
          <div className="dash-card-head">
            <div>
              <h3>Pola Hari Pemesanan Pelanggan</h3>
              <small>
                {peakDay && peakDay.count > 0
                  ? `Puncak pemesanan jatuh pada hari ${peakDay.day} (${peakDay.count} order)`
                  : 'Distribusi perilaku hari pemesanan (Senin – Minggu)'}
              </small>
            </div>
          </div>

          <div className="ba-dow-chart">
            {props.dayOfWeekStats.map((d) => {
              const hPct = d.count > 0 ? Math.max(16, Math.round((d.count / maxDayCount) * 100)) : 6;
              const isPeak = peakDay && d.day === peakDay.day && d.count > 0;
              return (
                <div className={`ba-dow-col ${isPeak ? 'is-peak' : ''}`} key={d.day}>
                  <span className="ba-dow-val">{d.count}</span>
                  <div className="ba-dow-track">
                    <div className="ba-dow-fill" style={{ height: `${hPct}%` }} />
                  </div>
                  <span className="ba-dow-lbl">{d.day}</span>
                </div>
              );
            })}
          </div>

          {/* Segmen Kebutuhan Pelanggan (Stacked Proportion Bar) */}
          <div className="analytics-sub-block" style={{ marginTop: 18 }}>
            <span className="analytics-sub-title">Segmen Kebutuhan Pelanggan</span>
            {props.rentalTypeMix.length > 0 ? (
              <>
                <div className="ba-seg-bar" role="img" aria-label="Proporsi segmen kebutuhan sewa">
                  {props.rentalTypeMix.map((m, idx) => (
                    <div
                      key={m.label}
                      style={{
                        width: `${Math.max(6, m.pct)}%`,
                        background: mixColors[idx % mixColors.length],
                      }}
                      title={`${m.label}: ${m.count} (${m.pct}%)`}
                    />
                  ))}
                </div>
                <div className="analytics-chip-row">
                  {props.rentalTypeMix.map((m, idx) => (
                    <span className="analytics-metric-chip" key={m.label}>
                      <i
                        className="ba-dot"
                        style={{ background: mixColors[idx % mixColors.length] }}
                      />
                      {m.label}: <strong>{m.count}</strong> ({m.pct}%)
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <small className="muted">Belum ada data segmen kebutuhan.</small>
            )}
          </div>
        </section>
      </div>

      {/* ROW 2: BUSINESS BEHAVIOR — DRIVER LEADERBOARD + TOP CUSTOMERS + DESTINASI & REKOMENDASI */}
      <div className="analytics-decision-grid">
        {/* Driver Paling Sering Ditugaskan */}
        <section className="dash-card">
          <div className="dash-card-head">
            <div>
              <h3>Driver Paling Sering Ditugaskan</h3>
              <small>Utilisasi kru, total hari kerja &amp; upah</small>
            </div>
            <Link href="/admin/upah-driver" className="dash-mini-link">
              Upah Driver →
            </Link>
          </div>

          {props.topDrivers.length > 0 ? (
            <div className="analytics-rank-list">
              {props.topDrivers.map((d, idx) => {
                const maxTrips = Math.max(1, props.topDrivers[0]?.trips || 1);
                const barPct = Math.max(12, Math.round((d.trips / maxTrips) * 100));
                return (
                  <div className="analytics-rank-item" key={d.name}>
                    <div className="analytics-rank-head">
                      <span className="analytics-rank-badge is-sky">#{idx + 1}</span>
                      <strong className="analytics-rank-name">{d.name}</strong>
                      <span className="analytics-rank-stat">
                        <strong>{d.trips} trip</strong> · {d.totalDays} hr
                      </span>
                    </div>
                    <div className="inv-progress-track">
                      <div className="inv-progress-fill is-dp" style={{ width: `${barPct}%` }} />
                    </div>
                    <small className="analytics-rank-sub">
                      Upah {formatInvoiceRp(d.totalWages)} · SIM{' '}
                      <span style={{ color: d.simActive ? '#34d399' : '#fb7185' }}>
                        {d.simActive ? 'Aktif' : 'Perlu Cek'}
                      </span>
                    </small>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="muted" style={{ margin: 0 }}>
              Belum ada penugasan driver tercatat.
            </p>
          )}
        </section>

        {/* Top Loyal Customers & Rute Favorit */}
        <section className="dash-card">
          <div className="dash-card-head">
            <div>
              <h3>Pelanggan Teratas &amp; Rute Favorit</h3>
              <small>Customer loyal &amp; tujuan paling diminati</small>
            </div>
            <Link href="/admin/pelanggan" className="dash-mini-link">
              Pelanggan →
            </Link>
          </div>

          {props.topCustomers.length > 0 ? (
            <div className="analytics-rank-list">
              {props.topCustomers.map((c, idx) => (
                <div className="analytics-rank-item" key={c.name}>
                  <div className="analytics-rank-head">
                    <span className="analytics-rank-badge">#{idx + 1}</span>
                    <strong className="analytics-rank-name">{c.name}</strong>
                    <span className="analytics-rank-stat">
                      <strong>{c.orders}× order</strong>
                    </span>
                  </div>
                  {c.totalSpent > 0 && (
                    <small className="analytics-rank-sub">
                      Total nilai transaksi: {formatInvoiceRp(c.totalSpent)}
                    </small>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="muted" style={{ margin: 0 }}>
              Belum ada data pelanggan pada periode ini.
            </p>
          )}

          {props.topDestinations.length > 0 && (
            <div className="analytics-sub-block" style={{ marginTop: 16 }}>
              <span className="analytics-sub-title">Destinasi Terpopuler</span>
              <div className="analytics-chip-row">
                {props.topDestinations.map((dest) => (
                  <span className="analytics-metric-chip is-gold" key={dest.name}>
                    {dest.name} · <strong>{dest.count}×</strong>
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Smart Business Decision Insights */}
        <section className="dash-card">
          <div className="dash-card-head">
            <div>
              <h3>Insight Keputusan Bisnis</h3>
              <small>Rekomendasi berbasis pola data aktif</small>
            </div>
            <Link href="/admin/laporan" className="dash-mini-link">
              Laporan →
            </Link>
          </div>

          <div className="ba-insights-list">
            <div className="ba-insight-item">
              <span className="ba-insight-dot is-gold" />
              <p>
                {topUnit ? (
                  <>
                    <strong>{topUnit.name}</strong> memimpin permintaan sebesar{' '}
                    <strong>{topUnit.sharePct}%</strong> ({topUnit.orders} order) — prioritaskan
                    kesiapan unit &amp; stok cadangan.
                  </>
                ) : (
                  'Tambahkan transaksi reservasi untuk memetakan unit kendaraan paling diminati.'
                )}
              </p>
            </div>

            <div className="ba-insight-item">
              <span className="ba-insight-dot is-sky" />
              <p>
                {peakDay && peakDay.count > 0 ? (
                  <>
                    Aktivitas pemesanan tertinggi terjadi pada hari <strong>{peakDay.day}</strong> —
                    siapkan respons admin cepat &amp; penjadwalan driver pada hari puncak ini.
                  </>
                ) : (
                  'Pola hari puncak pemesanan akan otomatis muncul saat transaksi bertambah.'
                )}
              </p>
            </div>

            <div className="ba-insight-item">
              <span className="ba-insight-dot is-emerald" />
              <p>
                {topDriver ? (
                  <>
                    Driver paling aktif: <strong>{topDriver.name}</strong> ({topDriver.trips} trip /{' '}
                    {topDriver.totalDays} hari) — perhatikan pemerataan jadwal agar operasional tetap prima.
                  </>
                ) : (
                  'Catat penugasan di menu Upah Driver untuk melihat distribusi beban kerja driver.'
                )}
              </p>
            </div>

            {(props.financialPulse.pendingFuelCount > 0 ||
              props.financialPulse.simWarningCount > 0) && (
              <div className="ba-insight-item is-warn">
                <span className="ba-insight-dot is-rose" />
                <p>
                  Tindak lanjut operasional:{' '}
                  {props.financialPulse.pendingFuelCount > 0 && (
                    <Link href="/admin/kelola-bbm">
                      <strong>{props.financialPulse.pendingFuelCount} nota BBM</strong> belum selesai
                    </Link>
                  )}
                  {props.financialPulse.pendingFuelCount > 0 &&
                    props.financialPulse.simWarningCount > 0 &&
                    ' · '}
                  {props.financialPulse.simWarningCount > 0 && (
                    <Link href="/admin/driver">
                      <strong>{props.financialPulse.simWarningCount} SIM driver</strong> perlu dicek
                    </Link>
                  )}
                  .
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
