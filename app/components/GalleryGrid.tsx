'use client';
import { useEffect, useState } from 'react';
import type { GalleryItem } from '../../lib/showcase';

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <>
      <div className="gallery-grid">
        {items.map((item) => (
          <article
            className="gallery-card"
            key={item.slug}
            onClick={() => setActive(item)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(item);
              }
            }}
          >
            <div className="gallery-img-wrap">
              <img src={item.image_url} alt={item.title} loading="lazy" />
              <span className="glass-badge badge-gold">{item.category}</span>
            </div>
            <div className="gallery-copy">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </article>
        ))}
      </div>

      {active && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActive(null);
          }}
        >
          <div className="modal-card modal-lightbox">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup galeri"
              onClick={() => setActive(null)}
            >
              ×
            </button>
            <img src={active.image_url} alt={active.title} />
            <div className="lightbox-meta">
              <span className="eyebrow">{active.category}</span>
              <h3 id="gallery-modal-title">{active.title}</h3>
              <p>{active.body}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
