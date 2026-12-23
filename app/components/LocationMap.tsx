'use client';
import { useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon';

const DEFAULT_LAT = 3.50924;
const DEFAULT_LNG = 98.67551;
const DEFAULT_ADDRESS = 'Medan Resort City Cluster Holland Blok ZZ No 8-9, Medan Johor';

export default function LocationMap({
  lat = DEFAULT_LAT,
  lng = DEFAULT_LNG,
  address = DEFAULT_ADDRESS,
  phone = '',
}: {
  lat?: number;
  lng?: number;
  address?: string;
  phone?: string;
}) {
  const [zoom, setZoom] = useState(16);

  const safeLat = Number.isFinite(lat) ? lat : DEFAULT_LAT;
  const safeLng = Number.isFinite(lng) ? lng : DEFAULT_LNG;
  const embedSrc = `https://maps.google.com/maps?q=${safeLat},${safeLng}&z=${zoom}&hl=id&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address || `${safeLat},${safeLng}`
  )}`;

  return (
    <div className="map-bento">
      <div className="map-stage">
        <iframe
          key={zoom}
          title="Lokasi Kantor HIFARA — Medan Resort City Cluster Holland"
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
            onClick={() => setZoom(16)}
            title="Reset posisi Medan Johor"
            aria-label="Reset posisi peta"
          >
            ⌖
          </button>
        </div>

        <div className="map-pin-badge">
          <span className="wa-status-pulse" />
          <span>HIFARA HQ · Medan Resort City, Medan Johor</span>
        </div>
      </div>

      <div className="map-info-card">
        <span className="eyebrow">Lokasi &amp; Area Layanan</span>
        <h3>PT. Hilya Fatiyah Rachmat — Medan Johor</h3>
        <p>{address}</p>

        <div className="map-coverage">
          <span>Medan Johor &amp; Kota</span>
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
              <WhatsAppIcon size={15} />
              <span>Hubungi Admin WA</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
