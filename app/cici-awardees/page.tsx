import ExportedImage from 'next-image-export-optimizer';
import { Box, Card, CardContent, Grid, Link, Typography } from '@mui/material';
import { formatLongDate, type BackendPresentation } from '@chtc/web-components/content';
import BannerLayout from '@/components/BannerLayout';
import CallToAction from '@/components/CallToAction';
import PresentationCard from '@/components/PresentationCard';
import { Heading, Paragraph } from '@/components/Prose';
import { getSitePresentations } from '@/utils/presentations';
import { listingMetadata } from '@/utils/metadata';

const TITLE = 'Dear CICI PI: A Letter from the OSDF';
const SERIES = 'CICI Presentation Series';

export const metadata = listingMetadata(
  TITLE,
  'The NSF PATh project invites CICI awardees to bring their datasets to the Open Science Data Federation (OSDF), a national-scale data fabric.',
  '/cici-awardees'
);

/** The series' presentations grouped by day, newest day first. */
function groupByDay(presentations: BackendPresentation[]) {
  const groups = new Map<string, BackendPresentation[]>();
  for (const presentation of presentations) {
    const day = new Date(presentation.date).toISOString().slice(0, 10);
    groups.set(day, [...(groups.get(day) ?? []), presentation]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([day, items]) => ({
      day,
      items: items.sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      ),
    }));
}

export default async function Page() {
  const series = (await getSitePresentations()).filter(
    (presentation) => presentation.event === SERIES
  );

  return (
    <BannerLayout title={TITLE}>
      <Paragraph>
        The NSF PATh Project would like to help you enhance the experiences
        of the authorized consumers of your data by bringing your dataset to
        a national-scale data fabric. The{' '}
        <Link href='https://osg-htc.org/osdf'>
          Open Science Data Federation (OSDF)
        </Link>{' '}
        that we operate facilitates remote access to your data via a unified
        name space while managing the impact of this access on the storage
        hosting your data through a network of caches run across the nation
        and globe. We look forward to having your consumers join the growing{' '}
        <Link href='https://osg-htc.org/services/osdf/projects'>
          community of researchers
        </Link>{' '}
        that are benefiting from the more than 100 transfers per second
        delivered by the OSDF.
      </Paragraph>
      <Paragraph>
        Bringing your data to the OSDF is easy. We can help you copy the data
        to the NSF-funded OSStore storage operated by PATh or deploy a{' '}
        <Link href='https://pelicanplatform.org'>Pelican</Link> origin that
        serves as a gateway to the storage that hosts your data. This “Object
        Store” can be local on your campus (a filesystem) or in the cloud (an
        AWS S3 bucket).
      </Paragraph>
      <Paragraph>
        Once in the OSDF, your data can be seamlessly processed leveraging
        capacity provided by the{' '}
        <Link href='https://osg-htc.org/services/ospool/'>
          Open Science Pool (OSPool)
        </Link>{' '}
        that we operate or through NSF-funded services like the{' '}
        <Link href='https://nrp.ai/'>National Research Platform (NRP)</Link>.
        The OSPool provides US researchers with compute capacity and
        automation. A large fraction of the more than 220M jobs served by the
        OSPool in the past year consumed objects provided by the OSDF. The
        high throughput computing (over .5M jobs/day) capacity offered by the
        OSPool is open to any US researcher.
      </Paragraph>

      <Heading level={2}>Connecting to the OSDF</Heading>
      <Paragraph>We offer two options to connect to the OSDF</Paragraph>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant='outlined' sx={{ height: '100%' }}>
            <CardContent>
              <Heading level={3}>We host it</Heading>
              <Typography>
                The OSDF team runs the “origin” service connecting the
                repository to the OSDF; you provide the S3 credentials or
                HTTP access to the immutable objects.
                <br />
                If your dataset is on a filesystem, the{' '}
                <Link href='https://nrp.ai/'>NRP</Link> project hosts a
                Pelican origin in your DMZ.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card variant='outlined' sx={{ height: '100%' }}>
            <CardContent>
              <Heading level={3}>You host it</Heading>
              <Typography>
                You install &amp; run the Pelican origin at your institution
                wherever the dataset is mounted.
                <br />
                This provides you control over the exported data and
                configuration of the authorization.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Paragraph>
        If neither of the above works, a copy of your dataset can be
        temporarily hosted at storage contributed by CC* awards through the
        PATh operated “OSStore” program.
      </Paragraph>
      <Paragraph>
        You manage the access control policy of your data. The Pelican
        software interfaces with existing systems over standard protocols
        (such as OAuth2) or you can leverage the capabilities of CILogon to
        enable federated SSO and group access.
      </Paragraph>
      <Paragraph>
        We will help you combine your dataset with higher-level services,
        such as the{' '}
        <Link href='https://nationaldataplatform.org/'>
          National Data Platform (NDP)
        </Link>
        , to facilitate data discovery.
      </Paragraph>

      <Heading level={2} id='cici-presentation-series'>
        CICI Presentation Series
      </Heading>
      {groupByDay(series).map(({ day, items }) => (
        <Box key={day} sx={{ mb: 2 }}>
          <Heading level={3} sx={{ mt: 3 }}>
            {formatLongDate(day)}
          </Heading>
          <Grid container spacing={2}>
            {items.map((presentation) => (
              <Grid key={presentation.slug.join('/')} size={{ xs: 12, md: 6 }}>
                <PresentationCard presentation={presentation} headingComponent='h4' />
              </Grid>
            ))}
          </Grid>
        </Box>
      ))}

      <CallToAction
        title='Ready to Get Started?'
        href='https://docs.google.com/forms/d/e/1FAIpQLSdr3pLLRlEbhbf-h8cdZ5N9UJpshIDdgUeHJ07keRUK8ecKOw/viewform?usp=dialog'
        label='Request a Consultation'
      />

      <Paragraph>
        The NSF-funded OSDF is a service operated by the PATh project (
        <Link href='https://www.nsf.gov/awardsearch/showAward?AWD_ID=2030508'>
          #2030508
        </Link>
        ) and powered by the Pelican platform (
        <Link href='https://www.nsf.gov/awardsearch/showAward?AWD_ID=2331480'>
          #2331480
        </Link>
        ).
      </Paragraph>
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <ExportedImage
          src='/images/logo/OSDF_OSPool_Logos.png'
          alt='OSDF Logo'
          width={3504}
          height={3502}
          sizes='200px'
          style={{ width: 200, height: 'auto' }}
        />
      </Box>
    </BannerLayout>
  );
}
