import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ExportedImage from 'next-image-export-optimizer';
import { Box, Grid, Typography } from '@mui/material';
import {
  eventMetadata,
  formatEventDate,
  isUpcoming,
  type BackendEvent,
} from '@chtc/web-components/content';
import MarkdownContainer from '@/components/MarkdownContainer';
import Panel from '@/components/Panel';
import PostLayout from '@/components/PostLayout';
import { eventHref, getSiteEvents } from '@/utils/events';
import { CONTENT_IMAGE_STYLE } from '@/utils/images';
import { getLegacyEvents } from '@/utils/legacyEvents';
import { withMetaDescription } from '@/utils/metadata';
import { PATH_SITE } from '@/site.config';

type Params = { params: Promise<{ slug: string[] }> };

export async function generateStaticParams() {
  const events = [...(await getSiteEvents()), ...getLegacyEvents()];
  return events.map((event) => ({ slug: event.slug }));
}

/**
 * Params can arrive percent-encoded (one event file name contains a space),
 * so both sides are compared decoded.
 */
const slugKey = (slug: string[]) =>
  slug.map((part) => decodeURIComponent(part)).join('/');

async function getEventBySlug(slug: string[]): Promise<BackendEvent | undefined> {
  const key = slugKey(slug);
  const events = [...(await getSiteEvents()), ...getLegacyEvents()];
  return events.find((event) => slugKey(event.slug) === key);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: 'Event Not Found' };
  return withMetaDescription(
    eventMetadata(event, {
      path: eventHref(event),
      site: PATH_SITE,
    }),
    event.excerpt
  );
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) notFound();

  return (
    <PostLayout
      title={event.title}
      byline={isUpcoming(event) ? 'Upcoming Event' : 'Past Event'}
      date={formatEventDate(event.start_date, event.end_date)}
      maxWidth={event.sidebar ? 'lg' : 'md'}
    >
      {event.banner && (
        <Box sx={{ mb: 4 }}>
          {/*
            Banners range from wide event artwork to ordinary photos, so the
            image keeps its own aspect ratio up to a height cap instead of
            being forced into one crop.
          */}
          <ExportedImage
            src={event.banner.path}
            alt={event.banner.alt}
            width={1200}
            height={400}
            // Full width of the `lg` container.
            sizes='(max-width: 1200px) 100vw, 1152px'
            priority
            style={{ ...CONTENT_IMAGE_STYLE, display: 'block', width: '100%', maxHeight: 480, objectFit: 'cover' }}
          />
          {event.banner.credit && (
            <Typography variant='caption' component='p' color='text.secondary' sx={{ mt: 0.5 }}>
              {event.banner.credit}
            </Typography>
          )}
        </Box>
      )}

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: event.sidebar ? 8 : 12 }}>
          <MarkdownContainer content={event.content} />
        </Grid>
        {event.sidebar && (
          <Grid size={{ xs: 12, md: 4 }}>
            <Panel>
              <MarkdownContainer content={event.sidebar} headingIdPrefix='sidebar-' />
            </Panel>
          </Grid>
        )}
        {event.endblock && (
          <Grid size={{ xs: 12 }}>
            <MarkdownContainer content={event.endblock} headingIdPrefix='end-' />
          </Grid>
        )}
      </Grid>
    </PostLayout>
  );
}
