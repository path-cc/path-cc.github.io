import type { Metadata } from 'next';
import { Box, Card, CardContent, Grid, Link, Typography } from '@mui/material';
import ContentPage from '@/components/ContentPage';
import DateLabel from '@/components/DateLabel';
import DocumentContent from '@/components/DocumentContent';
import { listingMetadata } from '@/utils/metadata';
import { getGilDocuments } from './_lib/documents';

export const metadata: Metadata = listingMetadata(
  'GIL Reporting',
  'GIL reports: tests, proposals and assessments of the OSG and OSPool infrastructure.',
  '/GIL/'
);

export default function GilPage() {
  const documents = getGilDocuments();

  return (
    <ContentPage title='GIL Reporting' maxWidth='lg'>
      <Grid container spacing={3} component='ul' sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {documents.map((document) => (
          <Grid key={document.slug} size={{ xs: 12, md: 6 }} component='li'>
            <Card variant='outlined' sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant='h5' component='h2' sx={{ mb: 0.5 }}>
                  <Link href={`/GIL/${document.slug}/`} underline='hover'>
                    {document.title}
                  </Link>
                </Typography>
                <Box sx={{ mb: 1.5 }}>
                  <DateLabel date={document.date} />
                </Box>
                <DocumentContent source={document.excerpt} format={document.format} />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </ContentPage>
  );
}
