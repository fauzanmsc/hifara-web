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
    tag: 'Mobil VIP + Supir',
    title: 'Toyota Alphard HEV Executive Lounge',
    subtitle: 'Kabin senyap dengan kursi kulit empuk dan sandaran kaki — pas untuk tamu penting & keluarga.',
    href: '/armada/toyota-alphard-hev-executive',
    chip: '✦ 6 Penumpang · Paling Diminati',
  },
  {
    src: '/images/alphard-interior.jpg',
    tag: 'Kabin Mewah & Tenang',
    title: 'Interior Kulit Premium & Tirai Privasi',
    subtitle: 'Nyaman untuk istirahat atau kerja di perjalanan dengan AC sejuk merata.',
    href: '/armada/toyota-alphard-hev-executive',
    chip: '✦ Kursi Captain Seat Elektrik',
  },
  {
    src: '/images/hiace-premio-vip.jpg',
    tag: 'Nyaman untuk Rombongan',
    title: 'Toyota Hiace Premio Luxury VIP (9 Seat)',
    subtitle: '9 kursi individual yang lega plus Smart TV — cocok untuk wisata keluarga & rombongan kantor.',
    href: '/armada/toyota-hiace-premio-luxury-vip',
    chip: '✦ 9 Kursi VIP · Favorit Rombongan',
  },
  {
    src: '/images/hiace-interior.jpg',
    tag: 'Interior Kayu & Smart TV',
    title: 'Kabin Lega dengan Hiburan & Karaoke',
    subtitle: 'Lantai kayu bersih, layar Smart TV, audio jernih, dan colokan USB di setiap kursi.',
    href: '/armada/toyota-hiace-premio-luxury-vip',
    chip: '✦ Smart TV & Karaoke Kabin',
  },
  {
    src: '/images/alphard-pearl.jpg',
    tag: 'Favorit Mobil Pengantin',
    title: 'Toyota Alphard 2.5 G Pearl White',
    subtitle: 'Tampilan putih elegan, bersih mengilap, dan supir berseragam rapi untuk hari spesial Anda.',
    href: '/armada/toyota-alphard-pearl-vip',
    chip: '✦ Pilihan Mobil Pengantin',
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
