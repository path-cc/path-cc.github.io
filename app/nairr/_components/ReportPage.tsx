import ContentPage from '@/components/ContentPage';
import DocumentContent from '@/components/DocumentContent';
import type { NairrReport } from '../_lib/reports';

/** A NAIRR report: the title and the kramdown-flavoured body. */
export default function ReportPage({ report }: { report: NairrReport }) {
  return (
    <ContentPage title={report.title}>
      <DocumentContent source={report.body} format='markdown' />
    </ContentPage>
  );
}
