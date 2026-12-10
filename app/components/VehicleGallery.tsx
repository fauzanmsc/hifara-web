'use client';
import { useEffect, useState } from 'react';

type Photo = { src: string; caption: string };

export default function VehicleGallery({
  photos,
  title,
}: {
  photos: Photo[];
  title: string;
}) {
  const [idx, setIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  const active = photos[idx] || photos[0];

  return (
    <div className="detail-gallery">
      <div className="detail-main-photo" onClick={() => setZoomed(true)}>
        <img src={active.src} alt={active.caption || title} />
        <div className="detail-photo-bar">
          <span>{active.caption}</span>
          <button type="button" className="glass-zoom-btn" onClick={() => setZoomed(true)}>
            Perbesar Foto
          </button>
        </div>
      </div>

      {photos.length > 1 && (
        <div className="detail-thumbs">
          {photos.map((p, i) => (
            <button
              key={p.src + i}
              type="button"
              className={`thumb-btn ${i === idx ? 'active' : ''}`}
              onClick={() => setIdx(i)}
            >
              <img src={p.src} alt={p.caption} />
            </button>
          ))}
        </div>
      )}

      {zoomed && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto armada"
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomed(false);
          }}
        >
          <div className="modal-card modal-lightbox">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup foto"
              onClick={() => setZoomed(false)}
            >
              ×
            </button>
            <img src={active.src} alt={active.caption || title} />
            <p className="lightbox-caption">{active.caption || title}</p>
          </div>
        </div>
      )}
    </div>
  );
}
