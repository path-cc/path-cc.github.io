import type { Metadata } from 'next';
import { listingMetadata } from '@/utils/metadata';
import ReportPage from '@/app/nairr/_components/ReportPage';
import { getNairrReport } from '@/app/nairr/_lib/reports';

const report = getNairrReport('report');

export const metadata: Metadata = listingMetadata(
  report.title,
  'Early results from training machine learning model ensembles across the OSPool and NAIRR Pilot resources from a single HTCondor access point.',
  '/nairr/initial_report/report/'
);

export default function Page() {
  return <ReportPage report={report} />;
}
