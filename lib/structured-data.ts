import { site } from './db';

export function buildLocalBusinessJsonLd({
  phone = '+6281242099798',
  email = 'reservasi@hifara.id',
  address = 'Medan, Sumatera Utara, Indonesia',
}: {
  phone?: string;
  email?: string;
  address?: string;
} = {}) {
  const baseUrl = site();
  const formattedPhone = phone.startsWith('+') ? phone : `+${phone.replace(/\D/g, '')}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    name: 'Hifara Car Rental & Travel',
    legalName: 'PT. Hilya Fatiyah Rachmat',
    url: baseUrl,
    logo: `${baseUrl}/icon-256.png`,
    image: `${baseUrl}/images/hero-alphard.jpg`,
    description:
      'Rental Toyota Alphard & Hiace Premio VIP lengkap dengan supir profesional untuk Medan, Bandara Kualanamu (KNO), Berastagi & Danau Toba.',
    telephone: formattedPhone,
    email,
    priceRange: 'Rp$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: address,
      addressLocality: 'Medan',
      addressRegion: 'Sumatera Utara',
      addressCountry: 'ID',
    },
    areaServed: [
      { '@type': 'City', name: 'Medan' },
      { '@type': 'AdministrativeArea', name: 'Sumatera Utara' },
      { '@type': 'Place', name: 'Bandara Internasional Kualanamu (KNO)' },
      { '@type': 'Place', name: 'Berastagi' },
      { '@type': 'Place', name: 'Danau Toba' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
  };
}

export function buildFaqJsonLd(items: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
