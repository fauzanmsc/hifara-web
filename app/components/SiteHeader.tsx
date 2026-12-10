'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const navLinks = [
  ['/', 'Beranda'],
  ['/armada', 'Armada'],
  ['/paket-rental', 'Paket'],
  ['/dokumentasi', 'Layanan'],
  ['/korporat', 'Korporat'],
  ['/galeri', 'Galeri'],
  ['/tentang-kami', 'Tentang'],
  ['/kontak', 'Kontak'],
];

const mobileExtraLinks = [['/faq', 'FAQ']];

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

  const navMapped = navLinks.map(([h, t]) => [h === '/korporat' ? '/perusahaan' : h, t] as const);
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
              alt="HIFARA — PT. Hilya Fatiyah Rachmat"
            />
          </Link>

          <nav className="nav" aria-label="Menu utama">
            {navMapped.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className={`nav-item ${isActive(href) ? 'active' : ''}`}
              >
                <span>{label}</span>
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
          aria-label="Navigasi seluler"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <div className="mobile-menu-card">
            <div className="mobile-menu-head">
              <img className="brand-logo" src="/hifara-light.svg" alt="HIFARA" />
              <button
                type="button"
                className="modal-close"
                aria-label="Tutup menu"
                onClick={() => setMenuOpen(false)}
              >
                ×
              </button>
            </div>
            <nav className="mobile-menu-links">
              {[...navMapped, ...mobileExtraLinks].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className={isActive(href) ? 'active' : ''}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="mobile-menu-foot">
              <Link href="/reservasi" className="btn gold" onClick={() => setMenuOpen(false)}>
                Pesan Sekarang
              </Link>
              <Link href={accountHref} className="btn outline" onClick={() => setMenuOpen(false)}>
                {loggedIn
                  ? isAdmin
                    ? 'Buka Dashboard Admin'
                    : 'Buka Dashboard Saya'
                  : 'Masuk / Daftar'}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
