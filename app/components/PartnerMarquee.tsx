'use client';
import { useEffect, useRef, useState } from 'react';
import type { PartnerItem } from '../../lib/showcase';

function DummyBrandSvg({ index, name }: { index: number; name: string }) {
  const variant = index % 8;
  switch (variant) {
    case 0:
      // Aviation / Wings Emblem + Wordmark
      return (
        <svg viewBox="0 0 180 38" className="partner-brand-svg" role="img" aria-label={name}>
          <path d="M8 24 22 10l6 4-10 10h16l-4 5H8Z" fill="currentColor" />
          <circle cx="29" cy="12" r="2.5" fill="currentColor" opacity="0.6" />
          <text x="42" y="18" fontSize="11.5" fontWeight="800" letterSpacing="1.6" fill="currentColor">KUALANAMU</text>
          <text x="42" y="30" fontSize="7.5" fontWeight="600" letterSpacing="2.4" fill="currentColor" opacity="0.7">EXECUTIVE TRANSFER</text>
        </svg>
      );
    case 1:
      // 5-Star Grand Hotel Crest + Serif Wordmark
      return (
        <svg viewBox="0 0 176 38" className="partner-brand-svg" role="img" aria-label={name}>
          <rect x="6" y="7" width="24" height="24" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 24V14l6 5 6-5v10" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <text x="39" y="19" fontSize="12.5" fontWeight="700" fontFamily="Georgia, serif" letterSpacing="1.4" fill="currentColor">GRAND MEDAN</text>
          <text x="39" y="30" fontSize="7.2" fontWeight="600" letterSpacing="2.6" fill="currentColor" opacity="0.7">HOTELS &amp; SUITES</text>
        </svg>
      );
    case 2:
      // Energy Hexagon Mark + Bold Sans
      return (
        <svg viewBox="0 0 176 38" className="partner-brand-svg" role="img" aria-label={name}>
          <polygon points="18,6 29,12.5 29,25.5 18,32 7,25.5 7,12.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M19 11 13 20h5l-1 7 6-9h-5l1-7Z" fill="currentColor" />
          <text x="38" y="19" fontSize="12" fontWeight="800" letterSpacing="1.1" fill="currentColor">SUMATERA</text>
          <text x="38" y="30" fontSize="7.5" fontWeight="700" letterSpacing="2.2" fill="currentColor" opacity="0.7">ENERGY CORP</text>
        </svg>
      );
    case 3:
      // Toba Resort Wave & Mountain Emblem
      return (
        <svg viewBox="0 0 170 38" className="partner-brand-svg" role="img" aria-label={name}>
          <path d="M6 25 15 11l6 9 4-5 7 10Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6 29c5-2 9 2 14 0s9 2 13 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <text x="41" y="19" fontSize="12.5" fontWeight="700" fontFamily="Georgia, serif" letterSpacing="1.5" fill="currentColor">TOBA HERITAGE</text>
          <text x="41" y="30" fontSize="7.2" fontWeight="600" letterSpacing="2.4" fill="currentColor" opacity="0.7">LAKE RESORT</text>
        </svg>
      );
    case 4:
      // Golf Shield Emblem
      return (
        <svg viewBox="0 0 166 38" className="partner-brand-svg" role="img" aria-label={name}>
          <circle cx="18" cy="19" r="12" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 26V11l9 4-9 4" fill="currentColor" />
          <text x="38" y="19" fontSize="12" fontWeight="800" letterSpacing="1.4" fill="currentColor">DELI CLUB</text>
          <text x="38" y="30" fontSize="7.4" fontWeight="600" letterSpacing="2.3" fill="currentColor" opacity="0.7">EXECUTIVE GOLF</text>
        </svg>
      );
    case 5:
      // Medical Cross Emblem
      return (
        <svg viewBox="0 0 176 38" className="partner-brand-svg" role="img" aria-label={name}>
          <rect x="7" y="8" width="22" height="22" rx="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M18 13v12M12 19h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <text x="38" y="19" fontSize="11.8" fontWeight="800" letterSpacing="1.3" fill="currentColor">NUSANTARA</text>
          <text x="38" y="30" fontSize="7.4" fontWeight="600" letterSpacing="2.1" fill="currentColor" opacity="0.7">MEDICAL SUMMIT</text>
        </svg>
      );
    case 6:
      // Industrial Pillar Mark
      return (
        <svg viewBox="0 0 176 38" className="partner-brand-svg" role="img" aria-label={name}>
          <rect x="8" y="15" width="4.5" height="14" rx="1.2" fill="currentColor" />
          <rect x="15" y="10" width="4.5" height="19" rx="1.2" fill="currentColor" />
          <rect x="22" y="6" width="4.5" height="23" rx="1.2" fill="currentColor" opacity="0.65" />
          <text x="36" y="19" fontSize="12" fontWeight="800" letterSpacing="1.3" fill="currentColor">SUMBAGUT</text>
          <text x="36" y="30" fontSize="7.4" fontWeight="600" letterSpacing="2.2" fill="currentColor" opacity="0.7">INDUSTRIAL GROUP</text>
        </svg>
      );
    default:
      // Aurora Events Star Emblem
      return (
        <svg viewBox="0 0 168 38" className="partner-brand-svg" role="img" aria-label={name}>
          <path d="M18 6 21 15 30 18 21 21 18 30 15 21 6 18 15 15Z" fill="currentColor" />
          <text x="38" y="19" fontSize="12.5" fontWeight="700" fontFamily="Georgia, serif" letterSpacing="1.8" fill="currentColor">AURORA</text>
          <text x="38" y="30" fontSize="7.3" fontWeight="600" letterSpacing="2.2" fill="currentColor" opacity="0.7">WEDDING &amp; EVENTS</text>
        </svg>
      );
  }
}

export default function PartnerMarquee({ partners }: { partners: PartnerItem[] }) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef<number | null>(null);
  const doubled = [...partners, ...partners];

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let raf = 0;

    const tick = () => {
      if (!paused && el) {
        el.scrollLeft += 0.55;
        const half = el.scrollWidth / 2;
        if (half > 0 && el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [paused]);

  function pauseTemporarily() {
    setPaused(true);
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setPaused(false), 2600);
  }

  return (
    <div
      ref={scrollerRef}
      className="marquee-wrap marquee-scrollable partner-logo-strip"
      aria-label="Logo mitra HIFARA — geser kiri kanan dengan touchpad"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={pauseTemporarily}
      onWheel={(e) => {
        if (Math.abs(e.deltaX) > 2) {
          pauseTemporarily();
        }
      }}
    >
      <div className="marquee-track marquee-track-native partner-logo-track">
        {doubled.map((p, i) => (
          <div className="partner-logo-item" key={`${p.name}-${i}`} title={p.name}>
            {p.logo ? (
              <img src={p.logo} alt={p.name} className="partner-mono-img" loading="lazy" />
            ) : (
              <DummyBrandSvg index={i % partners.length} name={p.name} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
