import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';

const SAFE_IMAGES: Record<string, string> = {
  hero: 'images/hero-alphard.jpg',
  alphard: 'images/alphard-executive.jpg',
  pearl: 'images/alphard-pearl.jpg',
  hiace: 'images/hiace-premio-vip.jpg',
  innova: 'images/innova-reborn-zenix.jpg',
  mercedes: 'images/mercedes-benz-vip.jpg',
  interior: 'images/mercedes-benz-sclass.jpg',
  corporate: 'images/chauffeur-corporate.jpg',
  photo: 'images/addon-photography.jpg',
  video: 'images/addon-videography.jpg',
};

async function readDataUri(relPath: string, mime: string) {
  try {
    const abs = path.join(process.cwd(), 'public', relPath);
    const buf = await readFile(abs);
    return `data:${mime};base64,${buf.toString('base64')}`;
  } catch {
    return '';
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get('title') || 'Hifara Car Rental & Travel').slice(0, 80);
  const desc = (
    searchParams.get('desc') ||
    'Rental Toyota Alphard & Hiace Premio dengan driver profesional untuk kebutuhan bisnis, wisata, wedding & antar-jemput bandara.'
  ).slice(0, 155);
  const tag = (searchParams.get('tag') || 'HIFARA CAR RENTAL & TRAVEL').slice(0, 36).toUpperCase();
  const imgKey = searchParams.get('img') || 'hero';
  const photoRel = SAFE_IMAGES[imgKey] || SAFE_IMAGES.hero;

  const [logoData, photoData] = await Promise.all([
    readDataUri('icon-256.png', 'image/png'),
    readDataUri(photoRel, 'image/jpeg'),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '48px 54px',
          background: 'linear-gradient(135deg, #040812 0%, #0b162a 55%, #060d1c 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle Gold Ambient Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-140px',
            right: '-100px',
            width: '520px',
            height: '520px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(240, 207, 112, 0.22) 0%, rgba(240, 207, 112, 0) 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-180px',
            left: '-80px',
            width: '480px',
            height: '480px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201, 162, 75, 0.14) 0%, rgba(201, 162, 75, 0) 70%)',
          }}
        />

        {/* Top Brand & Tag Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {logoData ? (
              <img
                src={logoData}
                width={58}
                height={58}
                style={{
                  borderRadius: '15px',
                  border: '1.5px solid rgba(240, 207, 112, 0.45)',
                }}
              />
            ) : null}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '24px',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: '#f8df87',
                }}
              >
                HIFARA
              </span>
              <span
                style={{
                  fontSize: '13px',
                  color: '#94a3b8',
                  letterSpacing: '0.06em',
                }}
              >
                PT. HILYA FATIYAH RACHMAT · MEDAN
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(240, 207, 112, 0.14)',
              border: '1px solid rgba(240, 207, 112, 0.45)',
              color: '#f8df87',
              fontSize: '14px',
              fontWeight: 700,
              letterSpacing: '0.1em',
            }}
          >
            ✦ {tag}
          </div>
        </div>

        {/* Main Split Content */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '40px',
            width: '100%',
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '610px',
              gap: '18px',
            }}
          >
            <div
              style={{
                fontSize: title.length > 36 ? '44px' : '52px',
                fontWeight: 800,
                lineHeight: 1.12,
                color: '#ffffff',
                letterSpacing: '-0.02em',
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: '21px',
                lineHeight: 1.5,
                color: '#cbd5e1',
                fontWeight: 400,
              }}
            >
              {desc}
            </div>
          </div>

          {/* Right Framed Luxury Preview */}
          <div
            style={{
              display: 'flex',
              width: '440px',
              height: '310px',
              borderRadius: '26px',
              overflow: 'hidden',
              border: '2px solid rgba(240, 207, 112, 0.42)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6)',
              background: '#0d182d',
              position: 'relative',
            }}
          >
            {photoData ? (
              <img
                src={photoData}
                width={440}
                height={310}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            ) : null}
          </div>
        </div>

        {/* Footer Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingTop: '18px',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', gap: '12px' }}>
            {['Toyota Alphard', 'Hiace Premio VIP', 'Driver Profesional'].map((chip) => (
              <span
                key={chip}
                style={{
                  padding: '8px 16px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  color: '#e2e8f0',
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                {chip}
              </span>
            ))}
          </div>

          <span
            style={{
              fontSize: '16px',
              fontWeight: 700,
              color: '#f8df87',
              letterSpacing: '0.04em',
            }}
          >
            hifara-web.vercel.app
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
