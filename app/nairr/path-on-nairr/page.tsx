import type { Metadata } from 'next';
import { listingMetadata } from '@/utils/metadata';
import ReportPage from '@/app/nairr/_components/ReportPage';
import { getNairrReport } from '@/app/nairr/_lib/reports';

const report = getNairrReport('path-on-nairr');

export const metadata: Metadata = listingMetadata(
  report.title,
  'How PATh is profiling machine learning training and inference across distributed, heterogeneous resources, using protein AI as the example.',
  '/nairr/path-on-nairr/'
);

export default function Page() {
  return <ReportPage report={report} />;
}
