'use client';
import { useEffect, useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon';

export type ExclusiveServiceSlide = {
  src: string;
  label?: string;
};

export type ExclusiveServiceCardData = {
  slug: string;
  name: string;
  badge: string;
  scopeTag: string;
  description: string;
  features: string[];
  image: string;
  slides?: ExclusiveServiceSlide[];
  ctaWaPrompt: string;
};

export default function ExclusivePackageCard({
  pkg,
  index,
  waPhone,
  fullFeatures = false,
}: {
  pkg: ExclusiveServiceCardData;
  index: number;
  waPhone: string;
  fullFeatures?: boolean;
}) {
  const slides: ExclusiveServiceSlide[] =
    pkg.slides && pkg.slides.length > 0
      ? pkg.slides
      : [{ src: pkg.image, label: pkg.name }];
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [slides.length, paused]);

  const featureList = fullFeatures ? pkg.features : pkg.features.slice(0, 3);
  const waHref = `https://wa.me/${waPhone}?text=${encodeURIComponent(pkg.ctaWaPrompt)}`;
  const currentSlide = slides[activeSlide] || slides[0];

  return (
    <article
      className="pkg-card pkg-exclusive"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pkg-media pkg-media-slider">
        {slides.map((s, i) => (
          <img
            key={`${s.src}-${i}`}
            src={s.src}
            alt={s.label ? `${pkg.name} — ${s.label}` : pkg.name}
            loading="lazy"
            className={`pkg-slide-img ${i === activeSlide ? 'active' : ''}`}
          />
        ))}
        <div className="pkg-media-vignette" aria-hidden="true" />
        <span className="pkg-index-tag">0{index + 1}</span>
        <span className="glass-badge badge-gold">{pkg.badge}</span>

        {slides.length > 1 && (
          <>
            {currentSlide?.label && (
              <span className="pkg-slide-vehicle-pill">{currentSlide.label}</span>
            )}
            <div className="pkg-slide-dots" role="tablist" aria-label={`Slide foto ${pkg.name}`}>
              {slides.map((s, i) => (
                <button
                  key={`${s.src}-dot-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === activeSlide}
                  aria-label={s.label || `Foto ${i + 1}`}
                  className={`pkg-slide-dot ${i === activeSlide ? 'active' : ''}`}
                  onClick={() => setActiveSlide(i)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="pkg-body">
        <span className="pkg-scope-pill">{pkg.scopeTag}</span>
        <h3>{pkg.name}</h3>
        <p>{pkg.description}</p>
        <ul className="pkg-highlights">
          {featureList.map((feat) => (
            <li key={feat}>{feat}</li>
          ))}
        </ul>
        <div className="pkg-exclusive-foot is-single-cta">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn gold btn-shine pkg-exclusive-cta"
          >
            <WhatsAppIcon size={16} />
            <span>Konsultasi Lebih Lanjut</span>
          </a>
        </div>
      </div>
    </article>
  );
}
