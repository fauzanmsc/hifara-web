'use client';
import { useState } from 'react';
import type { GalleryItem } from '../../lib/showcase';
import PhotoLightboxModal from './PhotoLightboxModal';

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, idx) => (
          <article
            className="gallery-card"
            key={item.slug}
            onClick={() => setActiveIdx(idx)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveIdx(idx);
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

      <PhotoLightboxModal
        open={activeIdx !== null}
        initialIndex={activeIdx ?? 0}
        onClose={() => setActiveIdx(null)}
        photos={items.map((item) => ({
          src: item.image_url,
          alt: item.title,
          caption: item.title,
          category: item.category,
          description: item.body,
        }))}
      />
    </>
  );
}
