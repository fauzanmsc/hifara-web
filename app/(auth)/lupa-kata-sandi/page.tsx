import type { Metadata } from 'next';
import { AuthForm } from '../../_views/AuthView';
import { buildRouteMetadata, type Search, val } from '../../_views/shared';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return buildRouteMetadata({ params: Promise.resolve({ path: ['masuk'] }) });
}

export default async function LupaKataSandiPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const q = await searchParams;
  return <AuthForm mode="reset" q={q} notice={val(q, 'pesan')} />;
}
