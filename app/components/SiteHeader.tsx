'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

type NavEntry = {
  href: string;
  label: string;
  icon: 'home' | 'car' | 'package' | 'promo' | 'camera' | 'briefcase' | 'gallery' | 'info' | 'phone' | 'faq';
};

const navEntries: NavEntry[] = [
  { href: '/', label: 'Beranda', icon: 'home' },
  { href: '/armada', label: 'Armada', icon: 'car' },
  { href: '/paket-rental', label: 'Paket', icon: 'package' },
  { href: '/promo', label: 'Promo', icon: 'promo' },
  { href: '/layanan-tambahan', label: 'Layanan', icon: 'camera' },
  { href: '/perusahaan', label: 'Korporat', icon: 'briefcase' },
  { href: '/kemitraan-r2r', label: 'Mitra R2R', icon: 'briefcase' },
  { href: '/tentang-kami', label: 'Tentang', icon: 'info' },
  { href: '/kontak', label: 'Kontak', icon: 'phone' },
];

const mobileGridEntries: NavEntry[] = [
  ...navEntries,
  { href: '/faq', label: 'FAQ', icon: 'faq' },
];

function NavTileIcon({ name }: { name: NavEntry['icon'] }) {
  switch (name) {
    case 'home':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z" />
        </svg>
      );
    case 'car':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 17h14l1-5-2.5-5h-11L4 12z" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="16.5" cy="17.5" r="1.5" />
        </svg>
      );
    case 'package':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="M12 12 20 7.5M12 12v9M12 12 4 7.5" />
        </svg>
      );
    case 'promo':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      );
    case 'camera':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        </svg>
      );
    case 'gallery':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      );
    case 'info':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      );
    case 'phone':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );
  }
}

export default function SiteHeader({
  loggedIn,
  isAdmin = false,
  userName = '',
}: {
  loggedIn: boolean;
  isAdmin?: boolean;
  userName?: string;
}) {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');

  const accountHref = loggedIn ? (isAdmin ? '/admin' : '/akun') : '/masuk';
  const accountLabel = loggedIn
    ? isAdmin
      ? 'Dashboard Admin'
      : userName
      ? userName.split(' ')[0]
      : 'Dashboard Saya'
    : 'Masuk';
  const initials = (userName || (isAdmin ? 'AD' : 'HF'))
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() || '')
    .join('');

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="wrap header-inner">
          <Link className="brand" href="/" aria-label="HIFARA Beranda">
            <img
              className="brand-logo"
              src="/hifara-light.svg"
              alt="HIFARA - PT. Hilya Fatiyah Rachmat"
            />
          </Link>

          <nav className="nav" aria-label="Menu utama">
            {navEntries.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-item ${isActive(item.href) ? 'active' : ''}`}
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="header-cta">
            <Link href="/reservasi" className="btn gold btn-shine header-book-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              <span>Pesan Sekarang</span>
            </Link>

            <Link
              href={accountHref}
              className={`nav-account ${
                isActive('/akun') || isActive('/admin') || isActive('/masuk') ? 'active' : ''
              }`}
            >
              {loggedIn ? (
                <span className="nav-account-avatar" aria-hidden="true">
                  {initials}
                </span>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <polyline points="10 17 15 12 10 7" />
                  <line x1="15" y1="12" x2="3" y2="12" />
                </svg>
              )}
              <span>{accountLabel}</span>
            </Link>

            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className={`hamburger ${menuOpen ? 'open' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="modal-backdrop mobile-menu-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi cepat"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <div className="mobile-menu-card mobile-grid-popup">
            <div className="mobile-popup-glow" aria-hidden="true" />
            <div className="mobile-menu-head">
              <div className="mobile-head-brand">
                <img className="brand-logo" src="/hifara-light.svg" alt="HIFARA" />
                <span className="mobile-live-tag">
                  <span className="wa-status-pulse" /> Medan · 24/7
                </span>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Tutup menu"
                onClick={() => setMenuOpen(false)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="mobile-grid-caption">Navigasi Utama</div>

            <nav className="mobile-grid-menu" aria-label="Menu grid">
              {mobileGridEntries.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{ animationDelay: `${idx * 28}ms` }}
                  className={`mobile-grid-tile ${isActive(item.href) ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="mobile-tile-icon" aria-hidden="true">
                    <NavTileIcon name={item.icon} />
                  </span>
                  <span className="mobile-tile-label">{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="mobile-drawer-foot mobile-popup-foot">
              <Link href="/reservasi" className="btn gold btn-shine" onClick={() => setMenuOpen(false)}>
                Pesan Sekarang
              </Link>
              <Link href={accountHref} className="btn outline" onClick={() => setMenuOpen(false)}>
                {loggedIn
                  ? isAdmin
                    ? 'Dashboard Admin'
                    : 'Dashboard Saya'
                  : 'Masuk / Daftar'}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
