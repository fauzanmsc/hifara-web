import type { Metadata } from 'next';
import '../../styles/auth.css';
import { AuthForm } from '../../_views/AuthView';
import { buildRouteMetadata, type Search, val } from '../../_views/shared';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return buildRouteMetadata({ params: Promise.resolve({ path: ['masuk'] }) });
}

export default async function AdminMasukPage({ searchParams }: { searchParams: Promise<Search> }) {
  const q = await searchParams;
  return <AuthForm mode="admin" q={q} notice={val(q, 'pesan')} />;
}
