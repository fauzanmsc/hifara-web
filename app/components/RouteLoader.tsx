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
        <div className="admin-fast-pill">
          <span className="admin-fast-spinner" aria-hidden="true" />
          <span>Memuat...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="page-loader-simple" role="status" aria-live="polite" aria-label="Memuat halaman">
      <div className="simple-spinner" />
    </div>
  );
}
