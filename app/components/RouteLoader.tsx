'use client';
import { usePathname } from 'next/navigation';

export default function RouteLoader() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return (
      <div className="admin-fast-loader" role="status" aria-live="polite" aria-label="Memuat halaman admin">
        <div className="admin-fast-bar">
          <div className="route-loader-glow" />
        </div>
        <div className="admin-loader-card">
          <div className="admin-loader-orbit" aria-hidden="true">
            <span className="admin-orbit-outer" />
            <span className="admin-orbit-inner" />
            <span className="admin-orbit-core" />
          </div>
          <div className="admin-loader-copy">
            <strong>Memuat Data</strong>
            <span className="admin-loader-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="admin-loader-track" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-loader-simple hfr-brand-loader" role="status" aria-live="polite" aria-label="Memuat halaman HIFARA">
      <div className="hfr-loader-stage">
        <div className="hfr-loader-orbit" aria-hidden="true">
          <span className="hfr-loader-line-outer" />
          <span className="hfr-loader-line-inner" />
          <span className="hfr-loader-aura" />
          <img
            src="/images/logomark-hifara-light.svg"
            alt="HIFARA"
            className="hfr-loader-mark"
          />
        </div>
        <div className="hfr-loader-bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
