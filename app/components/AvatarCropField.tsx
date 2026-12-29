'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

const STAGE_SIZE = 240;
const OUTPUT_SIZE = 512;

export default function AvatarCropField({
  name = 'avatar_url',
  label = 'Foto Profil Admin',
  defaultValue = '/images/avatar-admin-cs.svg',
}: {
  name?: string;
  label?: string;
  defaultValue?: string;
}) {
  const [avatarUrl, setAvatarUrl] = useState(defaultValue || '/images/avatar-admin-cs.svg');
  const [rawSrc, setRawSrc] = useState<string>('');
  const [imgMeta, setImgMeta] = useState<{ w: number; h: number } | null>(null);
  const [cropOpen, setCropOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [croppedPreview, setCroppedPreview] = useState<string>('');
  const [croppedReady, setCroppedReady] = useState(false);
  const [showUrlField, setShowUrlField] = useState(false);

  const imgRef = useRef<HTMLImageElement | null>(null);
  const pickerRef = useRef<HTMLInputElement | null>(null);
  const submitFileRef = useRef<HTMLInputElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  // Hitung ukuran dasar agar gambar selalu penuh menutupi kotak 1:1 STAGE_SIZE pada zoom = 1
  const getBaseDims = useCallback((w: number, h: number) => {
    const scale = Math.max(STAGE_SIZE / w, STAGE_SIZE / h);
    return { baseW: w * scale, baseH: h * scale };
  }, []);

  const clampOffset = useCallback(
    (nx: number, ny: number, z: number, meta: { w: number; h: number } | null) => {
      if (!meta) return { x: 0, y: 0 };
      const { baseW, baseH } = getBaseDims(meta.w, meta.h);
      const maxX = Math.max(0, (baseW * z - STAGE_SIZE) / 2);
      const maxY = Math.max(0, (baseH * z - STAGE_SIZE) / 2);
      return {
        x: Math.max(-maxX, Math.min(maxX, nx)),
        y: Math.max(-maxY, Math.min(maxY, ny)),
      };
    },
    [getBaseDims]
  );

  // Render posisi crop saat ini ke canvas 512x512 dan masukkan sebagai File ke input[name="image_file"]
  const syncCroppedFile = useCallback(
    (z: number, off: { x: number; y: number }, meta: { w: number; h: number } | null) => {
      const img = imgRef.current;
      if (!img || !meta || !submitFileRef.current) return;

      const { baseW, baseH } = getBaseDims(meta.w, meta.h);
      const dispW = baseW * z;
      const dispH = baseH * z;

      // Koordinat kiri-atas gambar di dalam stage 240x240
      const imgLeft = STAGE_SIZE / 2 + off.x - dispW / 2;
      const imgTop = STAGE_SIZE / 2 + off.y - dispH / 2;

      const scaleToNaturalX = meta.w / dispW;
      const scaleToNaturalY = meta.h / dispH;

      const sx = Math.max(0, -imgLeft * scaleToNaturalX);
      const sy = Math.max(0, -imgTop * scaleToNaturalY);
      const sw = Math.min(meta.w - sx, STAGE_SIZE * scaleToNaturalX);
      const sh = Math.min(meta.h - sy, STAGE_SIZE * scaleToNaturalY);

      const canvas = document.createElement('canvas');
      canvas.width = OUTPUT_SIZE;
      canvas.height = OUTPUT_SIZE;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.fillStyle = '#0b1220';
      ctx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

      canvas.toBlob(
        (blob) => {
          if (!blob || !submitFileRef.current) return;
          const file = new File([blob], 'avatar-admin-1x1.jpg', { type: 'image/jpeg' });
          const dt = new DataTransfer();
          dt.items.add(file);
          submitFileRef.current.files = dt.files;

          const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
          setCroppedPreview(dataUrl);
          setCroppedReady(true);
        },
        'image/jpeg',
        0.92
      );
    },
    [getBaseDims]
  );

  // Otomatis sinkronkan hasil crop ke file input setiap zoom/pan berubah
  useEffect(() => {
    if (!rawSrc || !imgMeta) return;
    const t = setTimeout(() => {
      syncCroppedFile(zoom, offset, imgMeta);
    }, 90);
    return () => clearTimeout(t);
  }, [rawSrc, imgMeta, zoom, offset, syncCroppedFile]);

  const handleSelectFile = (file: File | undefined) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/jpg'].includes(file.type)) {
      alert('Gunakan format gambar JPG, PNG, atau WebP.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      setRawSrc(result);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      setImgMeta(null);
      setCropOpen(true);
    };
    reader.readAsDataURL(file);
  };

  const handleZoomChange = (nextZoom: number) => {
    const clampedZ = Math.max(1, Math.min(3, Number(nextZoom.toFixed(2))));
    setZoom(clampedZ);
    setOffset((prev) => clampOffset(prev.x, prev.y, clampedZ, imgMeta));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!imgMeta) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragStartRef.current || !imgMeta) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset(clampOffset(dragStartRef.current.ox + dx, dragStartRef.current.oy + dy, zoom, imgMeta));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    setDragging(false);
    dragStartRef.current = null;
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.12 : -0.12;
    handleZoomChange(zoom + delta);
  };

  const resetToDefault = () => {
    setRawSrc('');
    setImgMeta(null);
    setCroppedPreview('');
    setCroppedReady(false);
    setCropOpen(false);
    setAvatarUrl('/images/avatar-admin-cs.svg');
    if (submitFileRef.current) {
      submitFileRef.current.value = '';
    }
    if (pickerRef.current) {
      pickerRef.current.value = '';
    }
  };

  const activePreview = croppedPreview || avatarUrl || '/images/avatar-admin-cs.svg';
  const baseDims = imgMeta ? getBaseDims(imgMeta.w, imgMeta.h) : { baseW: STAGE_SIZE, baseH: STAGE_SIZE };

  return (
    <div className="avatar-crop-field">
      <span className="avatar-crop-label">{label}</span>

      {/* Input file asli yang dikirim ke server action admin_profile */}
      <input
        ref={submitFileRef}
        type="file"
        name="image_file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only-input"
        tabIndex={-1}
        aria-hidden="true"
      />
      <input type="hidden" name={name} value={avatarUrl} />

      {/* Input pemilih foto mentah */}
      <input
        ref={pickerRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only-input"
        onChange={(e) => handleSelectFile(e.target.files?.[0])}
      />

      <div className="avatar-crop-card">
        <div className="avatar-crop-summary">
          <div className="avatar-crop-thumb-wrap">
            <img src={activePreview} alt="Pratinjau foto profil 1:1" className="avatar-crop-thumb" />
            {croppedReady && <span className="avatar-crop-badge">1:1 Siap</span>}
          </div>

          <div className="avatar-crop-meta">
            <strong>{croppedReady ? 'Foto baru telah dipotong rasio 1:1' : 'Rasio Foto Profil 1:1 (Square)'}</strong>
            <small>
              Unggah foto vertikal maupun horizontal — sesuaikan zoom dan geser posisi sebelum disimpan.
            </small>
            <div className="avatar-crop-btns">
              <button
                type="button"
                className="btn gold btn-xs"
                onClick={() => pickerRef.current?.click()}
              >
                Pilih Foto Baru
              </button>
              {rawSrc && (
                <button
                  type="button"
                  className="btn light btn-xs"
                  onClick={() => setCropOpen((v) => !v)}
                >
                  {cropOpen ? 'Sembunyikan Crop' : 'Atur Crop & Zoom'}
                </button>
              )}
              <button type="button" className="btn light btn-xs" onClick={resetToDefault}>
                Reset Default
              </button>
              <button
                type="button"
                className="btn light btn-xs"
                onClick={() => setShowUrlField((v) => !v)}
              >
                {showUrlField ? 'Tutup URL' : 'Pakai URL'}
              </button>
            </div>
          </div>
        </div>

        {/* STAGE INTERAKTIF CROP 1:1 */}
        {cropOpen && rawSrc && (
          <div className="avatar-crop-editor">
            <div className="avatar-crop-stage-col">
              <div
                className={`avatar-crop-stage ${dragging ? 'is-dragging' : ''}`}
                style={{ width: STAGE_SIZE, height: STAGE_SIZE }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onWheel={onWheel}
                title="Geser foto untuk mengatur posisi · Scroll untuk zoom"
              >
                <img
                  ref={imgRef}
                  src={rawSrc}
                  alt="Area crop foto profil"
                  draggable={false}
                  onLoad={(e) => {
                    const el = e.currentTarget;
                    const meta = { w: el.naturalWidth || 1, h: el.naturalHeight || 1 };
                    setImgMeta(meta);
                    setZoom(1);
                    setOffset({ x: 0, y: 0 });
                    setTimeout(() => syncCroppedFile(1, { x: 0, y: 0 }, meta), 30);
                  }}
                  style={{
                    width: baseDims.baseW * zoom,
                    height: baseDims.baseH * zoom,
                    transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
                  }}
                />
                {/* Overlay Panduan Lingkaran + Grid 1:1 */}
                <div className="avatar-crop-guide" aria-hidden="true">
                  <div className="avatar-crop-circle" />
                </div>
              </div>
              <small className="avatar-crop-hint">
                Geser gambar untuk memposisikan wajah di tengah lingkaran
              </small>
            </div>

            <div className="avatar-crop-controls">
              <div className="avatar-zoom-head">
                <span>Zoom Gambar</span>
                <strong>{Math.round(zoom * 100)}%</strong>
              </div>

              <div className="avatar-zoom-row">
                <button
                  type="button"
                  className="btn light btn-xs avatar-zoom-btn"
                  aria-label="Perkecil zoom"
                  onClick={() => handleZoomChange(zoom - 0.15)}
                  disabled={zoom <= 1}
                >
                  −
                </button>
                <input
                  type="range"
                  className="avatar-crop-slider"
                  min={1}
                  max={3}
                  step={0.02}
                  value={zoom}
                  onChange={(e) => handleZoomChange(Number(e.target.value))}
                  aria-label="Skala zoom foto"
                />
                <button
                  type="button"
                  className="btn light btn-xs avatar-zoom-btn"
                  aria-label="Perbesar zoom"
                  onClick={() => handleZoomChange(zoom + 0.15)}
                  disabled={zoom >= 3}
                >
                  +
                </button>
              </div>

              <div className="avatar-crop-actions">
                <button
                  type="button"
                  className="btn light btn-xs"
                  onClick={() => {
                    setZoom(1);
                    setOffset({ x: 0, y: 0 });
                  }}
                >
                  Reset Posisi
                </button>
                <button
                  type="button"
                  className="btn gold btn-xs"
                  onClick={() => {
                    syncCroppedFile(zoom, offset, imgMeta);
                    setCropOpen(false);
                  }}
                >
                  ✓ Terapkan Crop 1:1
                </button>
              </div>
              <small className="avatar-crop-note">
                Hasil potongan otomatis beresolusi 512×512 px (rasio 1:1 presisi) saat Anda klik &ldquo;Simpan Profil Admin&rdquo;.
              </small>
            </div>
          </div>
        )}

        {showUrlField && (
          <label className="offline-field" style={{ marginTop: 10 }}>
            <span>Atau tempel URL foto profil</span>
            <input
              type="text"
              value={avatarUrl}
              onChange={(e) => {
                setAvatarUrl(e.target.value);
                setCroppedPreview('');
                setCroppedReady(false);
                if (submitFileRef.current) submitFileRef.current.value = '';
              }}
              placeholder="https://... atau /images/avatar-admin-cs.svg"
            />
          </label>
        )}
      </div>
    </div>
  );
}
