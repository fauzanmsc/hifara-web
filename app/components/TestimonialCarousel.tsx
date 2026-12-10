'use client';
import { useEffect, useRef, useState } from 'react';
import type { TestimonialItem } from '../../lib/showcase';

export default function TestimonialCarousel({ items }: { items: TestimonialItem[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = items.length;

  useEffect(() => {
    if (paused || total <= 1) return;
    const t = window.setInterval(() => {
      setActive((i) => (i + 1) % total);
    }, 4600);
    return () => window.clearInterval(t);
  }, [paused, total]);

  if (!total) return null;

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  const prevIdx = (active - 1 + total) % total;
  const nextIdx = (active + 1) % total;

  const visibleSlots =
    total === 1
      ? [{ item: items[0], idx: 0, pos: 'center' as const }]
      : total === 2
      ? [
          { item: items[active], idx: active, pos: 'center' as const },
          { item: items[nextIdx], idx: nextIdx, pos: 'right' as const },
        ]
      : [
          { item: items[prevIdx], idx: prevIdx, pos: 'left' as const },
          { item: items[active], idx: active, pos: 'center' as const },
          { item: items[nextIdx], idx: nextIdx, pos: 'right' as const },
        ];

  return (
    <div
      className="testi-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (delta > 45) prev();
        else if (delta < -45) next();
      }}
    >
      <div className="testi-stage">
        {visibleSlots.map(({ item, idx, pos }) => (
          <article
            key={`${item.author}-${idx}-${pos}`}
            className={`testi-slide-card is-${pos}`}
            onClick={() => {
              if (pos !== 'center') setActive(idx);
            }}
          >
            <div className="testimonial-head">
              <img src={item.avatar} alt={item.author} className="testimonial-avatar" loading="lazy" />
              <div className="testimonial-author">
                <strong>{item.author}</strong>
                <span>{item.role}</span>
              </div>
            </div>
            <div className="testimonial-stars" aria-label="5 dari 5 bintang">
              ★★★★★
            </div>
            <blockquote>“{item.quote}”</blockquote>
            <span className="testimonial-trip">✦ {item.trip}</span>
          </article>
        ))}
      </div>

      {total > 1 && (
        <div className="testi-controls">
          <button type="button" className="testi-arrow" aria-label="Testimoni sebelumnya" onClick={prev}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div className="testi-dots" role="tablist" aria-label="Navigasi testimoni">
            {items.map((t, i) => (
              <button
                key={t.author + i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Testimoni ${i + 1}: ${t.author}`}
                className={`testi-dot ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>

          <button type="button" className="testi-arrow" aria-label="Testimoni berikutnya" onClick={next}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
