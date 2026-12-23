import { Box, Grid, Link, Stack, Typography } from '@mui/material';
import ContentPage from '@/components/ContentPage';
import PersonCard from '@/components/PersonCard';
import { Heading, OrderedList, Paragraph, UnorderedList } from '@/components/Prose';
import { listingMetadata } from '@/utils/metadata';
import { recordStaffImages } from '@/utils/remoteImages';
import { getFacilitators } from '../team/_lib/team';

export const metadata = listingMetadata(
  'We want to hear from you',
  'Contact the PATh Research Computing Facilitation team about using the PATh Facility, the OSPool and the OSDF, or contributing resources.',
  '/contact/'
);

export default async function Page() {
  const facilitators = await getFacilitators();
  // Declare the portraits for the export image optimizer; see remoteImages.ts.
  recordStaffImages(facilitators);

  return (
    <ContentPage title='We want to hear from you' maxWidth='lg'>
      <Grid container spacing={5}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Paragraph>
            Get in touch via this form or <Link href='mailto:support@path-cc.io'>email us</Link> and a member of our{' '}
            <Link href='/services/facilitation/'>Research Computing Facilitation team</Link> will do their best to
            reach out to you within 1 business day.
          </Paragraph>
          <Paragraph>
            We would love to help you bring the power of computing to your research or your classroom. Our
            Facilitators can guide you on topics like:
          </Paragraph>
          <OrderedList>
            <li>
              Using HTC resources such as the <Link href='/facility/'>PATh Facility</Link> and{' '}
              <Link href='https://osg-htc.org/ospool'>OSPool</Link>;
            </li>
            <li>
              Serving your data via the <Link href='https://osg-htc.org/osdf'>OSDF</Link>;
            </li>
            <li>Contributing storage and compute resources;</li>
            <li>Or answer any other questions you might have about PATh services and technologies!</li>
          </OrderedList>

          <Box
            component='iframe'
            id='portal-frame'
            title='Contact form'
            src='https://portal.osg-htc.org/contact'
            sx={{ display: 'block', width: '100%', border: 0, height: { xs: 546, lg: 580, xl: 620 }, mb: 4 }}
          />

          <Heading level={2}>Specific Questions?</Heading>
          <Paragraph>
            PATh is a unique partnership between the Center for High Throughput Computing (CHTC) and the OSG
            Consortium.
          </Paragraph>
          <UnorderedList>
            <li>
              For enquiries about the <em>PATh project</em>, please contact the{' '}
              <Link href='mailto:leadership@path-cc.io'>PATh leadership</Link>.
            </li>
            <li>
              For help with <em>CHTC technologies</em> such as the HTCondor Software Suite (HTCSS), contact{' '}
              <Link href='mailto:chtc@cs.wisc.edu'>chtc@cs.wisc.edu</Link>.
            </li>
            <li>
              <em>Campuses</em> interested in providing resources to the{' '}
              <Link href='https://osg-htc.org/about/open_science_pool/'>Open Science Pool (OSPool)</Link> can contact{' '}
              <Link href='mailto:support@osg-htc.org'>support@osg-htc.org</Link>.
            </li>
            <li>
              <em>Users</em> interested in using an Access Point to leverage resource like the OSPool can contact{' '}
              <Link href='mailto:support@osg-htc.org'>support@osg-htc.org</Link>.
            </li>
            <li>
              <em>PIs</em> interested in getting credit accounts on PATh-managed hardware should visit the{' '}
              <Link href='/services/credit-accounts/'>dedicated page</Link>.
            </li>
          </UnorderedList>
        </Grid>
        <Grid
          component='aside'
          aria-labelledby='facilitation-team'
          size={{ lg: 4 }}
          sx={{ display: { xs: 'none', lg: 'block' } }}
        >
          <Typography id='facilitation-team' variant='h6' component='h2' sx={{ mb: 1.5 }}>
            Facilitation Team
          </Typography>
          <Stack spacing={1.5}>
            {facilitators.map((member) => (
              <PersonCard
                key={member.name}
                name={member.name}
                website={member.website}
                image={member.image}
                institution={member.institution}
                size='small'
                headingComponent='h3'
              />
            ))}
          </Stack>
        </Grid>
      </Grid>
    </ContentPage>
  );
}
