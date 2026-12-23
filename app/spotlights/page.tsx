import { Grid } from '@mui/material';
import ArticleListingCard from '@/components/ArticleListingCard';
import ContentPage from '@/components/ContentPage';
import { getSiteArticles } from '@/utils/articles';
import { listingMetadata } from '@/utils/metadata';

export const metadata = listingMetadata(
  'User Spotlights',
  'Stories from the researchers using PATh and the OSG to advance their science.',
  '/spotlights'
);

export default async function Page() {
  const stories = await getSiteArticles('user');

  return (
    <ContentPage title='User Spotlights' maxWidth='xl'>
      <Grid container spacing={2}>
        {stories.map((article, index) => (
          <Grid key={article.slug.join('/')} size={index === 0 ? 12 : { xs: 12, sm: 6, lg: 4 }}>
            <ArticleListingCard article={article} featured={index === 0} />
          </Grid>
        ))}
      </Grid>
    </ContentPage>
  );
}
