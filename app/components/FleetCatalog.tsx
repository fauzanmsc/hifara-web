'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { VehicleSpec } from '../../lib/showcase';
import { buildPriceInquiryUrl, resolveAdminWa } from '../../lib/whatsapp';

export type CatalogVehicle = VehicleSpec & {
  id?: string;
  dbId?: string;
  isFromDb?: boolean;
};

function WaIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.93 11.93 0 0 0 5.82 1.48h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.24-6.2-3.51-8.4Zm-8.46 18.33h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.85-9.94 9.85Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function FleetCard({
  vehicle: v,
  waPhone,
  onQuickView,
}: {
  vehicle: CatalogVehicle;
  waPhone: string;
  onQuickView: (v: CatalogVehicle, startIdx: number) => void;
}) {
  const photos = v.gallery?.length ? v.gallery : [{ src: v.image, caption: v.name }];
  const [slide, setSlide] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!hovered || photos.length <= 1) return;
    const t = window.setInterval(() => {
      setSlide((s) => (s + 1) % photos.length);
    }, 2600);
    return () => window.clearInterval(t);
  }, [hovered, photos.length]);

  const bookingHref = `/booking/${v.slug}`;
  const waHref = buildPriceInquiryUrl(waPhone, v.name);

  return (
    <article
      className="fleet-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="fleet-media" onClick={() => onQuickView(v, slide)}>
        {photos.map((p, i) => (
          <img
            key={p.src + i}
            src={p.src}
            alt={p.caption || v.name}
            loading="lazy"
            className={`card-slide-img ${i === slide ? 'active' : ''}`}
          />
        ))}
        <div className="fleet-media-overlay" />
        <span className="glass-badge badge-gold">{v.badge}</span>
        <span className="glass-badge badge-seat">{v.capacityLabel || `${v.capacity} Seat`}</span>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              className="card-nav prev"
              aria-label="Foto sebelumnya"
              onClick={(e) => {
                e.stopPropagation();
                setSlide((s) => (s - 1 + photos.length) % photos.length);
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              className="card-nav next"
              aria-label="Foto berikutnya"
              onClick={(e) => {
                e.stopPropagation();
                setSlide((s) => (s + 1) % photos.length);
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <div className="card-slide-dots" onClick={(e) => e.stopPropagation()}>
              {photos.map((p, i) => (
                <button
                  key={p.src + i}
                  type="button"
                  aria-label={`Foto ${i + 1}`}
                  className={`card-dot ${i === slide ? 'active' : ''}`}
                  onClick={() => setSlide(i)}
                />
              ))}
            </div>
          </>
        )}

        <button
          type="button"
          className="quick-view-chip"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(v, slide);
          }}
        >
          Pratinjau Cepat
        </button>
      </div>

      <div className="fleet-body">
        <div className="fleet-meta-top">
          <span className="fleet-cat">{v.categoryLabel}</span>
          <span className="fleet-year">{v.year}</span>
        </div>
        <h3>
          <Link href={`/armada/${v.slug}`}>{v.name}</Link>
        </h3>
        <p className="fleet-desc">{v.shortDesc}</p>

        <div className="spec-chips">
          <span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
            {v.capacityLabel || `${v.capacity} Seat`}
          </span>
          <span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect width="16" height="14" x="4" y="6" rx="2" />
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
            {v.luggage.replace(/\s*(Besar|Sedang)/gi, '')}
          </span>
          <span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            12 Jam/Hari
          </span>
        </div>

        <div className="fleet-foot fleet-foot-wa">
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="btn wa-price-btn"
            aria-label={`Chat untuk Info Harga ${v.name}`}
          >
            <WaIcon />
            <span>Chat untuk Info Harga</span>
          </a>
          <Link href={bookingHref} className="btn gold btn-shine fleet-booking-unit-btn">
            Booking Unit
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function FleetCatalog({
  vehicles,
  showFilter = true,
  homeLimit,
  waPhone = '6281242099798',
}: {
  vehicles: CatalogVehicle[];
  showFilter?: boolean;
  homeLimit?: number;
  waPhone?: string;
}) {
  const [filter, setFilter] = useState<
    'all' | 'vip-van' | 'luxury-mpv' | 'executive-mpv' | 'luxury-sedan'
  >('all');
  const [selected, setSelected] = useState<CatalogVehicle | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [activeDot, setActiveDot] = useState(0);

  const cleanWa = resolveAdminWa(waPhone);

  const filtered =
    filter === 'all' ? vehicles : vehicles.filter((v) => v.category === filter);
  const visiblePerView = homeLimit || 3;
  const isCarousel = filtered.length > visiblePerView;

  const filterTabs = [
    { key: 'all' as const, label: 'Semua Armada', count: vehicles.length },
    {
      key: 'vip-van' as const,
      label: 'Hiace Premio',
      count: vehicles.filter((v) => v.category === 'vip-van').length,
    },
    {
      key: 'luxury-mpv' as const,
      label: 'Alphard / Vellfire',
      count: vehicles.filter((v) => v.category === 'luxury-mpv').length,
    },
    {
      key: 'executive-mpv' as const,
      label: 'Innova Reborn / Zenix',
      count: vehicles.filter((v) => v.category === 'executive-mpv').length,
    },
    {
      key: 'luxury-sedan' as const,
      label: 'Mercedes-Benz',
      count: vehicles.filter((v) => v.category === 'luxury-sedan').length,
    },
  ].filter((t) => t.key === 'all' || t.count > 0);

  const syncCarouselNav = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    const step = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 22
      : 340;
    const idx = step > 0 ? Math.round(el.scrollLeft / step) : 0;
    setActiveDot(Math.max(0, Math.min(filtered.length - 1, idx)));
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
    const raf = window.requestAnimationFrame(syncCarouselNav);
    window.addEventListener('resize', syncCarouselNav);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', syncCarouselNav);
    };
  }, [filter, filtered.length]);

  const scrollCarousel = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 22 : Math.round(el.clientWidth * 0.85);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollToCard = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  function openQuickView(v: CatalogVehicle, startIdx = 0) {
    setPhotoIdx(startIdx);
    setSelected(v);
  }

  return (
    <div className="fleet-catalog">
      {(showFilter || isCarousel) && (
        <div className="fleet-controls-row">
          {showFilter ? (
            <div className="filter-bar" role="tablist" aria-label="Kategori armada">
              {filterTabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === t.key}
                  className={`filter-pill ${filter === t.key ? 'active' : ''}`}
                  onClick={() => setFilter(t.key)}
                >
                  {t.label} <span className="pill-count">{t.count}</span>
                </button>
              ))}
            </div>
          ) : (
            <div />
          )}

          {isCarousel && (
            <div className="fleet-carousel-nav" aria-label="Navigasi geser katalog armada">
              <button
                type="button"
                className="fleet-slider-btn"
                onClick={() => scrollCarousel(-1)}
                disabled={!canPrev}
                aria-label="Geser katalog ke kiri"
                title="Armada sebelumnya"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="fleet-slider-btn"
                onClick={() => scrollCarousel(1)}
                disabled={!canNext}
                aria-label="Geser katalog ke kanan"
                title="Armada berikutnya"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}

      <div
        ref={trackRef}
        onScroll={isCarousel ? syncCarouselNav : undefined}
        className={isCarousel ? 'fleet-carousel-track' : 'fleet-grid'}
      >
        {filtered.map((v) => (
          <FleetCard key={v.slug} vehicle={v} waPhone={cleanWa} onQuickView={openQuickView} />
        ))}
      </div>

      {isCarousel && (
        <div className="fleet-carousel-foot">
          <div className="fleet-carousel-dots" role="tablist" aria-label="Posisi kartu armada">
            {filtered.map((v, i) => (
              <button
                key={v.slug}
                type="button"
                role="tab"
                aria-selected={activeDot === i}
                aria-label={`Lihat ${v.name}`}
                className={`fleet-carousel-dot ${activeDot === i ? 'active' : ''}`}
                onClick={() => scrollToCard(i)}
              />
            ))}
          </div>
          <span className="fleet-carousel-hint">
            Geser kiri / kanan untuk lihat seluruh {filtered.length} unit →
          </span>
        </div>
      )}

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="modal-card modal-quickview">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup pratinjau"
              onClick={() => setSelected(null)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="quickview-grid">
              <div className="quickview-media">
                <div className="quickview-main-img">
                  <img
                    src={selected.gallery[photoIdx]?.src || selected.image}
                    alt={selected.gallery[photoIdx]?.caption || selected.name}
                  />
                  <span className="glass-badge badge-gold">{selected.badge}</span>
                  <span className="quickview-caption">
                    {selected.gallery[photoIdx]?.caption || selected.name}
                  </span>
                </div>
                {selected.gallery.length > 1 && (
                  <div className="quickview-thumbs">
                    {selected.gallery.map((g, i) => (
                      <button
                        type="button"
                        key={g.src + i}
                        className={`thumb-btn ${i === photoIdx ? 'active' : ''}`}
                        onClick={() => setPhotoIdx(i)}
                      >
                        <img src={g.src} alt={g.caption} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="quickview-info">
                <div className="qv-head">
                  <span className="eyebrow">
                    {selected.categoryLabel} · {selected.badge}
                  </span>
                  <h2 id="quickview-title">{selected.name}</h2>
                  <p className="quickview-sub">{selected.subtitle}</p>
                </div>

                <div className="qv-price-bar">
                  <div>
                    <small>Standar Durasi Sewa</small>
                    <strong>12 Jam / Hari</strong>
                  </div>
                  <span className="qv-driver-pill">Termasuk Driver</span>
                </div>

                <p className="qv-desc">{selected.description}</p>

                <div className="qv-specs">
                  <div>
                    <small>Kapasitas</small>
                    <strong>{selected.capacityLabel || `${selected.capacity} Penumpang`}</strong>
                  </div>
                  <div>
                    <small>Bagasi</small>
                    <strong>{selected.luggage}</strong>
                  </div>
                  <div>
                    <small>Transmisi</small>
                    <strong>{selected.transmission}</strong>
                  </div>
                  <div>
                    <small>Tahun</small>
                    <strong>{selected.year}</strong>
                  </div>
                </div>

                <ul className="check-list qv-highlights">
                  {selected.highlights.slice(0, 4).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>

                <p className="qv-std-note">
                  Durasi sewa standar adalah 12 jam per hari. Untuk kebutuhan di luar durasi
                  tersebut, silakan konsultasikan dengan admin kami.
                </p>

                <div className="qv-actions">
                  <a
                    href={buildPriceInquiryUrl(cleanWa, selected.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn wa-price-btn"
                  >
                    <WaIcon />
                    <span>Chat untuk Info Harga</span>
                  </a>
                  <Link
                    href={`/booking/${selected.slug}`}
                    className="btn gold btn-shine"
                    onClick={() => setSelected(null)}
                  >
                    Booking Unit
                  </Link>
                  <Link
                    href={`/armada/${selected.slug}`}
                    className="btn light"
                    onClick={() => setSelected(null)}
                  >
                    Detail Lengkap
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
