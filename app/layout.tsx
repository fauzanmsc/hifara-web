import type { Metadata, Viewport } from 'next';
import { site } from '../lib/db';
import TopProgressBar from './components/TopProgressBar';
import FullscreenButton from './components/FullscreenButton';
import './style.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#060c18',
};

const defaultTitle = 'HIFARA Medan — Sewa Alphard & Hiace Premio VIP';
const defaultDesc =
  'Rental Toyota Alphard & Hiace Premio dengan chauffeur profesional di Medan, Kualanamu (KNO), Berastagi & Danau Toba.';

export const metadata: Metadata = {
  metadataBase: new URL(site()),
  title: {
    default: defaultTitle,
    template: '%s | HIFARA Medan',
  },
  description: defaultDesc,
  applicationName: 'HIFARA Medan',
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '128x128' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'HIFARA Medan',
    title: defaultTitle,
    description: defaultDesc,
    images: [
      {
        url: `/api/og?title=${encodeURIComponent('Sewa Alphard & Hiace VIP Medan')}&desc=${encodeURIComponent(defaultDesc)}&tag=${encodeURIComponent('HIFARA MEDAN')}`,
        width: 1200,
        height: 630,
        alt: 'HIFARA Medan — Sewa Alphard & Hiace Premio VIP',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDesc,
    images: [
      `/api/og?title=${encodeURIComponent('Sewa Alphard & Hiace VIP Medan')}&desc=${encodeURIComponent(defaultDesc)}&tag=${encodeURIComponent('HIFARA MEDAN')}`,
    ],
  },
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
