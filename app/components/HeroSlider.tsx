'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type HeroSlide = {
  src: string;
  tag: string;
  title: string;
  subtitle: string;
  href: string;
  chip: string;
};

const slides: HeroSlide[] = [
  {
    src: '/images/hero-alphard.jpg',
    tag: 'Flagship VVIP Chauffeur',
    title: 'Toyota Alphard HEV Executive Lounge',
    subtitle: 'Kabin hybrid ultra-senyap dengan Ottoman Captain Seat & privasi penuh.',
    href: '/armada/toyota-alphard-hev-executive',
    chip: '✦ 6 Seat · Flagship VIP',
  },
  {
    src: '/images/alphard-interior.jpg',
    tag: 'First-Class Cabin',
    title: 'Interior Ottoman Leather & Ambient Gold',
    subtitle: 'Ruang kerja & istirahat berjalan berlapis kulit premium dan tirai elektrik.',
    href: '/armada/toyota-alphard-hev-executive',
    chip: '✦ Ottoman & Legrest Elektrik',
  },
  {
    src: '/images/hiace-premio-vip.jpg',
    tag: 'Private Jet on Wheels',
    title: 'Toyota Hiace Premio Luxury VIP (9 Seat)',
    subtitle: 'Rombongan eksekutif & keluarga dengan 9 Captain Seat kulit dan Smart TV.',
    href: '/armada/toyota-hiace-premio-luxury-vip',
    chip: '✦ 9 Captain Seat · Best Seller',
  },
  {
    src: '/images/hiace-interior.jpg',
    tag: 'Custom VIP Lounge',
    title: 'Kabin Kayu Mewah & Hiburan Multimedia',
    subtitle: 'Lantai yacht-style, ambient ceiling LED, karaoke & USB charger tiap kursi.',
    href: '/armada/toyota-hiace-premio-luxury-vip',
    chip: '✦ Smart TV & Wood Floor',
  },
  {
    src: '/images/alphard-pearl.jpg',
    tag: 'Wedding & Gala Edition',
    title: 'Toyota Alphard 2.5 G Pearl White',
    subtitle: 'Keanggunan warna Pearl White untuk hari spesial & penjemputan VIP.',
    href: '/armada/toyota-alphard-pearl-vip',
    chip: '✦ Favorit Wedding & Event',
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = slides[index];
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <div
      className="hero-stage"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-frame hero-slider">
        {slides.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.title}
            className={`hero-slide-img ${i === index ? 'active' : ''}`}
          />
        ))}
        <div className="hero-frame-fade" />

        <div className="hero-float-chip">{current.chip}</div>

        <div className="hero-slider-arrows">
          <button type="button" className="slider-arrow" aria-label="Slide sebelumnya" onClick={prev}>
            ‹
          </button>
          <button type="button" className="slider-arrow" aria-label="Slide berikutnya" onClick={next}>
            ›
          </button>
        </div>

        <div className="hero-glass-caption">
          <div>
            <small>{current.tag}</small>
            <strong>{current.title}</strong>
            <span className="hero-caption-sub">{current.subtitle}</span>
          </div>
          <Link href={current.href} className="btn gold btn-sm">
            Lihat Unit
          </Link>
        </div>
      </div>

      <div className="hero-slider-dots" role="tablist" aria-label="Pilih slide hero">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1}: ${s.title}`}
            className={`hero-dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
