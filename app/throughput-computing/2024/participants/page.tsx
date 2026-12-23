import type { Metadata } from 'next';
import ContentPage from '@/components/ContentPage';
import { listingMetadata } from '@/utils/metadata';
import ParticipantsTable from '../../_components/ParticipantsTable';

export const metadata: Metadata = listingMetadata(
  'HTC24 Participants',
  'The people and institutions that took part in HTC24.',
  '/throughput-computing/2024/participants/'
);

export default function Page() {
  return (
    <ContentPage title='HTC24 Participants'>
      <ParticipantsTable year={2024} showState />
    </ContentPage>
  );
}
