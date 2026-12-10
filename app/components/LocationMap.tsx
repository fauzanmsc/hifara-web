'use client';
import { useState } from 'react';

export default function LocationMap({
  lat = 3.5952,
  lng = 98.6722,
  address = 'Medan Kota, Sumatera Utara — Melayani Bandara Kualanamu (KNO), Berastagi & Danau Toba',
  phone = '',
}: {
  lat?: number;
  lng?: number;
  address?: string;
  phone?: string;
}) {
  const [zoom, setZoom] = useState(14);

  const safeLat = Number.isFinite(lat) ? lat : 3.5952;
  const safeLng = Number.isFinite(lng) ? lng : 98.6722;
  const embedSrc = `https://maps.google.com/maps?q=${safeLat},${safeLng}&z=${zoom}&hl=id&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${safeLat},${safeLng}`;

  return (
    <div className="map-bento">
      <div className="map-stage">
        <iframe
          key={zoom}
          title="Lokasi Kantor HIFARA Medan"
          src={embedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="map-iframe"
        />

        <div className="map-zoom-controls" aria-label="Kontrol zoom peta">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(18, z + 1))}
            title="Perbesar peta"
            aria-label="Perbesar peta"
          >
            +
          </button>
          <span className="map-zoom-lvl">{zoom}x</span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(10, z - 1))}
            title="Perkecil peta"
            aria-label="Perkecil peta"
          >
            −
          </button>
          <button
            type="button"
            onClick={() => setZoom(14)}
            title="Reset posisi Medan"
            aria-label="Reset posisi peta"
          >
            ⌖
          </button>
        </div>

        <div className="map-pin-badge">
          <span className="wa-status-pulse" />
          <span>HIFARA HQ · Medan, Sumatera Utara</span>
        </div>
      </div>

      <div className="map-info-card">
        <span className="eyebrow">Lokasi &amp; Area Layanan</span>
        <h3>PT. Hilya Fatiyah Rachmat — Medan</h3>
        <p>{address}</p>

        <div className="map-coverage">
          <span>Medan Kota</span>
          <span>Bandara Kualanamu (KNO)</span>
          <span>Berastagi</span>
          <span>Danau Toba &amp; Parapat</span>
          <span>Binjai &amp; Deli Serdang</span>
        </div>

        <div className="map-actions">
          <a href={directionsUrl} target="_blank" rel="noreferrer" className="btn gold btn-sm">
            Buka Google Maps →
          </a>
          {phone && /^62\d{7,14}$/.test(phone) && (
            <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" className="btn light btn-sm">
              Hubungi Concierge
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
