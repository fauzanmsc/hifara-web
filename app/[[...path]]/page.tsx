import type { Metadata } from 'next';
import { PublicPage } from '../_views/PublicSite';
import { buildRouteMetadata, type Search } from '../_views/shared';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}): Promise<Metadata> {
  return buildRouteMetadata({ params });
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<Search>;
}) {
  const [{ path = [] }, q] = await Promise.all([params, searchParams]);
  return <PublicPage path={path} q={q} />;
}
