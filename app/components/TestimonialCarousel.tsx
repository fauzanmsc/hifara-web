'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { TestimonialItem } from '../../lib/showcase';

export default function TestimonialCarousel({ items }: { items: TestimonialItem[] }) {
  const [active, setActive] = useState(0);
  const [prevActive, setPrevActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);
  const pointerLocked = useRef<'x' | 'y' | null>(null);
  const draggedEnough = useRef(false);
  const wheelLock = useRef<number>(0);
  const wheelAccum = useRef<number>(0);

  const total = items.length;

  function goTo(targetIdx: number) {
    setActive((cur) => {
      const normalized = ((targetIdx % total) + total) % total;
      if (normalized === cur) return cur;
      setPrevActive(cur);
      return normalized;
    });
  }

  const prev = () => goTo(active - 1);
  const next = () => goTo(active + 1);

  useEffect(() => {
    if (paused || isDragging || total <= 1) return;
    const t = window.setInterval(() => {
      setActive((cur) => {
        setPrevActive(cur);
        return (cur + 1) % total;
      });
    }, 4800);
    return () => window.clearInterval(t);
  }, [paused, isDragging, total]);

  if (!total) return null;

  function getOffset(idx: number, center: number) {
    if (total === 1) return 0;
    if (total === 2) return idx === center ? 0 : 1;
    let diff = (idx - center + total) % total;
    if (diff > total / 2) diff -= total;
    return diff;
  }

  function startDrag(x: number, y: number) {
    pointerStartX.current = x;
    pointerStartY.current = y;
    pointerLocked.current = null;
    draggedEnough.current = false;
    setIsDragging(true);
  }

  function moveDrag(x: number, y: number) {
    if (pointerStartX.current === null || pointerStartY.current === null) return;
    const dx = x - pointerStartX.current;
    const dy = y - pointerStartY.current;
    if (!pointerLocked.current && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      pointerLocked.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }
    if (pointerLocked.current === 'x') {
      if (Math.abs(dx) > 10) draggedEnough.current = true;
      const clamped = Math.max(-220, Math.min(220, dx));
      setDragX(clamped);
    }
  }

  function endDrag() {
    if (pointerStartX.current === null) return;
    const finalDx = dragX;
    pointerStartX.current = null;
    pointerStartY.current = null;
    pointerLocked.current = null;
    setIsDragging(false);
    setDragX(0);
    if (finalDx <= -48) next();
    else if (finalDx >= 48) prev();
  }

  const dragRot = Math.max(-18, Math.min(18, (dragX / 160) * 14));
  const stageStyle = {
    '--drag-x': `${dragX}px`,
    '--drag-rot': `${dragRot}deg`,
  } as CSSProperties;

  return (
    <div
      className="testi-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        if (isDragging) endDrag();
      }}
      onWheel={(e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4) {
          const now = Date.now();
          if (now - wheelLock.current < 560) return;
          wheelAccum.current += e.deltaX;
          if (Math.abs(wheelAccum.current) >= 34) {
            wheelLock.current = now;
            const dir = wheelAccum.current > 0 ? 1 : -1;
            wheelAccum.current = 0;
            if (dir > 0) next();
            else prev();
          }
        }
      }}
    >
      <div
        className={`testi-stage ${isDragging ? 'is-dragging' : ''}`}
        style={stageStyle}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          startDrag(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!isDragging) return;
          moveDrag(e.clientX, e.clientY);
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {items.map((item, idx) => {
          const diff = getOffset(idx, active);
          const prevDiff = getOffset(idx, prevActive);
          const isWrapping = Math.abs(diff - prevDiff) > 1;

          const posClass =
            diff === 0
              ? 'is-center'
              : diff === -1
              ? 'is-left'
              : diff === 1
              ? 'is-right'
              : diff < -1
              ? 'is-far-left'
              : 'is-far-right';

          return (
            <article
              key={`${item.author}-${idx}`}
              className={`testi-slide-card ${posClass} ${isWrapping ? 'is-wrapping' : ''}`}
              aria-hidden={diff !== 0}
              onClick={() => {
                if (draggedEnough.current) return;
                if (diff !== 0) goTo(idx);
              }}
            >
              <div className="testimonial-head">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="testimonial-avatar"
                  loading="lazy"
                  draggable={false}
                />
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
          );
        })}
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
                onClick={() => goTo(i)}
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
