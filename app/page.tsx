import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import ExportedImage from 'next-image-export-optimizer';
import { Box, Button, Container, Grid, Link, Stack, Tooltip, Typography } from '@mui/material';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import DateRangeIcon from '@mui/icons-material/DateRange';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import MemoryIcon from '@mui/icons-material/Memory';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import { splitEvents } from '@chtc/web-components/content';

import ButtonRow from '@/components/ButtonRow';
import FeatureCard from '@/components/FeatureCard';
import { getSiteArticles } from '@/utils/articles';
import { getSiteEvents } from '@/utils/events';
import { listingMetadata } from '@/utils/metadata';
import { recordRemoteImages } from '@/utils/remoteImages';
import { CONTENT_IMAGE_STYLE } from '@/utils/images';
import { youtubeThumbnail } from '@/utils/youtube';
import { siteConfig } from '@/site.config';
import NewsAndEvents from './_components/NewsAndEvents';
import TextDivider from './_components/TextDivider';
import { SERVICES } from './services/_data/services';
import {
  HOME_SERVICE_ORDER,
  HOVER_LIFT,
  MAPS,
  PARTNER_ROWS,
  VIDEO_IDS,
  type Partner,
} from './_components/homeContent';

// The home page's title is the bare site name; every title field is restated
// so the openGraph and twitter blocks stay complete.
const base = listingMetadata('Home', siteConfig.description, '/');
export const metadata: Metadata = {
  ...base,
  title: { absolute: siteConfig.name },
  openGraph: { ...base.openGraph, title: siteConfig.name },
  twitter: { ...base.twitter, title: siteConfig.name },
};

/** Body copy in the audience sections, a step up from the default. */
const LEAD_TEXT = { fontSize: { xs: '1.1rem', md: '1.25rem' }, lineHeight: 1.6 } as const;

/** A title underlined in brand red, for the two audience sections. */
function SectionTitle({ id, children, end = false }: { id: string; children: ReactNode; end?: boolean }) {
  return (
    <Typography
      id={id}
      variant='h4'
      component='h2'
      sx={{
        fontWeight: 300,
        borderBottom: 1,
        borderColor: 'primary.main',
        pb: 1.25,
        mb: 2,
        textAlign: { xs: 'left', lg: end ? 'right' : 'left' },
      }}
    >
      {children}
    </Typography>
  );
}

function SubTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <Typography id={id} variant='h5' component='h3' sx={{ fontWeight: 400, mt: 2, mb: 1 }}>
      {children}
    </Typography>
  );
}

/** A documentation or training link: icon and title over a line of description. */
function ResourceLink({
  href,
  icon,
  title,
  children,
}: {
  href: string;
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} underline='none' sx={{ display: 'block', color: 'inherit', p: 1.5, mt: 1, ...HOVER_LIFT }}>
      <Typography
        variant='h5'
        component='h3'
        sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'primary.main', fontWeight: 500, mb: 0.5 }}
      >
        <Box component='span' aria-hidden='true' sx={{ display: 'inline-flex' }}>
          {icon}
        </Box>
        {title}
      </Typography>
      <Typography>{children}</Typography>
    </Link>
  );
}

function PartnerLogo({ partner }: { partner: Partner }) {
  const logo = (
    <Link href={partner.href} underline='none' sx={{ display: 'block', p: 2, ...HOVER_LIFT }}>
      <ExportedImage
        src={partner.image}
        alt={`${partner.name} logo`}
        width={partner.width}
        height={partner.height}
        sizes='(max-width: 600px) 67vw, 400px'
        style={{ width: '100%', height: 'auto', display: 'block' }}
      />
    </Link>
  );
  return partner.note ? (
    <Tooltip title={partner.note} arrow placement='top'>
      {logo}
    </Tooltip>
  ) : (
    logo
  );
}

const HOME_SERVICES = HOME_SERVICE_ORDER.map((href) => {
  const service = SERVICES.find((candidate) => candidate.href === href);
  if (!service) throw new Error(`No service at ${href}`);
  return service;
});

export default async function Home() {
  const articles = (await getSiteArticles()).filter(
    (article) => article.type === 'news' || article.type === 'user'
  );
  const upcoming = splitEvents(await getSiteEvents()).upcoming;
  // The video thumbnails are remote; see remoteImages.ts.
  recordRemoteImages(VIDEO_IDS.map(youtubeThumbnail));

  return (
    <Box component='main' sx={{ flexGrow: 1 }}>
      {/* Hero */}
      <Box
        component='section'
        aria-labelledby='home-title'
        sx={{
          position: 'relative',
          overflow: 'hidden',
          bgcolor: { xs: 'grey.100', lg: 'transparent' },
          display: 'flex',
          alignItems: 'center',
          // The height of the swoop, so all of it shows.
          minHeight: { lg: 434 },
        }}
      >
        <Box aria-hidden='true' sx={{ display: { xs: 'none', lg: 'block' }, position: 'absolute', inset: 0 }}>
          {/* Drawn at its own size and centred, so narrower screens crop the swoop's ends instead of scaling it. */}
          <ExportedImage
            src='/images/PATH_swoop.png'
            alt=''
            fill
            unoptimized
            priority
            style={{ objectFit: 'none', objectPosition: 'center' }}
          />
        </Box>
        <Container maxWidth='md' sx={{ position: 'relative', py: { xs: 5, md: 7 } }}>
          <Typography
            id='home-title'
            variant='h1'
            sx={{
              textAlign: 'center',
              fontWeight: 400,
              fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.5rem' },
              lineHeight: 1.3,
              mb: 4,
            }}
          >
            Bring the power of throughput
            <Box component='br' sx={{ display: { xs: 'none', sm: 'inline' } }} /> computing to your science with{' '}
            <Box component='span' sx={{ display: 'inline-block', verticalAlign: '-0.12em' }}>
              <ExportedImage
                src='/images/logo/PATh_Logo_Primary_Color_Just_PATh.png'
                alt='PATh'
                width={1574}
                height={502}
                sizes='160px'
                priority
                style={{ height: '1.05em', width: 'auto', display: 'block' }}
              />
            </Box>
          </Typography>
          <Grid container spacing={3} justifyContent='center'>
            <Grid size={{ xs: 12, sm: 6 }} sx={{ textAlign: 'center' }}>
              <Typography variant='h5' component='h2' sx={{ fontWeight: 400, mb: 2 }}>
                <b>Researchers</b> and <b>Educators</b>
              </Typography>
              <Stack spacing={1.5} sx={{ alignItems: 'center' }}>
                <Button variant='outlined' href='#path-for-researchers'>
                  Apply for Compute Capacity
                </Button>
                <Button variant='outlined' href='#osdf'>
                  Use OSDF Storage Capacity
                </Button>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }} sx={{ textAlign: 'center' }}>
              <Typography variant='h5' component='h2' sx={{ fontWeight: 400, mb: 2 }}>
                <b>Organizations</b>
              </Typography>
              <Button variant='outlined' href='#path-for-organizations'>
                Build or Share HTC Capacity
              </Button>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* AI hubs and NAIRR, over the brand-red band */}
      <Box
        component='section'
        aria-label='PATh for AI'
        sx={{ position: 'relative', overflow: 'hidden', bgcolor: '#e61c4e', isolation: 'isolate', py: 4 }}
      >
        <Box
          aria-hidden='true'
          sx={{ position: 'absolute', inset: 0, transform: 'scaleX(-1)', mixBlendMode: 'soft-light' }}
        >
          <ExportedImage src='/images/nairr.jpg' alt='' fill sizes='100vw' style={{ objectFit: 'cover' }} />
        </Box>
        <Container maxWidth='lg' sx={{ position: 'relative' }}>
          <Grid container spacing={{ xs: 2, lg: 3 }} justifyContent='center'>
            <Grid size={{ xs: 12, md: 6 }}>
              <FeatureCard
                eyebrow='NSF 26-513'
                icon={<ArticleOutlinedIcon />}
                title='PATh Support for AI Infrastructure Hubs'
                href='/ai-hubs/'
                linkLabel='How PATh can help your proposal'
              >
                Preparing a State or Regional AI Infrastructure Hub proposal? The PATh team is ready to help with
                proposal guidance and letters of support.
              </FeatureCard>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FeatureCard
                eyebrow='NAIRR Pilot'
                icon={<MemoryIcon />}
                title='PATh: NAIRR Service Provider for AI Workloads'
                href='/nairr/'
                linkLabel='More on PATh services for NAIRR'
              >
                PATh provides allocatable services supporting the entire life cycle of AI workloads &mdash; from
                training data generation through inference.
              </FeatureCard>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth='lg' sx={{ my: { xs: 4, md: 6 } }}>
        {/* For researchers */}
        <Grid
          component='section'
          id='path-for-researchers'
          aria-labelledby='for-researchers'
          container
          spacing={4}
          sx={{ mb: 6 }}
        >
          <Grid size={{ md: 4 }} sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
            <ExportedImage
              src='/images/PATh_Researchers.svg'
              alt=''
              width={451}
              height={720}
              style={{ width: '100%', height: 'auto' }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <SectionTitle id='for-researchers'>For Researchers</SectionTitle>

            <SubTitle id='path-facility'>PATh Facility</SubTitle>
            <Typography sx={{ ...LEAD_TEXT, mb: 2 }}>
              The <Link href='/facility/#accessing-the-path-facility'>PATh facility</Link> provides compute capacity made
              available for researchers by the NSF through request. The dedicated capacity allows researchers to run
              HTC workloads on purpose built hardware from the convenience of a dedicated Access Point.
            </Typography>
            <ButtonRow>
              <Button variant='outlined' href='https://portal.path-cc.io/application'>
                Contact Us to Get Started
              </Button>
            </ButtonRow>

            <SubTitle id='ospool'>OSPool</SubTitle>
            <Typography sx={{ ...LEAD_TEXT, mb: 2 }}>
              Join <Link href='https://osg-htc.org/projects'>hundreds of US-affiliated researchers and educators</Link>{' '}
              in harnessing the compute and storage capacity of the{' '}
              <Link href='https://osg-htc.org/about/open_science_pool/'>OSPool</Link>.
            </Typography>
            <Typography sx={{ ...LEAD_TEXT, mb: 2 }}>
              Sign up today for your <b>No proposal, No allocation, No cost</b> OSPool Account!
            </Typography>
            <ButtonRow>
              <Button variant='outlined' href='https://portal.osg-htc.org/application'>
                Request an OSPool Account
              </Button>
              <Button
                variant='outlined'
                href='https://portal.osg-htc.org/documentation/support_and_training/training/ospool_for_education/'
              >
                OSPool for Educators
              </Button>
            </ButtonRow>

            <SubTitle id='osdf'>OSDF</SubTitle>
            <Typography sx={{ ...LEAD_TEXT, mb: 2 }}>
              US-affiliated researchers can use the <Link href='https://osg-htc.org/osdf'>OSDF</Link> to make their
              datasets available for sharing or processing on the OSPool. The OSPool can be used to analyze the data
              via the OSDF. Existing repositories can be connected to the OSDF or researchers can request storage
              space funded through the NSF&apos;s CC* program.
            </Typography>
            <ButtonRow>
              <Button variant='outlined' href='https://osg-htc.org/services/osdf.html'>
                About the OSDF
              </Button>
              <Button
                variant='outlined'
                href='https://docs.google.com/forms/d/e/1FAIpQLSdr3pLLRlEbhbf-h8cdZ5N9UJpshIDdgUeHJ07keRUK8ecKOw/viewform?usp=dialog'
              >
                Get Started
              </Button>
            </ButtonRow>
          </Grid>
        </Grid>

        {/* For organizations */}
        <Grid
          component='section'
          id='path-for-organizations'
          aria-labelledby='for-organizations'
          container
          spacing={4}
        >
          <Grid size={{ xs: 12, lg: 8 }}>
            <SectionTitle id='for-organizations' end>
              For Organizations
            </SectionTitle>
            <Typography sx={{ ...LEAD_TEXT, mb: 2, textAlign: { lg: 'right' } }}>
              Build local HTC capacity with the <Link href='https://htcondor.org'>HTCondor Software Suite</Link>.
              Share computing capacity, data, and software between collaborators and even across continents.
            </Typography>
            <ButtonRow justifyContent={{ lg: 'flex-end' }}>
              <Button variant='outlined' href='https://htcondor.org/about'>
                View HTCSS&apos;s Impact
              </Button>
            </ButtonRow>
            <Typography sx={{ ...LEAD_TEXT, mb: 2, textAlign: { lg: 'right' } }}>
              Share campus computing and data resources into the{' '}
              <Link href='https://osg-htc.org/campus-cyberinfrastructure/'>US national cyberinfrastructure</Link>{' '}
              via OSG. Contact our support staff to collaborate on the right options for your desired outcomes.
            </Typography>
            <ButtonRow justifyContent={{ lg: 'flex-end' }}>
              <Button variant='outlined' href='mailto:support@osg-htc.org'>
                Contact Support Staff
              </Button>
            </ButtonRow>
          </Grid>
          <Grid size={{ lg: 4 }} sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center' }}>
            <ExportedImage
              src='/images/University_And_Organization.svg'
              alt=''
              width={261}
              height={215}
              style={{ width: '100%', height: 'auto' }}
            />
          </Grid>
        </Grid>

        <TextDivider id='documentation-training'>Documentation &amp; Training</TextDivider>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 4 }}>
            <ResourceLink
              href='https://portal.osg-htc.org/documentation'
              icon={<DescriptionOutlinedIcon />}
              title='OSPool Documentation'
            >
              Guides and tutorials for using the OSPool&apos;s fair-share compute capacity.
            </ResourceLink>
            <ResourceLink
              href='https://portal.path-cc.io/documentation'
              icon={<DescriptionOutlinedIcon />}
              title='Facility Documentation'
            >
              Guides and tutorials for using PATh Facility&apos;s dedicated compute capacity.
            </ResourceLink>
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }}>
            <ResourceLink href='/services/facilitation/' icon={<PeopleOutlineIcon />} title='Meet Facilitation Team'>
              Facilitation Services speed dHTC adoption using CHTC’s research computing principles.
            </ResourceLink>
            <ResourceLink
              href='https://agenda.hep.wisc.edu/event/2432/'
              icon={<DateRangeIcon />}
              title='View HTC26 Material'
            >
              Check out our most recent community conference, HTC26.
            </ResourceLink>
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }}>
            <Grid container spacing={1.5} sx={{ mt: 1 }}>
              {VIDEO_IDS.map((id) => (
                <Grid key={id} size={{ xs: 6, md: 3, lg: 6 }}>
                  <Link href={`https://www.youtube.com/watch?v=${id}`} underline='none' sx={{ display: 'block', ...HOVER_LIFT }}>
                    <ExportedImage
                      src={youtubeThumbnail(id)}
                      alt='Video thumbnail'
                      width={480}
                      height={360}
                      sizes='(max-width: 900px) 50vw, (max-width: 1200px) 25vw, 192px'
                      style={{
                        ...CONTENT_IMAGE_STYLE,
                        width: '100%',
                        aspectRatio: '16 / 9',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </Link>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        <TextDivider id='news-events'>News &amp; Events</TextDivider>
        <NewsAndEvents articles={articles} events={upcoming} />

        <TextDivider id='osg-by-maps'>OSG by Maps</TextDivider>
        <Grid container spacing={1} justifyContent='center'>
          {MAPS.map((map) => (
            <Grid key={map.title} size={{ xs: 4, md: 2.4 }}>
              <Link
                href={map.href}
                underline='none'
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  bgcolor: 'background.paper',
                  border: 1,
                  borderColor: 'grey.800',
                  overflow: 'hidden',
                  color: 'text.primary',
                  ...HOVER_LIFT,
                }}
              >
                <Typography component='h3' sx={{ fontWeight: 600, p: 1, fontSize: { xs: '0.875rem', md: '1rem' } }}>
                  {map.title}
                </Typography>
                <ExportedImage
                  src={map.image}
                  alt={`Map of ${map.title}`}
                  width={map.width}
                  height={map.height}
                  sizes='(max-width: 900px) 33vw, 240px'
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </Link>
            </Grid>
          ))}
        </Grid>

        <TextDivider id='services'>Services</TextDivider>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {HOME_SERVICES.map((service) => (
            <Grid key={service.href} size={{ xs: 12, md: 6, lg: 4 }}>
              <Typography variant='h5' component='h3' sx={{ fontWeight: 500, mb: 1 }}>
                <Link href={service.href} underline='hover'>{service.title}</Link>
              </Typography>
              <Typography>{service.excerpt}</Typography>
            </Grid>
          ))}
        </Grid>

        <TextDivider id='partners'>Partners</TextDivider>
        <Stack spacing={3} sx={{ mb: 6 }}>
          {PARTNER_ROWS.map((row, index) => (
            <Grid key={index} container spacing={3} justifyContent='center' alignItems='center'>
              {row.map((partner) => (
                <Grid key={partner.href} size={{ xs: 8, ...partner.columns }}>
                  <PartnerLogo partner={partner} />
                </Grid>
              ))}
            </Grid>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
