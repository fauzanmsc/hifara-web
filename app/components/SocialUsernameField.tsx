'use client';
import { useState } from 'react';

type PlatformKey = 'instagram' | 'tiktok' | 'facebook' | 'youtube';

const PLATFORM_META: Record<
  PlatformKey,
  { label: string; prefixDisplay: string; baseUrl: string; placeholder: string }
> = {
  instagram: {
    label: 'Instagram',
    prefixDisplay: 'instagram.com/',
    baseUrl: 'https://instagram.com/',
    placeholder: 'hifara.id',
  },
  tiktok: {
    label: 'TikTok',
    prefixDisplay: 'tiktok.com/@',
    baseUrl: 'https://tiktok.com/@',
    placeholder: 'hifara.id',
  },
  facebook: {
    label: 'Facebook',
    prefixDisplay: 'facebook.com/',
    baseUrl: 'https://facebook.com/',
    placeholder: 'hifara.id',
  },
  youtube: {
    label: 'YouTube',
    prefixDisplay: 'youtube.com/@',
    baseUrl: 'https://youtube.com/@',
    placeholder: 'hifara',
  },
};

export function extractSocialUsername(raw: string, platform: PlatformKey): string {
  const s = (raw || '').trim();
  if (!s) return '';
  // Jika sudah berupa URL lengkap, ekstrak segmen username-nya
  try {
    if (/^https?:\/\//i.test(s) || /^[a-z0-9.-]+\.[a-z]{2,}\//i.test(s)) {
      const u = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s);
      const seg = u.pathname.replace(/^\/+|\/+$/g, '').split('/')[0] || '';
      return seg.replace(/^@+/, '').trim();
    }
  } catch {
    /* fallback */
  }
  return s
    .replace(/^https?:\/\/(www\.)?(instagram|tiktok|facebook|fb|youtube)\.com\//i, '')
    .replace(/^\/+|\/+$/g, '')
    .replace(/^@+/, '')
    .trim();
}

export default function SocialUsernameField({
  name,
  platform,
  defaultValue = '',
}: {
  name: string;
  platform: PlatformKey;
  defaultValue?: string;
}) {
  const meta = PLATFORM_META[platform];
  const [username, setUsername] = useState(() => extractSocialUsername(defaultValue, platform));

  const clean = extractSocialUsername(username, platform).replace(/\s+/g, '');
  const fullUrl = clean ? `${meta.baseUrl}${clean}` : '';

  return (
    <div className="social-user-field">
      <input type="hidden" name={name} value={fullUrl} />
      <div className="social-user-head">
        <span>Username {meta.label}</span>
        {fullUrl && (
          <a href={fullUrl} target="_blank" rel="noreferrer" className="social-user-preview">
            Buka Link ↗
          </a>
        )}
      </div>
      <div className="social-user-input-group">
        <span className="social-user-prefix">{meta.prefixDisplay}</span>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onBlur={() => setUsername(clean)}
          placeholder={meta.placeholder}
          aria-label={`Username ${meta.label}`}
        />
      </div>
      <small className="social-user-url-hint">
        {fullUrl ? fullUrl : `Otomatis menjadi ${meta.baseUrl}${meta.placeholder}`}
      </small>
    </div>
  );
}
