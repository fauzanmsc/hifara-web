import type { Metadata } from 'next';
import '../../styles/portal.css';
import { Admin } from '../../_views/AdminPortal';
import { buildRouteMetadata, type Search } from '../../_views/shared';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return buildRouteMetadata({ params: Promise.resolve({ path: ['admin'] }) });
}

export default async function AdminPage({
  params,
  searchParams,
}: {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<Search>;
}) {
  const [{ path = [] }, q] = await Promise.all([params, searchParams]);
  return <Admin path={['admin', ...path]} q={q} />;
}
