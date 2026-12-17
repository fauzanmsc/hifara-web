'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export type LightboxPhoto = {
  src: string;
  alt: string;
  caption?: string;
  category?: string;
  description?: string;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.35;

export default function PhotoLightboxModal({
  photos,
  initialIndex = 0,
  open,
  onClose,
}: {
  photos: LightboxPhoto[];
  initialIndex?: number;
  open: boolean;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [index, setIndex] = useState(initialIndex);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef({ x: 0, y: 0, ox: 0, oy: 0 });
  const pinchStartRef = useRef<{ dist: number; scale: number } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      setIndex(Math.max(0, Math.min(initialIndex, photos.length - 1)));
      setScale(1);
      setOffset({ x: 0, y: 0 });
    }
  }, [open, initialIndex, photos.length]);

  const clampScale = (v: number) =>
    Math.round(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v)) * 100) / 100;

  const zoomBy = useCallback((delta: number) => {
    setScale((prev) => {
      const next = clampScale(prev + delta);
      if (next <= 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const resetZoom = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const goPrev = useCallback(() => {
    if (photos.length <= 1) return;
    setIndex((i) => (i - 1 + photos.length) % photos.length);
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, [photos.length]);

  const goNext = useCallback(() => {
    if (photos.length <= 1) return;
    setIndex((i) => (i + 1) % photos.length);
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, [photos.length]);

  // Lock background body scroll while lightbox is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Keyboard shortcuts
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomBy(ZOOM_STEP);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        zoomBy(-ZOOM_STEP);
      } else if (e.key === '0') {
        e.preventDefault();
        resetZoom();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, zoomBy, resetZoom, goPrev, goNext]);

  // Non-passive wheel listener on image stage for direct scroll-to-zoom
  useEffect(() => {
    if (!open) return;
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.ctrlKey ? -e.deltaY * 0.015 : -e.deltaY * 0.0025;
      const step = Math.max(-0.45, Math.min(0.45, factor));
      if (Math.abs(step) < 0.01) return;
      setScale((prev) => {
        const next = clampScale(prev + step);
        if (next <= 1) setOffset({ x: 0, y: 0 });
        return next;
      });
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [open]);

  if (!mounted || !open || !photos.length) return null;

  const current = photos[index] || photos[0];
  const zoomPct = Math.round(scale * 100);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || scale <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const limit = 260 * (scale - 1);
    setOffset({
      x: Math.max(-limit, Math.min(limit, dragStartRef.current.ox + dx)),
      y: Math.max(-limit, Math.min(limit, dragStartRef.current.oy + dy)),
    });
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartRef.current = { dist: Math.hypot(dx, dy), scale };
    }
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / Math.max(1, pinchStartRef.current.dist);
      const next = clampScale(pinchStartRef.current.scale * ratio);
      setScale(next);
      if (next <= 1) setOffset({ x: 0, y: 0 });
    }
  };

  const onTouchEnd = () => {
    pinchStartRef.current = null;
  };

  const onDoubleClick = () => {
    if (scale > 1.05) {
      resetZoom();
    } else {
      setScale(2.25);
    }
  };

  return createPortal(
    <div
      className="plb-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || current.alt || 'Pratinjau foto besar'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="plb-shell">
        <div className="plb-topbar">
          <div className="plb-title-wrap">
            {current.category && <span className="plb-cat">{current.category}</span>}
            <strong>{current.caption || current.alt}</strong>
            {photos.length > 1 && (
              <span className="plb-counter">
                {index + 1} / {photos.length}
              </span>
            )}
          </div>

          <div className="plb-controls" role="toolbar" aria-label="Kontrol zoom foto">
            <button
              type="button"
              className="plb-tool-btn"
              onClick={() => zoomBy(-ZOOM_STEP)}
              disabled={scale <= MIN_ZOOM}
              title="Perkecil (−)"
              aria-label="Perkecil foto"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </button>

            <button
              type="button"
              className="plb-zoom-readout"
              onClick={resetZoom}
              title="Klik untuk reset zoom ke 100%"
              aria-label={`Zoom saat ini ${zoomPct} persen, klik untuk reset`}
            >
              {zoomPct}%
            </button>

            <button
              type="button"
              className="plb-tool-btn"
              onClick={() => zoomBy(ZOOM_STEP)}
              disabled={scale >= MAX_ZOOM}
              title="Perbesar (+)"
              aria-label="Perbesar foto"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="11" y1="8" x2="11" y2="14" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </button>

            {scale > 1.01 && (
              <button
                type="button"
                className="plb-tool-btn plb-reset-btn"
                onClick={resetZoom}
                title="Reset ukuran asli"
                aria-label="Reset zoom"
              >
                Reset
              </button>
            )}

            <button
              type="button"
              className="plb-close-btn"
              onClick={onClose}
              title="Tutup pratinjau (Esc)"
              aria-label="Tutup foto"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          className={`plb-stage ${scale > 1 ? 'is-zoomed' : ''} ${dragging ? 'is-dragging' : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onDoubleClick={onDoubleClick}
        >
          {photos.length > 1 && (
            <button
              type="button"
              className="plb-nav-btn plb-prev"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Foto sebelumnya"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
          )}

          <img
            src={current.src}
            alt={current.alt}
            draggable={false}
            className="plb-image"
            style={{
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
            }}
          />

          {photos.length > 1 && (
            <button
              type="button"
              className="plb-nav-btn plb-next"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Foto berikutnya"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          )}
        </div>

        <div className="plb-footer">
          {current.description ? (
            <p className="plb-desc">{current.description}</p>
          ) : (
            <span className="plb-hint">
              Scroll mouse / touchpad untuk zoom · Klik 2× untuk perbesar cepat · Geser foto saat di-zoom
            </span>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
