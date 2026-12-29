'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon';

type QuickDest = {
  href: string;
  label: string;
  desc: string;
  keywords: string;
  icon: 'home' | 'car' | 'promo' | 'calendar' | 'camera' | 'phone';
};

const QUICK_DESTS: QuickDest[] = [
  {
    href: '/',
    label: 'Beranda',
    desc: 'Kembali ke halaman utama HIFARA',
    keywords: 'beranda home utama awal',
    icon: 'home',
  },
  {
    href: '/armada',
    label: 'Katalog Armada',
    desc: 'Hiace Premio, Alphard, Innova & Mercy',
    keywords: 'armada mobil hiace alphard vellfire innova zenix mercedes mercy katalog unit',
    icon: 'car',
  },
  {
    href: '/promo',
    label: 'Promo Tersedia',
    desc: 'Penawaran spesial & kode voucher aktif',
    keywords: 'promo diskon voucher campaign hemat penawaran',
    icon: 'promo',
  },
  {
    href: '/booking',
    label: 'Booking Unit',
    desc: 'Pesan unit atau multi-unit online',
    keywords: 'booking pesan reservasi jadwal sewa order',
    icon: 'calendar',
  },
  {
    href: '/layanan-tambahan',
    label: 'Foto, Video & Drone',
    desc: 'Layanan dokumentasi foto, video & drone',
    keywords: 'foto video drone dokumentasi tambahan kamera',
    icon: 'camera',
  },
  {
    href: '/kontak',
    label: 'Kontak & Bantuan',
    desc: 'Alamat kantor, peta & layanan admin',
    keywords: 'kontak hubungi bantuan faq alamat lokasi wa whatsapp',
    icon: 'phone',
  },
];

function DestIcon({ kind }: { kind: QuickDest['icon'] }) {
  switch (kind) {
    case 'home':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z" />
        </svg>
      );
    case 'car':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="16.5" cy="17.5" r="1.5" />
        </svg>
      );
    case 'promo':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      );
    case 'calendar':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );
    case 'camera':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
  }
}

export default function NotFoundInteractive({
  illustrationSrc = '/images/not-found-character.jpg',
  waPhone = '6281242099798',
}: {
  illustrationSrc?: string;
  waPhone?: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [hoverRoute, setHoverRoute] = useState<string>('');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUICK_DESTS.slice(0, 4);
    const hits = QUICK_DESTS.filter((d) =>
      `${d.label} ${d.desc} ${d.keywords}`.toLowerCase().includes(q)
    );
    return hits.length ? hits.slice(0, 4) : QUICK_DESTS.slice(0, 4);
  }, [query]);

  const noExactHit =
    query.trim().length > 0 &&
    !QUICK_DESTS.some((d) =>
      `${d.label} ${d.desc} ${d.keywords}`.toLowerCase().includes(query.trim().toLowerCase())
    );

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  }

  return (
    <div className="nf-v2-page">
      <div className="nf-v2-bg-grid" aria-hidden="true" />
      <div className="nf-v2-orb nf-v2-orb-1" aria-hidden="true" />
      <div className="nf-v2-orb nf-v2-orb-2" aria-hidden="true" />

      <div className="nf-v2-shell">
        {/* LEFT: INTERACTIVE CHARACTER STAGE */}
        <div
          className="nf-v2-art-col"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          <div className="nf-v2-404-ghost" aria-hidden="true">
            404
          </div>

          <div
            className="nf-v2-art-card"
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <img
              src={illustrationSrc}
              alt="Ilustrasi karakter driver HIFARA membantu mengarahkan rute kembali"
              className="nf-v2-art-img"
            />
            <div className="nf-v2-art-vignette" aria-hidden="true" />

            <div className="nf-v2-status-pill">
              <span className="nf-v2-radar-dot" aria-hidden="true" />
              <span>
                {hoverRoute ? `Arahkan ke ${hoverRoute} →` : 'GPS Concierge · Mencari Rute…'}
              </span>
            </div>

            <div className="nf-v2-badge-404" aria-hidden="true">
              <span>ERROR</span>
              <strong>404</strong>
            </div>
          </div>
        </div>

        {/* RIGHT: INTERACTIVE NAVIGATION & SEARCH */}
        <div className="nf-v2-copy-col">
          <div className="nf-v2-brand-row">
            <Link href="/" aria-label="HIFARA Beranda">
              <img src="/hifara-light.svg" alt="HIFARA" className="nf-v2-logo" />
            </Link>
            <span className="nf-v2-code-chip">Rute Tidak Ditemukan</span>
          </div>

          <h1>
            Ups! Sepertinya Kita <span className="gold-text">Keluar Jalur</span>
          </h1>
          <p className="nf-v2-desc">
            Halaman yang Anda tuju mungkin sudah dipindahkan atau tautannya keliru. Tenang - cari
            tujuan Anda di bawah atau biarkan tim kami mengantar kembali ke rute utama.
          </p>

          {/* Interactive Route Finder */}
          <div className="nf-v2-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Mau ke halaman mana? (mis. armada, promo, booking, drone...)"
              aria-label="Cari halaman tujuan"
            />
            {query && (
              <button
                type="button"
                className="nf-v2-search-clear"
                onClick={() => setQuery('')}
                aria-label="Hapus pencarian"
              >
                ×
              </button>
            )}
          </div>

          {noExactHit && (
            <small className="nf-v2-search-hint">
              Tidak ditemukan rute tepat untuk &ldquo;{query}&rdquo; - pilih tujuan populer di bawah:
            </small>
          )}

          <div className="nf-v2-grid">
            {filtered.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nf-v2-tile"
                onMouseEnter={() => setHoverRoute(item.label)}
                onMouseLeave={() => setHoverRoute('')}
              >
                <span className="nf-v2-tile-ico" aria-hidden="true">
                  <DestIcon kind={item.icon} />
                </span>
                <span className="nf-v2-tile-copy">
                  <strong>{item.label}</strong>
                  <small>{item.desc}</small>
                </span>
                <span className="nf-v2-tile-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>

          <div className="nf-v2-actions">
            <Link href="/" className="btn gold btn-shine">
              ← Kembali ke Beranda
            </Link>
            <button
              type="button"
              className="btn outline"
              onClick={() => router.back()}
            >
              Halaman Sebelumnya
            </button>
            <a
              href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                'Halo Admin HIFARA, saya butuh bantuan menemukan halaman layanan / armada.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn wa-price-btn"
            >
              <WhatsAppIcon size={16} />
              <span>Chat Admin WA</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
