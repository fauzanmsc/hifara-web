import type { Metadata } from 'next';
import { VerifyEmailView } from '../../_views/AuthView';
import { buildRouteMetadata, type Search, val } from '../../_views/shared';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return buildRouteMetadata({ params: Promise.resolve({ path: ['daftar'] }) });
}

export default async function VerifikasiEmailPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const q = await searchParams;
  return <VerifyEmailView notice={val(q, 'pesan')} />;
}
