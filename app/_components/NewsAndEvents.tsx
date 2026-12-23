import type { ReactNode } from 'react';
import { Box, Grid, Stack, Typography } from '@mui/material';
import type { BackendArticle, BackendEvent } from '@chtc/web-components/content';
import ArticleListingCard from '@/components/ArticleListingCard';
import EventListingCard from '@/components/EventListingCard';

/** A column is a third of the `lg` container on desktop, half on tablets. */
const COLUMN_SIZES = '(max-width: 900px) 100vw, (max-width: 1200px) 50vw, 384px';

const CARD_PROPS = { headingComponent: 'h4', imageSizes: COLUMN_SIZES } as const;

/** One titled column of cards. */
function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Grid size={{ xs: 12, md: 6, lg: 4 }}>
      <Typography variant='h4' component='h3' sx={{ color: 'primary.main', mb: 2, mt: 1 }}>
        {title}
      </Typography>
      <Stack spacing={2}>{children}</Stack>
    </Grid>
  );
}

/**
 * The newest user spotlight, then up to two upcoming events (or, with none
 * scheduled, the two newest remaining stories), then the newest news article.
 */
export default function NewsAndEvents({
  articles,
  events,
}: {
  /** News and user stories, newest first. */
  articles: BackendArticle[];
  events: BackendEvent[];
}) {
  const spotlight = articles.find((article) => article.type === 'user');
  const news = articles.find((article) => article.type === 'news');
  const upcoming = events.slice(0, 2);
  const more = articles.filter((article) => article !== spotlight && article !== news).slice(0, 2);

  return (
    <Grid container spacing={3}>
      {spotlight && (
        <Column title='Spotlight'>
          <ArticleListingCard article={spotlight} {...CARD_PROPS} />
        </Column>
      )}
      <Column title={upcoming.length > 0 ? 'Upcoming Events' : 'More Stories'}>
        {upcoming.length > 0
          ? upcoming.map((event) => (
              <Box key={event.slug.join('/')}>
                <EventListingCard event={event} compact {...CARD_PROPS} />
              </Box>
            ))
          : more.map((article) => (
              <Box key={article.slug.join('/')}>
                <ArticleListingCard article={article} {...CARD_PROPS} />
              </Box>
            ))}
      </Column>
      {news && (
        <Column title='News'>
          <ArticleListingCard article={news} {...CARD_PROPS} />
        </Column>
      )}
    </Grid>
  );
}
