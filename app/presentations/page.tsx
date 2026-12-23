import ContentPage from '@/components/ContentPage';
import { PresentationGrid } from '@/components/PresentationGrid';
import { getSitePresentations } from '@/utils/presentations';
import { listingMetadata } from '@/utils/metadata';

export const metadata = listingMetadata(
  'Presentations',
  'Slides, recordings and talks from the Partnership to Advance Throughput Computing (PATh) and the wider high throughput computing community.',
  '/presentations'
);

export default async function Page() {
  const presentations = await getSitePresentations();

  return (
    <ContentPage title='Presentations' maxWidth='xl'>
      <PresentationGrid presentations={presentations} />
    </ContentPage>
  );
}
