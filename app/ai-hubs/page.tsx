import type { Metadata } from 'next';
import { Box, Grid, Link } from '@mui/material';
import ArrowCircleRightOutlinedIcon from '@mui/icons-material/ArrowCircleRightOutlined';
import AccordionList, { type AccordionItem } from '@/components/AccordionList';
import BannerLayout from '@/components/BannerLayout';
import CallToAction from '@/components/CallToAction';
import FeatureCard from '@/components/FeatureCard';
import { Heading, Paragraph } from '@/components/Prose';
import { articleHref, getSiteArticle } from '@/utils/articles';
import { listingMetadata } from '@/utils/metadata';
import { recordRemoteImages } from '@/utils/remoteImages';

const TITLE = 'NSF State and Regional AI Infrastructure Hubs: The PATh team is ready and eager to help';

export const metadata: Metadata = listingMetadata(
  TITLE,
  'The PATh team is ready to support proposers to the NSF State and Regional AI Infrastructure Hubs solicitation (NSF 26-513) with guidance and letters of support.',
  '/ai-hubs/'
);

type Example = {
  eyebrow: string;
  title: string;
  /** The article's file-name slug in CHTC/Articles. */
  slug: string;
  image: { src: string; alt: string };
};

const EXAMPLES: Example[] = [
  {
    eyebrow: 'Regional Gateway',
    title: 'Helping GP-ARGO with a regional gateway',
    slug: '2023-10-24-gpargo-cc-star',
    image: { src: 'https://raw.githubusercontent.com/CHTC/Articles/main/images/gpargo.png', alt: 'GP-ARGO node locations' },
  },
  {
    eyebrow: 'Campus Integration',
    title: 'Connecting Oral Roberts University to the national CI',
    slug: '2025-03-27-oral-roberts-ospool-integration',
    image: { src: 'https://raw.githubusercontent.com/CHTC/Articles/main/images/oru.jpg', alt: 'Oral Roberts University' },
  },
  {
    eyebrow: 'AI Research',
    title: 'Improving gaps in LLM training',
    slug: '2026-04-30-sonia-cromp-filling-gap-of-ai',
    image: {
      src: 'https://raw.githubusercontent.com/CHTC/Articles/main/images/sonia/box-card.png',
      alt: 'Filling in the gaps in AI with Tabby',
    },
  },
];

/** This site's page for an article, or its legacy news URL if the article cannot be read. */
async function storyHref(slug: string): Promise<string> {
  try {
    return articleHref(await getSiteArticle([slug]));
  } catch {
    return `/news/${slug}/`;
  }
}

const FAQ: AccordionItem[] = [
  {
    title: 'How can PATh help my AI Hub?',
    content: (
      <>
        <Paragraph>
          The PATh team can connect independent, autonomous clusters or data repositories together into a coherent
          service for data or compute workflows. Researchers or educators can then login to an <em>access point</em>{' '}
          that is able to use the combined capacity of the integrated system.
        </Paragraph>
        <Paragraph>
          For example, the <Link href='https://osg-htc.org/ospool'>OSPool</Link> service aggregates available capacity
          from over 100 institutions and presents it as one large pool, using the{' '}
          <Link href='https://htcondor.org/'>HTCondor Software Suite</Link>, that researchers can use for their
          workflows.
        </Paragraph>
        <Paragraph>
          On-premise clusters across a region can be aggregated together into a single service or available capacity
          can be added to the OSPool to maximize a project&rsquo;s return-on-investment for science.
        </Paragraph>
      </>
    ),
  },
  {
    title: 'What does it cost to integrate with PATh?',
    content: (
      <>
        <Paragraph>
          <b>PATh services are available at no charge. </b>
        </Paragraph>
        <Paragraph>
          These services are supported through multiple NSF-funded projects under the{' '}
          <Link href='https://osg-htc.org'>OSG Consortium</Link>. The PATh project started in 2020 and runs until 2027;
          the <Link href='https://fabaid.io'>FabAID</Link> project, which provides support for much of the same services
          and technology, started in 2026 and is scheduled to run through 2031.
        </Paragraph>
        <Paragraph>
          The PATh leadership team is happy to work on design concepts for an integration and, for proposals, provide a
          letter of collaboration.
        </Paragraph>
      </>
    ),
  },
  {
    title: 'What do I need to run to use PATh services?',
    content: (
      <>
        <Paragraph>
          We are happy to schedule meetings on how to best integrate parts of your AI Hub with each other across a
          region or with the national cyberinfrastructure.
        </Paragraph>
        <Paragraph>
          A typical compute integration with a SLURM cluster involves adding a SSH login for a PATh service account and
          enabling outgoing network access from the worker nodes. The PATh user will submit SLURM jobs that, when run,
          will add the allocated resources (CPUs, GPUs, memory) to the desired pool.
        </Paragraph>
        <Paragraph>
          A common data integration involves setting up an origin service (this can be hosted by PATh) to connect an
          existing data repository, via a mounted filesystem, remotely-accessible S3 bucket, or HTTP API, to the
          nationwide <Link href='https://osg-htc.org/services/osdf'>Open Science Data Federation (OSDF)</Link>. This
          allows remote access to the data, scale-out for repeat use, and management of overall load on your storage.
        </Paragraph>
      </>
    ),
  },
  {
    title: 'What’s the difference between PATh and NRP?',
    content: (
      <>
        <Paragraph>
          PATh works closely with the <Link href='https://nrp.ai/'>National Research Platform (NRP)</Link> to advance
          science.
        </Paragraph>
        <Paragraph>
          The NRP&rsquo;s core is a distributed Kubernetes cluster, Nautilus. Individual nodes can be joined to Nautilus
          and researchers can run almost any Kubernetes-based workload on the hardware. NRP remotely installs the OS and
          Kubernetes services; universities save system administrator time and benefit from high-level, &ldquo;click to
          deploy&rdquo; services like JupyterHub or LLM endpoints.
        </Paragraph>
        <Paragraph>
          PATh provides throughput computing and data services layered on top of independent, autonomous clusters and
          repositories. The owner &ndash; e.g., the university running the cluster &ndash; remains in control of the
          hardware and decides the scheduling or sharing policy for the capacity. For example, through SLURM
          configuration, the local system administrator may decide &ldquo;75% of the GPUs go to local researchers and
          25% are shared in my region&rdquo;.
        </Paragraph>
        <Paragraph>
          <b>PATh and NRP can be layered together</b>: a university may join their hardware to the NRP and then access
          it through PATh&rsquo;s NRP integration. On any given day, hundreds of GPUs in the NRP are accessed by
          workloads through this integration.
        </Paragraph>
      </>
    ),
  },
];

export default async function AiHubsPage() {
  recordRemoteImages(EXAMPLES.map((example) => example.image.src));
  const hrefs = await Promise.all(EXAMPLES.map((example) => storyHref(example.slug)));

  return (
    <BannerLayout title={TITLE}>
      <Paragraph>
        The National Science Foundation{' '}
        <Link href='https://www.nsf.gov/funding/opportunities/us-national-science-foundation-state-regional-artificial/nsf26-513/solicitation'>
          AI Infrastructure Hubs Solicitation (NSF 26-513)
        </Link>{' '}
        envisions Hubs that &ldquo;leverage cyberinfrastructure investments&rdquo; such as the{' '}
        <Link href='https://osg-htc.org/services/open_science_pool.html'>OSPool</Link> service provided by{' '}
        <Link href='/'>PATh</Link>. The PATh Partnership provides software and services for sharing computing
        capacity at the state, regional, and national scales.
      </Paragraph>
      <Paragraph>
        <b>Writing a proposal? Have an early concept?</b> Contact us now at{' '}
        <Link href='mailto:ai-hub-proposals@path-cc.io'>ai-hub-proposals@path-cc.io</Link> with design ideas,
        questions, or requests for letters of support regarding your AI Hub.
      </Paragraph>
      <Paragraph>
        The PATh team has experience offering guidance to projects throughout the proposal phase and for offering
        software tools and services during the operation phase.
      </Paragraph>

      <CallToAction
        title='Questions or a request for a letter of support?'
        href='mailto:ai-hub-proposals@path-cc.io'
        label='Contact the PATh Team'
      />

      <Heading level={2}>
        Every year, PATh collaborates with regions to help share and utilize compute capacity.
      </Heading>
      <Grid container spacing={{ xs: 2, lg: 3 }} component='ul' sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {EXAMPLES.map((example, index) => (
          <Grid key={example.slug} size={{ xs: 12, sm: 6, md: 4 }} component='li'>
            <FeatureCard
              headingComponent='h3'
              eyebrow={example.eyebrow}
              title={example.title}
              image={example.image}
              imageSizes='(max-width: 600px) 100vw, (max-width: 900px) 50vw, 280px'
              href={hrefs[index]}
              linkLabel='Read the story'
            />
          </Grid>
        ))}
      </Grid>

      <Heading level={2}>
        Frequently asked questions
      </Heading>
      <AccordionList id='ai-hub-faq' items={FAQ} />

      <Paragraph sx={{ mt: 6, mb: 1 }}>For more examples, see:</Paragraph>
      <Box component='ul' sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {[
          {
            href: '/presentations/2025/06/03/supporting-research-computing-/',
            label: 'How Syracuse University infrastructure impacted the nation',
          },
          { href: '/services/research-computing/', label: 'PATh’s existing work with the CC* program' },
        ].map((item) => (
          <Box component='li' key={item.href} sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
            <ArrowCircleRightOutlinedIcon color='primary' fontSize='small' aria-hidden='true' />
            <Link href={item.href}>{item.label}</Link>
          </Box>
        ))}
      </Box>
    </BannerLayout>
  );
}
