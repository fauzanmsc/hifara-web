'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const SLIDES = [
  {
    src: '/images/promo/promo-vip-campaign.jpg',
    alt: 'Armada Eksekutif Toyota Alphard & Mercedes-Benz HIFARA',
    tag: 'Flagship Fleet · 2024–2026',
    caption: 'Toyota Alphard & Mercedes-Benz siap untuk setiap agenda penting Anda.',
  },
  {
    src: '/images/mercedes-benz-sclass.jpg',
    alt: 'Mercedes-Benz S-Class Executive HIFARA',
    tag: 'Protokoler & Corporate VIP',
    caption: 'Standar layanan resmi PT. Hilya Fatiyah Rachmat dengan driver profesional.',
  },
  {
    src: '/images/service-wisata-alphard.jpg',
    alt: 'Perjalanan Eksklusif Armada HIFARA',
    tag: 'Tour · Bisnis · Wedding',
    caption: 'Pantau jadwal, invoice resmi, dan konfirmasi layanan dalam satu portal.',
  },
] as const;

export default function AuthVisualShowcase({ isAdmin = false }: { isAdmin?: boolean }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  const current = SLIDES[active];

  return (
    <aside className="auth-visual" aria-label="Showcase Armada HIFARA">
      {/* Full-bleed crossfade fleet photography */}
      <div className="auth-bg-slides" aria-hidden="true">
        {SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`auth-bg-slide ${idx === active ? 'is-active' : ''}`}
            loading={idx === 0 ? 'eager' : 'lazy'}
          />
        ))}
        <div className="auth-bg-scrim" />
        <div className="auth-bg-mesh" />
      </div>

      <div className="auth-visual-inner">
        {/* Top Navigation Row */}
        <div className="auth-visual-top">
          <Link href="/" className="brand" aria-label="HIFARA Beranda">
            <img src="/hifara-light.svg" alt="HIFARA" className="brand-logo" />
          </Link>

          <Link href="/" className="auth-back-btn auth-back-btn-dark">
            <span className="auth-back-icon" aria-hidden="true">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                shapeRendering="geometricPrecision"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </span>
            <span className="auth-back-text">Beranda</span>
          </Link>
        </div>

        {/* Bottom Editorial Brand Showcase & Executive HUD */}
        <div className="auth-visual-bottom">
          <div className="auth-live-chip">
            <span className="auth-live-dot" aria-hidden="true" />
            <span>
              {isAdmin
                ? 'HIFARA Command Center · Manajemen Operasional'
                : 'Portal Resmi · PT. Hilya Fatiyah Rachmat'}
            </span>
          </div>

          <h1 className="auth-hero-title">
            Kendali Penuh untuk{' '}
            <span className="auth-heading-accent">Perjalanan Kelas Eksekutif.</span>
          </h1>

          <p className="auth-hero-caption">{current.caption}</p>

          {/* Compact 3-Column Capability Strip */}
          <div className="auth-feature-strip" aria-label="Keunggulan Portal HIFARA">
            <div className="auth-feature-pill">
              <div className="auth-feature-ico" aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  shapeRendering="geometricPrecision"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <path d="m9 15 2 2 4-4" />
                </svg>
              </div>
              <div>
                <strong>Invoice Resmi</strong>
                <small>Transparan &amp; rapi</small>
              </div>
            </div>

            <div className="auth-feature-pill">
              <div className="auth-feature-ico" aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  shapeRendering="geometricPrecision"
                >
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15 14" />
                </svg>
              </div>
              <div>
                <strong>Status Real-Time</strong>
                <small>Jadwal &amp; driver</small>
              </div>
            </div>

            <div className="auth-feature-pill">
              <div className="auth-feature-ico" aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  shapeRendering="geometricPrecision"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <strong>Akses Aman</strong>
                <small>Sesi terenkripsi</small>
              </div>
            </div>
          </div>

          {/* Slide Tag + Interactive Progress Dots */}
          <div className="auth-slide-bar">
            <span className="auth-slide-tag">{current.tag}</span>
            <div className="auth-slide-dots" role="tablist" aria-label="Pilih tampilan armada">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === active}
                  aria-label={`Tampilkan slide ${idx + 1}: ${slide.tag}`}
                  className={`auth-slide-dot ${idx === active ? 'is-active' : ''}`}
                  onClick={() => setActive(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
