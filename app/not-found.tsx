import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-aura" aria-hidden="true" />
      <div className="notfound-card">
        <div className="notfound-compass" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
          </svg>
        </div>

        <div className="notfound-code">404</div>
        <span className="eyebrow">Rute Tujuan Tidak Ditemukan</span>
        <h1>Sepertinya Kita Keluar Jalur</h1>
        <p className="notfound-desc">
          Halaman atau data armada yang Anda cari mungkin telah dipindahkan, belum dipublikasikan,
          atau memerlukan izin akses. Tenang — tim supir kami siap mengantar Anda kembali.
        </p>

        <div className="notfound-quick-grid">
          <Link href="/" className="nf-route-tile">
            <strong>Beranda</strong>
            <small>Kembali ke halaman utama</small>
          </Link>
          <Link href="/armada" className="nf-route-tile">
            <strong>Katalog Armada</strong>
            <small>Alphard &amp; Hiace Premio</small>
          </Link>
          <Link href="/reservasi" className="nf-route-tile">
            <strong>Cek Jadwal</strong>
            <small>Booking online Medan</small>
          </Link>
          <Link href="/kontak" className="nf-route-tile">
            <strong>Chat Admin WA</strong>
            <small>Hubungi tim kami 24/7</small>
          </Link>
        </div>

        <div className="actions" style={{ justifyContent: 'center', marginTop: 24 }}>
          <Link href="/" className="btn gold btn-shine">
            ← Kembali ke Beranda
          </Link>
          <Link href="/armada" className="btn outline">
            Jelajahi Armada
          </Link>
        </div>
      </div>
    </div>
  );
}
