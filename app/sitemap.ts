import type { MetadataRoute } from 'next';
import { configured, publicRows, site } from '../lib/db';
import { showcasePackages, showcaseVehicles } from '../lib/showcase';

const STATIC_PATHS: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/armada', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/paket-rental', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/promo', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/reservasi', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/layanan-tambahan', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/perusahaan', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/kemitraan-r2r', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/galeri', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/tentang-kami', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/faq', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/kontak', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/syarat-ketentuan', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/kebijakan-privasi', changeFrequency: 'yearly', priority: 0.4 },
  { path: '/kebijakan-pembatalan', changeFrequency: 'yearly', priority: 0.4 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = site();
  const now = new Date();

  const fleetSlugs = new Set<string>(showcaseVehicles.map((v) => v.slug));
  const pkgSlugs = new Set<string>(showcasePackages.map((p) => p.slug));

  if (configured()) {
    try {
      const [dbFleet, dbPackages] = await Promise.all([
        publicRows('fleet', 'slug,active'),
        publicRows('packages', 'slug,active'),
      ]);
      for (const f of dbFleet as Array<{ slug?: string; active?: boolean }>) {
        if (f.active !== false && f.slug) fleetSlugs.add(String(f.slug));
      }
      for (const p of dbPackages as Array<{ slug?: string; active?: boolean }>) {
        if (p.active !== false && p.slug) pkgSlugs.add(String(p.slug));
      }
    } catch {
      // Fallback safely to static showcase catalog if DB is unavailable during build
    }
  }

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((item) => ({
    url: `${baseUrl}${item.path}`,
    lastModified: now,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  const fleetEntries: MetadataRoute.Sitemap = Array.from(fleetSlugs).map((slug) => ({
    url: `${baseUrl}/armada/${encodeURIComponent(slug)}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const pkgEntries: MetadataRoute.Sitemap = Array.from(pkgSlugs).map((slug) => ({
    url: `${baseUrl}/paket-rental/${encodeURIComponent(slug)}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticEntries, ...fleetEntries, ...pkgEntries];
}
