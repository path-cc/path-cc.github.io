import { Box, Grid } from '@mui/material';
import { splitEvents, type BackendEvent } from '@chtc/web-components/content';
import ContentPage from '@/components/ContentPage';
import EventListingCard from '@/components/EventListingCard';
import { Heading } from '@/components/Prose';
import { getSiteEvents } from '@/utils/events';
import { listingMetadata } from '@/utils/metadata';

export const metadata = listingMetadata(
  'Events',
  'Upcoming and past workshops, trainings, webinars and conferences hosted by or involving the Partnership to Advance Throughput Computing (PATh).',
  '/events'
);

type EventSectionProps = {
  title: string;
  events: BackendEvent[];
  /** Show the first event as a large card. */
  featureFirst?: boolean;
};

function EventSection({ title, events, featureFirst = false }: EventSectionProps) {
  if (events.length === 0) return null;
  return (
    <Box component='section' sx={{ mb: 5 }}>
      <Heading level={2}>{title}</Heading>
      <Grid container spacing={2}>
        {events.map((event, index) => (
          <Grid
            key={event.slug.join('/')}
            size={featureFirst && index === 0 ? 12 : { xs: 12, sm: 6, lg: 4 }}
          >
            <EventListingCard event={event} headingComponent='h3' featured={featureFirst && index === 0} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default async function Page() {
  const { upcoming, past } = splitEvents(await getSiteEvents());

  return (
    <ContentPage title='Events' maxWidth='xl'>
      <EventSection title='Upcoming Events' events={upcoming} featureFirst />
      <EventSection title='Past Events' events={past} featureFirst={upcoming.length === 0} />
    </ContentPage>
  );
}
