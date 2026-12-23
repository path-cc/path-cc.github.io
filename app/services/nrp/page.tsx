import type { Metadata } from 'next';
import { listingMetadata } from '@/utils/metadata';
import { SERVICES } from '../_data/services';
import { getOrgUsage, getProjectRows, getUsageTotals, orNull, retryOnce, type NrpSnapshot } from './_lib/nrpData';
import NrpView from './view';

const service = SERVICES.find((s) => s.href === '/services/nrp/')!;

export const metadata: Metadata = listingMetadata(service.title, service.metaDescription, service.href);

/**
 * The page's data as of the build. The browser fetches live data and falls
 * back to this when the live sources are unreachable. A source that fails
 * here is `null`, so the build never fails on it.
 */
async function getSnapshot(): Promise<NrpSnapshot> {
  const [projects, totals, orgs] = await Promise.all([
    orNull(retryOnce(getProjectRows)),
    getUsageTotals(),
    getOrgUsage(),
  ]);
  return { date: new Date().toISOString(), projects, totals, orgs };
}

export default async function NrpPage() {
  return <NrpView snapshot={await getSnapshot()} />;
}
