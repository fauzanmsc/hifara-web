'use client';
import { useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon';

const DEFAULT_LAT = 3.50924;
const DEFAULT_LNG = 98.67551;
const DEFAULT_ADDRESS = 'Medan Resort City Cluster Holland Blok ZZ No 8-9, Medan Johor';

function formatPhoneDisplay(wa: string): string {
  const digits = String(wa || '').replace(/\D/g, '');
  const local = digits.startsWith('62') ? digits.slice(2) : digits.replace(/^0+/, '');
  if (local.length >= 9) {
    return `(+62) ${local.slice(0, 3)}-${local.slice(3, 7)}-${local.slice(7)}`;
  }
  return local ? `(+62) ${local}` : '(+62) 812-4209-9798';
}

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
  const validPhone = phone && /^62\d{7,14}$/.test(phone) ? phone : '';

  return (
    <div className="map-bento">
      <div className="map-stage">
        <iframe
          key={zoom}
          title="Lokasi Kantor Resmi HIFARA - PT. Hilya Fatiyah Rachmat"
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
            title="Reset posisi peta"
            aria-label="Reset posisi peta"
          >
            ⌖
          </button>
        </div>

        <div className="map-pin-badge">
          <span className="wa-status-pulse" />
          <span>HIFARA HQ · PT. Hilya Fatiyah Rachmat</span>
        </div>
      </div>

      <div className="map-info-card map-hq-card">
        <div className="map-hq-head">
          <span className="map-hq-pill">
            <span className="map-hq-dot" aria-hidden="true" />
            Kantor Operasional Resmi
          </span>
          <h3>PT. Hilya Fatiyah Rachmat</h3>
        </div>

        <div className="map-hq-rows">
          <div className="map-hq-row">
            <div className="map-hq-ico" aria-hidden="true">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                shapeRendering="geometricPrecision"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div className="map-hq-row-body">
              <small>Alamat Kantor</small>
              <p>{address}</p>
            </div>
          </div>

          <div className="map-hq-row">
            <div className="map-hq-ico" aria-hidden="true">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                shapeRendering="geometricPrecision"
              >
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15.5 14" />
              </svg>
            </div>
            <div className="map-hq-row-body">
              <small>Jam Operasional</small>
              <strong>Setiap Hari · Siaga 24 Jam</strong>
            </div>
          </div>

          {validPhone && (
            <div className="map-hq-row">
              <div className="map-hq-ico is-wa" aria-hidden="true">
                <WhatsAppIcon size={16} />
              </div>
              <div className="map-hq-row-body">
                <small>Hotline &amp; Reservasi</small>
                <strong>{formatPhoneDisplay(validPhone)}</strong>
              </div>
            </div>
          )}
        </div>

        <div className="map-actions map-hq-actions">
          <a href={directionsUrl} target="_blank" rel="noreferrer" className="btn gold btn-shine btn-sm">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
            <span>Buka Google Maps</span>
          </a>
          {validPhone && (
            <a
              href={`https://wa.me/${validPhone}`}
              target="_blank"
              rel="noreferrer"
              className="btn light btn-sm map-hq-wa-btn"
            >
              <WhatsAppIcon size={15} />
              <span>Hubungi Admin WA</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
