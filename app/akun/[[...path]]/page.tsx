import type { Metadata } from 'next';
import '../../styles/portal.css';
import { Customer } from '../../_views/CustomerPortal';
import { buildRouteMetadata, type Search } from '../../_views/shared';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return buildRouteMetadata({ params: Promise.resolve({ path: ['akun'] }) });
}

export default async function AkunPage({
  params,
  searchParams,
}: {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<Search>;
}) {
  const [{ path = [] }, q] = await Promise.all([params, searchParams]);
  return <Customer path={['akun', ...path]} q={q} />;
}
