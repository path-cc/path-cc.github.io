import type { Metadata } from 'next';
import { listingMetadata } from '@/utils/metadata';
import ReportPage from '@/app/nairr/_components/ReportPage';
import { getNairrReport } from '@/app/nairr/_lib/reports';

const report = getNairrReport('final-report');

export const metadata: Metadata = listingMetadata(
  report.title,
  'Final report on training protein language model ensembles across the OSPool and NAIRR Pilot resources from a single HTCondor access point.',
  '/nairr/final-report/'
);

export default function Page() {
  return <ReportPage report={report} />;
}
