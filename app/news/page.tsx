import { Grid } from '@mui/material';
import ArticleListingCard from '@/components/ArticleListingCard';
import ContentPage from '@/components/ContentPage';
import { getAllNews } from '@/utils/localNews';
import { listingMetadata } from '@/utils/metadata';

export const metadata = listingMetadata(
  'News',
  'News and announcements from the Partnership to Advance Throughput Computing (PATh).',
  '/news'
);

export default async function Page() {
  const articles = await getAllNews();

  return (
    <ContentPage title='News Articles' maxWidth='xl'>
      <Grid container spacing={2}>
        {articles.map((article, index) => (
          <Grid key={article.slug.join('/')} size={index === 0 ? 12 : { xs: 12, sm: 6, lg: 4 }}>
            <ArticleListingCard
              article={article}
              featured={index === 0}
              hideDate={'hideDate' in article && article.hideDate === true}
            />
          </Grid>
        ))}
      </Grid>
    </ContentPage>
  );
}
