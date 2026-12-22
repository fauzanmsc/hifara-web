'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_LAT = 3.50924;
const DEFAULT_LNG = 98.67551;
const DEFAULT_ADDR = 'Medan Resort City Cluster Holland Blok ZZ No 8-9, Medan Johor';
const TILE_SIZE = 256;

type SearchHit = {
  label: string;
  address: string;
  lat: number;
  lng: number;
};

function latLngToWorld(lat: number, lng: number, zoom: number) {
  const scale = TILE_SIZE * Math.pow(2, zoom);
  const clampedLat = Math.max(-85.0511, Math.min(85.0511, lat));
  const sin = Math.sin((clampedLat * Math.PI) / 180);
  const x = ((lng + 180) / 360) * scale;
  const y = (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale;
  return { x, y };
}

function worldToLatLng(x: number, y: number, zoom: number) {
  const scale = TILE_SIZE * Math.pow(2, zoom);
  const lng = (x / scale) * 360 - 180;
  const n = Math.PI - (2 * Math.PI * y) / scale;
  const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  return {
    lat: Number(Math.max(-85, Math.min(85, lat)).toFixed(6)),
    lng: Number(Math.max(-180, Math.min(180, lng)).toFixed(6)),
  };
}

function parseCoordsFromGoogleUrl(input: string): { lat: number; lng: number } | null {
  const s = input.trim();
  const patterns = [
    /@(-?\d+\.\d+),(-?\d+\.\d+)/,
    /[?&]q=(-?\d+\.\d+),(-?\d+\.\d+)/,
    /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/,
    /^(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)$/,
  ];
  for (const rx of patterns) {
    const m = s.match(rx);
    if (m) {
      const lat = Number(m[1]);
      const lng = Number(m[2]);
      if (Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
        return { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) };
      }
    }
  }
  return null;
}

export default function OfficeMapPickerField({
  defaultAddress = DEFAULT_ADDR,
  defaultLat = DEFAULT_LAT,
  defaultLng = DEFAULT_LNG,
}: {
  defaultAddress?: string;
  defaultLat?: number;
  defaultLng?: number;
}) {
  const initLat = Number.isFinite(defaultLat) && defaultLat !== 0 ? defaultLat : DEFAULT_LAT;
  const initLng = Number.isFinite(defaultLng) && defaultLng !== 0 ? defaultLng : DEFAULT_LNG;

  const [lat, setLat] = useState<number>(initLat);
  const [lng, setLng] = useState<number>(initLng);
  const [address, setAddress] = useState<string>(defaultAddress || DEFAULT_ADDR);
  const [zoom, setZoom] = useState<number>(16);
  const [mapType, setMapType] = useState<'road' | 'hybrid'>('road');
  const [resolving, setResolving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const [searchQ, setSearchQ] = useState('');
  const [searching, setSearching] = useState(false);
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [showHits, setShowHits] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = useState({ w: 680, h: 290 });
  const dragRef = useRef<{
    startX: number;
    startY: number;
    worldX: number;
    worldY: number;
    moved: boolean;
  } | null>(null);
  const [dragging, setDragging] = useState(false);

  // Pantau ukuran container peta secara responsif
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ w: rect.width, h: rect.height });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const reverseGeocode = useCallback(async (nLat: number, nLng: number) => {
    setResolving(true);
    setStatusMsg('Mengambil detail alamat dari titik peta...');
    try {
      const res = await fetch(`/api/geocode?lat=${nLat}&lng=${nLng}`, { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { address?: string };
        if (data.address) {
          setAddress(data.address);
          setStatusMsg('Detail alamat otomatis diperbarui dari titik pin Google Maps.');
        } else {
          setStatusMsg('Titik pin diperbarui. Anda dapat melengkapi detail alamat secara manual.');
        }
      }
    } catch {
      setStatusMsg('Titik koordinat diperbarui. Silakan cek atau lengkapi detail alamat.');
    } finally {
      setResolving(false);
    }
  }, []);

  // Pencarian alamat / tempat (juga mendukung tempel link Google Maps langsung)
  useEffect(() => {
    const q = searchQ.trim();
    if (!q) {
      setHits([]);
      return;
    }
    const parsedCoords = parseCoordsFromGoogleUrl(q);
    if (parsedCoords) {
      setHits([]);
      setShowHits(false);
      setLat(parsedCoords.lat);
      setLng(parsedCoords.lng);
      setZoom(17);
      reverseGeocode(parsedCoords.lat, parsedCoords.lng);
      return;
    }
    if (q.length < 3) return;
    const t = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`, { cache: 'no-store' });
        if (res.ok) {
          const data = (await res.json()) as { results?: SearchHit[] };
          setHits(data.results || []);
          setShowHits(true);
        }
      } catch {
        setHits([]);
      } finally {
        setSearching(false);
      }
    }, 320);
    return () => clearTimeout(t);
  }, [searchQ, reverseGeocode]);

  // Interaksi geser peta (drag) atau klik langsung titik lokasi
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const centerWorld = latLngToWorld(lat, lng, zoom);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      worldX: centerWorld.x,
      worldY: centerWorld.y,
      moved: false,
    };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }
    const next = worldToLatLng(dragRef.current.worldX - dx, dragRef.current.worldY - dy, zoom);
    setLat(next.lat);
    setLng(next.lng);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    const wasMoved = dragRef.current.moved;
    const rect = stageRef.current?.getBoundingClientRect();
    let finalLat = lat;
    let finalLng = lng;

    // Jika user mengklik titik tertentu (bukan drag), pindahkan pin tepat ke titik yang diklik
    if (!wasMoved && rect) {
      const clickOffsetX = e.clientX - (rect.left + rect.width / 2);
      const clickOffsetY = e.clientY - (rect.top + rect.height / 2);
      const centerWorld = latLngToWorld(lat, lng, zoom);
      const picked = worldToLatLng(centerWorld.x + clickOffsetX, centerWorld.y + clickOffsetY, zoom);
      finalLat = picked.lat;
      finalLng = picked.lng;
      setLat(finalLat);
      setLng(finalLng);
    }

    dragRef.current = null;
    setDragging(false);
    reverseGeocode(finalLat, finalLng);
  };

  const useMyLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setStatusMsg('Browser tidak mendukung deteksi lokasi otomatis.');
      return;
    }
    setResolving(true);
    setStatusMsg('Mendeteksi lokasi perangkat Anda...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nLat = Number(pos.coords.latitude.toFixed(6));
        const nLng = Number(pos.coords.longitude.toFixed(6));
        setLat(nLat);
        setLng(nLng);
        setZoom(17);
        reverseGeocode(nLat, nLng);
      },
      () => {
        setResolving(false);
        setStatusMsg('Izin lokasi ditolak. Silakan klik langsung atau cari alamat pada peta.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  // Hitung grid tile Google Maps yang menutupi viewport
  const centerWorld = latLngToWorld(lat, lng, zoom);
  const maxTile = Math.pow(2, zoom);
  const minTx = Math.floor((centerWorld.x - stageSize.w / 2) / TILE_SIZE) - 1;
  const maxTx = Math.floor((centerWorld.x + stageSize.w / 2) / TILE_SIZE) + 1;
  const minTy = Math.floor((centerWorld.y - stageSize.h / 2) / TILE_SIZE) - 1;
  const maxTy = Math.floor((centerWorld.y + stageSize.h / 2) / TILE_SIZE) + 1;

  const tiles: Array<{ key: string; left: number; top: number; src: string; fallback: string }> = [];
  const lyrs = mapType === 'hybrid' ? 'y' : 'm';
  for (let ty = minTy; ty <= maxTy; ty++) {
    if (ty < 0 || ty >= maxTile) continue;
    for (let tx = minTx; tx <= maxTx; tx++) {
      const wrappedTx = ((tx % maxTile) + maxTile) % maxTile;
      const server = Math.abs(wrappedTx + ty) % 4;
      tiles.push({
        key: `${zoom}-${tx}-${ty}-${lyrs}`,
        left: tx * TILE_SIZE - centerWorld.x + stageSize.w / 2,
        top: ty * TILE_SIZE - centerWorld.y + stageSize.h / 2,
        src: `https://mt${server}.google.com/vt/lyrs=${lyrs}&hl=id&x=${wrappedTx}&y=${ty}&z=${zoom}`,
        fallback: `https://tile.openstreetmap.org/${zoom}/${wrappedTx}/${ty}.png`,
      });
    }
  }

  const googleMapsOpenUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <div className="map-picker-wrap">
      <div className="map-picker-header">
        <div>
          <span className="map-picker-title">Alamat Kantor Medan &amp; Titik Pin Google Maps</span>
          <small className="map-picker-sub">
            Klik atau geser peta untuk menentukan titik pin — detail alamat &amp; koordinat otomatis terisi.
          </small>
        </div>
        <a
          href={googleMapsOpenUrl}
          target="_blank"
          rel="noreferrer"
          className="btn light btn-xs"
        >
          Buka Google Maps ↗
        </a>
      </div>

      {/* Kotak Pencarian Lokasi atau Tempel Link Google Maps */}
      <div className="map-picker-search-box">
        <div className="map-picker-search-row">
          <span className="map-picker-search-ico" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="text"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            onFocus={() => hits.length > 0 && setShowHits(true)}
            placeholder="Cari nama jalan / gedung / tempel link Google Maps..."
          />
          {searching && <span className="map-picker-spin">Mencari...</span>}
          <button
            type="button"
            className="btn light btn-xs"
            onClick={useMyLocation}
            title="Gunakan lokasi GPS saat ini"
          >
            📍 Lokasi Saya
          </button>
        </div>

        {showHits && hits.length > 0 && (
          <div className="map-picker-dropdown">
            {hits.map((h, i) => (
              <button
                key={`${h.lat}-${h.lng}-${i}`}
                type="button"
                className="map-picker-hit"
                onClick={() => {
                  setLat(h.lat);
                  setLng(h.lng);
                  setAddress(h.address);
                  setZoom(17);
                  setSearchQ(h.label);
                  setShowHits(false);
                  setStatusMsg(`Titik pin dipindahkan ke ${h.label}.`);
                }}
              >
                <strong>{h.label}</strong>
                <small>{h.address}</small>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Peta Interaktif Google Maps dengan Pin Tengah */}
      <div
        ref={stageRef}
        className={`map-picker-stage ${dragging ? 'is-dragging' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="map-picker-tiles" aria-hidden="true">
          {tiles.map((t) => (
            <img
              key={t.key}
              src={t.src}
              alt=""
              draggable={false}
              style={{ left: t.left, top: t.top, width: TILE_SIZE, height: TILE_SIZE }}
              onError={(e) => {
                const img = e.currentTarget;
                if (img.dataset.fb !== '1') {
                  img.dataset.fb = '1';
                  img.src = t.fallback;
                }
              }}
            />
          ))}
        </div>

        {/* Pin Marker Tengah */}
        <div className={`map-picker-pin ${dragging ? 'is-lifted' : ''}`} aria-hidden="true">
          <svg width="36" height="44" viewBox="0 0 36 44" fill="none">
            <ellipse cx="18" cy="40" rx="7" ry="3" fill="rgba(0,0,0,0.34)" />
            <path
              d="M18 2C9.72 2 3 8.72 3 17C3 27.6 18 40 18 40C18 40 33 27.6 33 17C33 8.72 26.28 2 18 2Z"
              fill="#ea4335"
              stroke="#ffffff"
              strokeWidth="2.4"
            />
            <circle cx="18" cy="17" r="5.5" fill="#ffffff" />
          </svg>
        </div>

        {/* Kontrol Peta (Mode Jalan/Satelit & Zoom) */}
        <div className="map-picker-controls">
          <button
            type="button"
            className="map-ctrl-btn"
            onClick={() => setMapType((m) => (m === 'road' ? 'hybrid' : 'road'))}
            title="Ganti tampilan Peta / Satelit"
          >
            {mapType === 'road' ? 'Satelit' : 'Peta'}
          </button>
          <button
            type="button"
            className="map-ctrl-btn"
            aria-label="Perbesar peta"
            onClick={() => setZoom((z) => Math.min(19, z + 1))}
          >
            +
          </button>
          <button
            type="button"
            className="map-ctrl-btn"
            aria-label="Perkecil peta"
            onClick={() => setZoom((z) => Math.max(11, z - 1))}
          >
            −
          </button>
        </div>

        <div className="map-picker-coord-pill">
          {resolving ? 'Memuat alamat...' : `Pin: ${lat.toFixed(5)}, ${lng.toFixed(5)}`}
        </div>
      </div>

      {statusMsg && <small className="map-picker-status">{statusMsg}</small>}

      {/* Detail Alamat & Koordinat yang Dikirim ke Form Settings */}
      <div className="map-picker-fields">
        <label className="offline-field field-span-2">
          <span>Detail Alamat Kantor Medan (Otomatis dari Pin · Bisa Diedit)</span>
          <input
            type="text"
            name="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Medan Resort City Cluster Holland Blok ZZ No 8-9, Medan Johor"
            required
          />
        </label>
        <label className="offline-field">
          <span>Latitude Peta</span>
          <input
            type="text"
            name="map_lat"
            value={String(lat)}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              if (Number.isFinite(v)) setLat(v);
            }}
          />
        </label>
        <label className="offline-field">
          <span>Longitude Peta</span>
          <input
            type="text"
            name="map_lng"
            value={String(lng)}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              if (Number.isFinite(v)) setLng(v);
            }}
          />
        </label>
      </div>
    </div>
  );
}
