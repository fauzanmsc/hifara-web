'use client';
import { useEffect, useRef, useState } from 'react';
import type { PartnerItem } from '../../lib/showcase';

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
      className="marquee-wrap marquee-scrollable"
      aria-label="Mitra bisnis HIFARA — geser kiri kanan dengan touchpad"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={pauseTemporarily}
      onWheel={(e) => {
        if (Math.abs(e.deltaX) > 2) {
          pauseTemporarily();
        }
      }}
    >
      <div className="marquee-track marquee-track-native">
        {doubled.map((p, i) => (
          <div className="partner-pill" key={`${p.name}-${i}`}>
            {p.logo ? (
              <img src={p.logo} alt={p.name} className="partner-logo-img" />
            ) : (
              <span className="partner-monogram" aria-hidden="true">
                {p.monogram}
              </span>
            )}
            <div>
              <strong>{p.name}</strong>
              <small>{p.sector}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
