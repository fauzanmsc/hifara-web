'use client';
import Link from 'next/link';
import { useState } from 'react';

type AnalyticsProps = {
  receivedNet: number;
  bookingCount: number;
  outstanding: number;
  activeFleet: number;
  pendingPayments: number;
  pendingQuotes: number;
  cancelRequests: number;
  seriesLabels: string[];
  bookingSeries: number[];
  paymentSeries: number[];
  monthLabels: string[];
  monthCounts: number[];
  statusSegments: { label: string; value: number; color: string }[];
  topVehicles?: Array<{ name: string; orders: number; revenue: number; sharePct: number }>;
  topDrivers?: Array<{
    name: string;
    trips: number;
    totalDays: number;
    totalWages: number;
    simActive: boolean;
  }>;
  rentalTypeMix?: Array<{ label: string; count: number; pct: number }>;
  topDestinations?: Array<{ name: string; count: number }>;
  financialPulse?: {
    totalIncome: number;
    totalExpense: number;
    netProfit: number;
    marginPct: number;
    pendingFuelCount: number;
    simWarningCount: number;
  };
};

const formatIDR = (n: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);

function buildSmoothPath(points: { x: number; y: number }[]) {
  if (!points.length) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

function SparkBars({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(1, ...data);
  return (
    <div className="spark-bars" aria-hidden="true">
      {data.map((v, i) => (
        <span
          key={i}
          style={{
            height: `${Math.max(16, Math.round((v / max) * 100))}%`,
            background: color,
          }}
        />
      ))}
    </div>
  );
}

export default function AdminAnalytics(props: AnalyticsProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const W = 640;
  const H = 230;
  const padX = 36;
  const padY = 24;
  const usableW = W - padX * 2;
  const usableH = H - padY * 2;

  const maxY = Math.max(
    4,
    ...props.bookingSeries,
    ...props.paymentSeries
  );

  const toPoints = (arr: number[]) =>
    arr.map((v, i) => ({
      x: padX + (arr.length > 1 ? (i / (arr.length - 1)) * usableW : usableW / 2),
      y: padY + usableH - (v / maxY) * usableH,
      v,
    }));

  const ptsA = toPoints(props.bookingSeries);
  const ptsB = toPoints(props.paymentSeries);
  const pathA = buildSmoothPath(ptsA);
  const pathB = buildSmoothPath(ptsB);
  const areaA = `${pathA} L ${ptsA[ptsA.length - 1].x} ${H - padY} L ${ptsA[0].x} ${H - padY} Z`;
  const areaB = `${pathB} L ${ptsB[ptsB.length - 1].x} ${H - padY} L ${ptsB[0].x} ${H - padY} Z`;

  // Donut computation
  const totalSeg = props.statusSegments.reduce((s, x) => s + x.value, 0);
  const radius = 64;
  const circ = 2 * Math.PI * radius;
  let offsetAcc = 0;

  const maxBar = Math.max(1, ...props.monthCounts);

  const kpis = [
    {
      label: 'Penerimaan Bersih',
      value: formatIDR(props.receivedNet),
      trend: 'Terkonfirmasi',
      color: '#f0cf70',
      href: '/admin/pembayaran',
      spark: [4, 7, 5, 9, 8, 12, 10, 14, 11, 15, 13, 16],
    },
    {
      label: 'Total Reservasi',
      value: String(props.bookingCount),
      trend: 'Periode aktif',
      color: '#38bdf8',
      href: '/admin/reservasi',
      spark: [3, 5, 8, 6, 9, 11, 8, 12, 14, 10, 13, 15],
    },
    {
      label: 'Sisa Tagihan',
      value: formatIDR(props.outstanding),
      trend: 'Piutang berjalan',
      color: '#fb7185',
      href: '/admin/invoice',
      spark: [8, 6, 9, 5, 7, 4, 6, 5, 7, 4, 5, 3],
    },
    {
      label: 'Armada Aktif',
      value: `${props.activeFleet} Unit`,
      trend: 'Siap beroperasi',
      color: '#34d399',
      href: '/admin/armada',
      spark: [6, 6, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12],
    },
    {
      label: 'Bayar Menunggu',
      value: String(props.pendingPayments),
      trend: 'Perlu verifikasi',
      color: '#f59e0b',
      href: '/admin/pembayaran',
      spark: [2, 4, 3, 6, 5, 3, 4, 7, 4, 3, 5, 4],
    },
    {
      label: 'Penawaran / Batal',
      value: `${props.pendingQuotes} / ${props.cancelRequests}`,
      trend: 'Antrean admin',
      color: '#a78bfa',
      href: '/admin/penawaran',
      spark: [3, 2, 5, 4, 6, 3, 5, 4, 3, 6, 4, 5],
    },
  ];

  return (
    <div className="analytics-bento">
      {/* Row 1: Area Wave Chart + Gradient Bar Chart */}
      <div className="bento-row-top">
        <section className="dash-card">
          <div className="dash-card-head">
            <div>
              <h3>Tren Reservasi &amp; Pembayaran</h3>
              <small>Aktivitas 7 periode terakhir secara real-time</small>
            </div>
            <div className="chart-legend">
              <span>
                <i className="leg-dot-a" /> Reservasi
              </span>
              <span>
                <i className="leg-dot-b" /> Pembayaran Masuk
              </span>
            </div>
          </div>

          <div className="chart-svg-wrap">
            <svg viewBox={`0 0 ${W} ${H}`} className="wave-svg" role="img" aria-label="Grafik tren reservasi dan pembayaran">
              <defs>
                <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-a, #38bdf8)" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="var(--chart-a, #38bdf8)" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="gradGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-b, #f0cf70)" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="var(--chart-b, #f0cf70)" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {[0, 0.25, 0.5, 0.75, 1].map((r, i) => {
                const y = padY + usableH * r;
                const labelVal = Math.round(maxY * (1 - r));
                return (
                  <g key={i}>
                    <line
                      x1={padX}
                      x2={W - padX}
                      y1={y}
                      y2={y}
                      stroke="var(--chart-grid, rgba(255,255,255,0.08))"
                      strokeDasharray="4 4"
                    />
                    <text x={8} y={y + 4} fill="var(--chart-axis, #7e8fa9)" fontSize="11">
                      {labelVal}
                    </text>
                  </g>
                );
              })}

              <path d={areaA} fill="url(#gradBlue)" />
              <path d={areaB} fill="url(#gradGold)" />
              <path d={pathA} fill="none" stroke="var(--chart-a, #38bdf8)" strokeWidth="2.8" strokeLinecap="round" />
              <path d={pathB} fill="none" stroke="var(--chart-b, #f0cf70)" strokeWidth="2.8" strokeLinecap="round" />

              {ptsA.map((pt, i) => (
                <g
                  key={i}
                  onMouseEnter={() => setHoverIdx(i)}
                  onMouseLeave={() => setHoverIdx(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={hoverIdx === i ? 6 : 3.5}
                    fill="var(--chart-a, #38bdf8)"
                    stroke="var(--chart-dot-stroke, #0d1522)"
                    strokeWidth="2"
                  />
                  <circle
                    cx={ptsB[i].x}
                    cy={ptsB[i].y}
                    r={hoverIdx === i ? 6 : 3.5}
                    fill="var(--chart-b, #f0cf70)"
                    stroke="var(--chart-dot-stroke, #0d1522)"
                    strokeWidth="2"
                  />
                  <text
                    x={pt.x}
                    y={H - 4}
                    textAnchor="middle"
                    fill={hoverIdx === i ? 'var(--chart-b, #f0cf70)' : 'var(--chart-axis, #8d9db7)'}
                    fontSize="11.5"
                    fontWeight={hoverIdx === i ? '700' : '500'}
                  >
                    {props.seriesLabels[i]}
                  </text>
                </g>
              ))}
            </svg>

            {hoverIdx !== null && (
              <div className="chart-tooltip">
                <strong>{props.seriesLabels[hoverIdx]}</strong> · Reservasi: {props.bookingSeries[hoverIdx]} · Pembayaran:{' '}
                {props.paymentSeries[hoverIdx]}
              </div>
            )}
          </div>
        </section>

        <section className="dash-card">
          <div className="dash-card-head">
            <div>
              <h3>Volume Bulanan</h3>
              <small>6 bulan terakhir</small>
            </div>
            <Link href="/admin/laporan" className="dash-mini-link">
              Detail →
            </Link>
          </div>

          <div className="pill-bar-chart">
            {props.monthLabels.map((m, i) => {
              const val = props.monthCounts[i] || 0;
              const pct = Math.max(14, Math.round((val / maxBar) * 100));
              return (
                <div className="pill-bar-col" key={m}>
                  <span className="pill-bar-val">{val}</span>
                  <div className="pill-bar-track">
                    <div className="pill-bar-fill" style={{ height: `${pct}%` }} />
                  </div>
                  <span className="pill-bar-lbl">{m}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Row 2: Donut Chart + 6 Bento Sparkline KPI Cards */}
      <div className="bento-row-bottom">
        <section className="dash-card">
          <div className="dash-card-head">
            <div>
              <h3>Status Reservasi</h3>
              <small>Komposisi transaksi aktif</small>
            </div>
          </div>

          <div className="donut-wrap">
            <svg viewBox="0 0 180 180" className="donut-svg" role="img" aria-label="Donut status reservasi">
              <circle cx="90" cy="90" r={radius} fill="none" stroke="var(--chart-ring-bg, rgba(255,255,255,0.08))" strokeWidth="22" />
              {totalSeg > 0 &&
                props.statusSegments.map((seg) => {
                  const len = (seg.value / totalSeg) * circ;
                  const dashArray = `${Math.max(0, len - 3)} ${circ}`;
                  const dashOffset = -offsetAcc;
                  offsetAcc += len;
                  return (
                    <circle
                      key={seg.label}
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="22"
                      strokeDasharray={dashArray}
                      strokeDashoffset={dashOffset}
                      transform="rotate(-90 90 90)"
                    />
                  );
                })}
              <text x="90" y="86" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="800">
                {props.bookingCount}
              </text>
              <text x="90" y="106" textAnchor="middle" fill="#8fa0ba" fontSize="11">
                Total Order
              </text>
            </svg>
          </div>

          <div className="donut-legend">
            {props.statusSegments.length ? (
              props.statusSegments.map((seg) => (
                <div className="donut-legend-row" key={seg.label}>
                  <span>
                    <i style={{ background: seg.color }} />
                    {seg.label}
                  </span>
                  <strong style={{ background: seg.color }}>{seg.value}</strong>
                </div>
              ))
            ) : (
              <p className="muted" style={{ textAlign: 'center', margin: 0 }}>
                Belum ada transaksi pada periode ini.
              </p>
            )}
          </div>
        </section>

        <section className="kpi-bento-grid">
          {kpis.map((k) => (
            <Link href={k.href} className="dash-card kpi-card" key={k.label}>
              <div className="kpi-top">
                <div>
                  <span className="kpi-label">{k.label}</span>
                  <strong className="kpi-value">{k.value}</strong>
                </div>
                <span className="kpi-dot-badge" style={{ borderColor: k.color, color: k.color }}>
                  ●
                </span>
              </div>
              <div className="kpi-foot">
                <SparkBars data={k.spark} color={k.color} />
                <span className="kpi-trend" style={{ color: k.color }}>
                  {k.trend}
                </span>
              </div>
            </Link>
          ))}
        </section>
      </div>

      {/* Row 3: Decision Analytics — Unit Terlaris, Driver Teraktif & Insight Operasional */}
      {(props.topVehicles || props.topDrivers || props.financialPulse) && (
        <div className="analytics-decision-grid">
          {/* Unit Kendaraan Terlaris */}
          <section className="dash-card">
            <div className="dash-card-head">
              <div>
                <h3>Unit Kendaraan Terlaris</h3>
                <small>Peringkat permintaan &amp; kontribusi armada</small>
              </div>
              <Link href="/admin/armada" className="dash-mini-link">
                Armada →
              </Link>
            </div>

            {props.topVehicles && props.topVehicles.length > 0 ? (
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
                        Estimasi nilai transaksi: {formatIDR(u.revenue)}
                      </small>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="muted" style={{ margin: 0 }}>
                Belum ada transaksi unit pada periode ini.
              </p>
            )}
          </section>

          {/* Driver Paling Sering Ditugaskan */}
          <section className="dash-card">
            <div className="dash-card-head">
              <div>
                <h3>Driver Paling Sering Ditugaskan</h3>
                <small>Rekap frekuensi penugasan, hari kerja &amp; total upah</small>
              </div>
              <Link href="/admin/driver" className="dash-mini-link">
                Kelola Driver →
              </Link>
            </div>

            {props.topDrivers && props.topDrivers.length > 0 ? (
              <div className="analytics-rank-list">
                {props.topDrivers.map((d, idx) => {
                  const maxTrips = Math.max(1, props.topDrivers?.[0]?.trips || 1);
                  const barPct = Math.max(12, Math.round((d.trips / maxTrips) * 100));
                  return (
                    <div className="analytics-rank-item" key={d.name}>
                      <div className="analytics-rank-head">
                        <span className="analytics-rank-badge is-sky">#{idx + 1}</span>
                        <strong className="analytics-rank-name">{d.name}</strong>
                        <span className="analytics-rank-stat">
                          <strong>{d.trips} trip</strong> · {d.totalDays} hari
                        </span>
                      </div>
                      <div className="inv-progress-track">
                        <div
                          className="inv-progress-fill is-dp"
                          style={{ width: `${barPct}%` }}
                        />
                      </div>
                      <small className="analytics-rank-sub">
                        Total upah: {formatIDR(d.totalWages)} · SIM:{' '}
                        <span style={{ color: d.simActive ? '#34d399' : '#fb7185' }}>
                          {d.simActive ? 'Aktif' : 'Perlu Perpanjangan'}
                        </span>
                      </small>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="muted" style={{ margin: 0 }}>
                Belum ada data penugasan driver. Catat penugasan di menu Kelola Driver.
              </p>
            )}
          </section>

          {/* Analitik Keputusan: Rasio Keuangan, Segmen Sewa & Rute Terpopuler */}
          <section className="dash-card analytics-insight-card">
            <div className="dash-card-head">
              <div>
                <h3>Analitik Keputusan Bisnis</h3>
                <small>Margin kas, segmen pelanggan &amp; rute favorit</small>
              </div>
              <Link href="/admin/laporan" className="dash-mini-link">
                Laporan →
              </Link>
            </div>

            {props.financialPulse && (
              <div className="analytics-pulse-grid">
                <div className="analytics-pulse-box">
                  <small>Laba Bersih</small>
                  <strong style={{ color: props.financialPulse.netProfit >= 0 ? '#34d399' : '#fb7185' }}>
                    {formatIDR(props.financialPulse.netProfit)}
                  </strong>
                  <span>Margin {props.financialPulse.marginPct}%</span>
                </div>
                <div className="analytics-pulse-box">
                  <small>Total Pengeluaran</small>
                  <strong style={{ color: '#f0cf70' }}>
                    {formatIDR(props.financialPulse.totalExpense)}
                  </strong>
                  <span>Upah Driver + BBM</span>
                </div>
                <div className="analytics-pulse-box">
                  <small>Nota BBM Tertunda</small>
                  <strong style={{ color: props.financialPulse.pendingFuelCount > 0 ? '#38bdf8' : '#34d399' }}>
                    {props.financialPulse.pendingFuelCount} Transaksi
                  </strong>
                  <Link href="/admin/kelola-bbm">Cek Kelola BBM →</Link>
                </div>
                <div className="analytics-pulse-box">
                  <small>Peringatan SIM Driver</small>
                  <strong style={{ color: props.financialPulse.simWarningCount > 0 ? '#fb7185' : '#34d399' }}>
                    {props.financialPulse.simWarningCount} Driver
                  </strong>
                  <Link href="/admin/driver">Cek Database SIM →</Link>
                </div>
              </div>
            )}

            {props.rentalTypeMix && props.rentalTypeMix.length > 0 && (
              <div className="analytics-sub-block">
                <span className="analytics-sub-title">Segmen Kebutuhan Sewa</span>
                <div className="analytics-chip-row">
                  {props.rentalTypeMix.map((m) => (
                    <span className="analytics-metric-chip" key={m.label}>
                      {m.label}: <strong>{m.count}</strong> ({m.pct}%)
                    </span>
                  ))}
                </div>
              </div>
            )}

            {props.topDestinations && props.topDestinations.length > 0 && (
              <div className="analytics-sub-block">
                <span className="analytics-sub-title">Destinasi / Rute Terpopuler</span>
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
        </div>
      )}
    </div>
  );
}
