'use client';
export default function ErrorPage({reset}:{reset:()=>void}){return <main className="wrap section"><div className="card"><h1>Halaman belum dapat dimuat</h1><p>Periksa koneksi database atau coba lagi. Jika masalah berlanjut, hubungi pengelola HIFARA.</p><button onClick={reset}>Coba lagi</button> <a href="/">Kembali ke beranda</a></div></main>}
