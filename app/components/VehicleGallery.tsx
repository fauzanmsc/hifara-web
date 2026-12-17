'use client';
import { useState } from 'react';
import PhotoLightboxModal from './PhotoLightboxModal';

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

  const active = photos[idx] || photos[0];

  return (
    <div className="detail-gallery">
      <div className="detail-main-photo" onClick={() => setZoomed(true)}>
        <img src={active.src} alt={active.caption || title} />
        <div className="detail-photo-bar">
          <span>{active.caption}</span>
          <button
            type="button"
            className="glass-zoom-btn"
            onClick={(e) => {
              e.stopPropagation();
              setZoomed(true);
            }}
          >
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

      <PhotoLightboxModal
        open={zoomed}
        initialIndex={idx}
        onClose={() => setZoomed(false)}
        photos={photos.map((p) => ({
          src: p.src,
          alt: p.caption || title,
          caption: p.caption || title,
        }))}
      />
    </div>
  );
}
