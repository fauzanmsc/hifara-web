'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="modal-backdrop">
      <div className="modal-card modal-alert tone-warning">
        <div className="modal-icon" aria-hidden="true">!</div>
        <h3>Halaman Belum Dapat Dimuat</h3>
        <p className="modal-text">
          Periksa koneksi database atau coba muat ulang. Jika masalah berlanjut, hubungi pengelola HIFARA.
        </p>
        <div className="modal-actions">
          <button type="button" className="btn gold" onClick={reset}>
            Coba Lagi
          </button>
          <a className="btn light" href="/">
            Kembali ke Beranda
          </a>
        </div>
      </div>
    </div>
  );
}
