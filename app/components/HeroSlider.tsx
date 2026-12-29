'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { PromoCampaign } from '../../lib/promos';
import { formatPromoValidDate } from '../../lib/promos';
import WhatsAppIcon from './WhatsAppIcon';

type HeroSlide = {
  src: string;
  tag: string;
  title: string;
  subtitle: string;
  href: string;
  chip: string;
};

// Exterior-only fallback slides when no Hero Promo is enabled by Admin
const defaultFleetSlides: HeroSlide[] = [
  {
    src: '/images/hero-alphard.jpg',
    tag: 'Luxury MPV + Driver',
    title: 'Alphard / Vellfire Executive',
    subtitle: 'Tampilan elegan dan kabin senyap untuk kebutuhan bisnis, tamu VIP, hingga acara keluarga.',
    href: '/armada/alphard-vellfire',
    chip: '✦ 6 Seat · Flagship VIP',
  },
  {
    src: '/images/hiace-premio-vip.jpg',
    tag: 'Nyaman untuk Rombongan',
    title: 'Hiace Premio (9 Seat & 14 Seat)',
    subtitle: 'Tersedia konfigurasi 9 Seat VIP & 14 Seat untuk wisata, rombongan keluarga, dan perjalanan bisnis.',
    href: '/armada/hiace-premio',
    chip: '✦ 9 & 14 Seat · Favorit Rombongan',
  },
  {
    src: '/images/mercedes-benz-sclass.jpg',
    tag: 'Executive Luxury Sedan',
    title: 'Mercedes-Benz Executive Class',
    subtitle: 'Prestise tertinggi untuk tamu VVIP, protokoler resmi, serta mobil pengantin eksklusif.',
    href: '/armada/mercedes-benz',
    chip: '✦ 4 Seat · Executive Class',
  },
  {
    src: '/images/innova-zenix-vip.jpg',
    tag: 'Executive MPV Serbaguna',
    title: 'Innova Reborn / Zenix',
    subtitle: 'Tangguh, lapang, dan nyaman untuk perjalanan dinas, antar-jemput bandara, maupun wisata.',
    href: '/armada/innova-reborn-zenix',
    chip: '✦ 7 Seat · Favorit Dinas',
  },
];

export default function HeroSlider({
  heroPromos = [],
  waPhone = '6281242099798',
}: {
  heroPromos?: PromoCampaign[];
  waPhone?: string;
}) {
  const activePromos = heroPromos.filter((p) => p.active && p.showInHero);
  const isPromoMode = activePromos.length > 0;
  const totalSlides = isPromoMode ? activePromos.length : defaultFleetSlides.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [copiedCode, setCopiedCode] = useState('');

  useEffect(() => {
    setIndex(0);
  }, [isPromoMode, totalSlides]);

  useEffect(() => {
    if (paused || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % totalSlides);
    }, isPromoMode ? 6200 : 5200);
    return () => window.clearInterval(timer);
  }, [paused, totalSlides, isPromoMode]);

  const safeIdx = index % Math.max(1, totalSlides);
  const prev = () => setIndex((i) => (i - 1 + totalSlides) % totalSlides);
  const next = () => setIndex((i) => (i + 1) % totalSlides);

  async function handleQuickCopy(code: string) {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedCode(code);
    window.setTimeout(() => {
      setCopiedCode((curr) => (curr === code ? '' : curr));
    }, 2200);
  }

  if (isPromoMode) {
    const currentPromo = activePromos[safeIdx] || activePromos[0];
    const waHref = `https://wa.me/${waPhone}?text=${encodeURIComponent(currentPromo.waMessage)}`;
    const isCopied = !!currentPromo.promoCode && copiedCode === currentPromo.promoCode;
    const titleWords = currentPromo.title.trim().split(/\s+/);
    const titleLead = titleWords.length >= 4 ? titleWords.slice(0, 2).join(' ') : 'PENAWARAN EKSKLUSIF';
    const titleMain = titleWords.length >= 4 ? titleWords.slice(2).join(' ') : currentPromo.title;

    return (
      <div
        className="hero-stage is-promo-stage hero-promo-creative-wrap"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Layered creative offset backplate & ambient glow */}
        <div className="hero-promo-aura" aria-hidden="true" />
        <div className="hero-promo-backcard" aria-hidden="true" />

        {/* Floating 3D Metallic Promo Badge (Unique spot for PROMO TERSEDIA + Discount) */}
        <div className="hero-promo-3d-badge is-viet-seal" aria-label={`${currentPromo.badge || 'PROMO TERSEDIA'} ${currentPromo.discountLabel || ''}`}>
          <span className="promo-3d-shine" aria-hidden="true" />
          <span className="promo-3d-kicker">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2 14.9 8.6 22 9.3 16.6 14 18.2 21 12 17.3 5.8 21 7.4 14 2 9.3 9.1 8.6 12 2Z" />
            </svg>
            {currentPromo.badge || 'PROMO TERSEDIA'}
          </span>
          <strong className="promo-3d-value">
            {currentPromo.discountLabel || 'Penawaran Eksklusif'}
          </strong>
        </div>

        <div className="hero-promo-card-shell is-viet-flyer">
          {/* TOP: VIETNAM-STYLE CREATIVE GRAPHIC FLYER BANNER */}
          <div className="hero-promo-visual-stage is-viet-stage">
            <div className="viet-sunburst" aria-hidden="true" />
            <div className="viet-halftone" aria-hidden="true" />
            <div className="viet-ribbon-stripe" aria-hidden="true" />

            <span className="viet-sparkle sp-1" aria-hidden="true">✦</span>
            <span className="viet-sparkle sp-2" aria-hidden="true">✦</span>
            <span className="viet-sparkle sp-3" aria-hidden="true">★</span>

            {/* Left Creative Flyer 3D Spotlight Headline */}
            <div className="viet-flyer-copy">
              <div className="viet-spotlight-glow" aria-hidden="true" />

              <span className="viet-ribbon-tag">
                <span className="hero-promo-live-dot" aria-hidden="true" />
                HIFARA CAMPAIGN
              </span>

              <div className="viet-3d-headline is-spotlight-block">
                <span className="viet-spotlight-eyebrow">{titleLead}</span>
                <strong className="viet-3d-main is-spotlight">
                  {titleMain}
                </strong>
                <span className="viet-spotlight-bar" aria-hidden="true" />
              </div>

              {currentPromo.validUntil && (
                <span className="viet-valid-ribbon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  <span>Berlaku s/d {formatPromoValidDate(currentPromo.validUntil)}</span>
                </span>
              )}
            </div>

            {/* Right Angled Spotlight Photo Frame */}
            <div className="viet-photo-showcase">
              {activePromos.map((p, i) => (
                <img
                  key={p.id || p.slug}
                  src={p.imageUrl}
                  alt={p.title}
                  className={`hero-slide-img ${i === safeIdx ? 'active' : ''}`}
                />
              ))}
              <div className="viet-photo-gloss" aria-hidden="true" />
            </div>

            {totalSlides > 1 && (
              <div className="hero-slider-arrows">
                <button type="button" className="slider-arrow" aria-label="Promo sebelumnya" onClick={prev}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button type="button" className="slider-arrow" aria-label="Promo berikutnya" onClick={next}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {/* BOTTOM: PERFORATED VIP VOUCHER DOCK (Unique spot for Subtitle, Copy Code & CTA) */}
          <div className="hero-promo-voucher-dock">
            {currentPromo.subtitle && (
              <p className="hero-promo-sub">{currentPromo.subtitle}</p>
            )}

            {currentPromo.promoCode && (
              <div className="hero-promo-ticket-row">
                <div className="hero-promo-code-group">
                  <small>KODE PROMO</small>
                  <strong>{currentPromo.promoCode}</strong>
                </div>
                <button
                  type="button"
                  className={`promo-quick-copy-btn ${isCopied ? 'is-copied' : ''}`}
                  onClick={() => handleQuickCopy(currentPromo.promoCode)}
                  aria-live="polite"
                >
                  {isCopied ? (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                      <span>Salin Kode</span>
                    </>
                  )}
                </button>
              </div>
            )}

            <div className="hero-promo-actions">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn gold btn-shine btn-sm hero-promo-wa-cta"
              >
                <WhatsAppIcon size={15} />
                <span>{currentPromo.ctaLabel || 'Klaim Promo via WA'}</span>
              </a>
              <Link href={`/promo#${currentPromo.slug}`} className="btn outline btn-sm hero-promo-more">
                <svg
                  className="hero-promo-more-tag"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  shapeRendering="geometricPrecision"
                  aria-hidden="true"
                >
                  <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                  <path d="M13 5v2" />
                  <path d="M13 17v2" />
                  <path d="M13 11v2" />
                </svg>
                <span>Semua Promo</span>
                <svg
                  className="hero-promo-more-arrow"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  shapeRendering="geometricPrecision"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {totalSlides > 1 && (
          <div className="hero-slider-dots" role="tablist" aria-label="Pilih banner promo">
            {activePromos.map((p, i) => (
              <button
                key={p.id || p.slug}
                type="button"
                role="tab"
                aria-selected={i === safeIdx}
                aria-label={`Promo ${i + 1}: ${p.title}`}
                className={`hero-dot ${i === safeIdx ? 'active' : ''}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  const current = defaultFleetSlides[safeIdx] || defaultFleetSlides[0];

  return (
    <div
      className="hero-stage"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-frame hero-slider">
        {defaultFleetSlides.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.title}
            className={`hero-slide-img ${i === safeIdx ? 'active' : ''}`}
          />
        ))}
        <div className="hero-frame-fade" />

        <div className="hero-float-chip">{current.chip}</div>

        <div className="hero-slider-arrows">
          <button type="button" className="slider-arrow" aria-label="Slide sebelumnya" onClick={prev}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button type="button" className="slider-arrow" aria-label="Slide berikutnya" onClick={next}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="hero-glass-caption">
          <div>
            <small>{current.tag}</small>
            <strong>{current.title}</strong>
            <span className="hero-caption-sub">{current.subtitle}</span>
          </div>
          <Link href={current.href} className="btn gold btn-sm">
            Lihat Unit
          </Link>
        </div>
      </div>

      <div className="hero-slider-dots" role="tablist" aria-label="Pilih slide hero">
        {defaultFleetSlides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            aria-selected={i === safeIdx}
            aria-label={`Slide ${i + 1}: ${s.title}`}
            className={`hero-dot ${i === safeIdx ? 'active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
