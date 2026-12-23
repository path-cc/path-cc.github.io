import type { Metadata } from 'next';
import ContentPage from '@/components/ContentPage';
import { listingMetadata } from '@/utils/metadata';
import ParticipantsTable from '../../_components/ParticipantsTable';

export const metadata: Metadata = listingMetadata(
  'HTC23 Participants',
  'The people and institutions that took part in HTC23.',
  '/throughput-computing/2023/participants/'
);

export default function Page() {
  return (
    <ContentPage title='HTC23 Participants'>
      <ParticipantsTable year={2023} />
    </ContentPage>
  );
}
