'use client';
import { useEffect, useState } from 'react';

const FOOTER_BG_SLIDES = [
  '/images/hero-alphard.jpg',
  '/images/mercedes-benz-sclass.jpg',
  '/images/service-airport-kno.jpg',
  '/images/service-wisata-view.jpg',
  '/images/wedding-mercedes.jpg',
];

export default function FooterBackdropSlider() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % FOOTER_BG_SLIDES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="footer-bg-slider" aria-hidden="true">
      {FOOTER_BG_SLIDES.map((src, i) => (
        <div
          key={src}
          className={`footer-bg-slide ${i === idx ? 'is-active' : ''}`}
          style={{ backgroundImage: `url('${src}')` }}
        />
      ))}
    </div>
  );
}
