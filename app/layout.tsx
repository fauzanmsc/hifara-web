import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import { site } from '../lib/db';
import TopProgressBar from './components/TopProgressBar';
import FullscreenButton from './components/FullscreenButton';
import './styles/global.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#060c18',
};

const defaultTitle = 'Hifara Car Rental & Travel';
const defaultDesc =
  'Rental Toyota Alphard, Hiace Premio, Innova & Mercedes-Benz dengan driver profesional untuk tour, mobilitas bisnis, wedding & antar-jemput bandara.';

export const metadata: Metadata = {
  metadataBase: new URL(site()),
  title: {
    default: defaultTitle,
    template: '%s | Hifara Car Rental & Travel',
  },
  description: defaultDesc,
  applicationName: 'Hifara Car Rental & Travel',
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
    siteName: 'Hifara Car Rental & Travel',
    title: defaultTitle,
    description: defaultDesc,
    images: [
      {
        url: `/api/og?title=${encodeURIComponent(defaultTitle)}&desc=${encodeURIComponent(defaultDesc)}&tag=${encodeURIComponent('HIFARA CAR RENTAL & TRAVEL')}`,
        width: 1200,
        height: 630,
        alt: defaultTitle,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDesc,
    images: [
      `/api/og?title=${encodeURIComponent(defaultTitle)}&desc=${encodeURIComponent(defaultDesc)}&tag=${encodeURIComponent('HIFARA CAR RENTAL & TRAVEL')}`,
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable}`}
    >
      <body>
        <TopProgressBar />
        {children}
        <FullscreenButton />
      </body>
    </html>
  );
}
