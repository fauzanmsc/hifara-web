import type { Metadata, Viewport } from 'next';
import TopProgressBar from './components/TopProgressBar';
import FullscreenButton from './components/FullscreenButton';
import './style.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: {
    default: 'HIFARA Medan | Luxury Chauffeur, Alphard & Hiace Premio',
    template: '%s | HIFARA Medan',
  },
  description:
    'PT. Hilya Fatiyah Rachmat (Medan) — Layanan rental Toyota Alphard Executive & Hiace Premio VIP dengan pengemudi profesional untuk Medan, Bandara Kualanamu (KNO), Berastagi & Danau Toba.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <TopProgressBar />
        {children}
        <FullscreenButton />
      </body>
    </html>
  );
}
