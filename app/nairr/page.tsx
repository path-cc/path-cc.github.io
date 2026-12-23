import type { Metadata } from 'next';
import { Box, Button, Link } from '@mui/material';
import BannerLayout from '@/components/BannerLayout';
import ButtonRow from '@/components/ButtonRow';
import Panel from '@/components/Panel';
import { Heading, Paragraph, UnorderedList } from '@/components/Prose';
import { listingMetadata } from '@/utils/metadata';

export const metadata: Metadata = listingMetadata(
  'NAIRR Service Provider for AI Workloads',
  'PATh is a service provider for the NAIRR Pilot, with computing capacity and services that support researchers through the whole life cycle of AI workloads.',
  '/nairr/'
);

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box component='section' sx={{ mt: 6 }}>
      <Heading level={2}>{title}</Heading>
      {children}
    </Box>
  );
}

export default function NairrPage() {
  return (
    <BannerLayout title='NAIRR Service Provider for AI Workloads'>
      <Panel variant='outlined' sx={{ fontStyle: 'italic' }}>
        <Paragraph>
          The <Link href='https://path-cc.io/'>Partnership to Advance Throughput Computing (PATh)</Link>{' '}
          project is a service provider for the{' '}
          <Link href='https://NAIRRpilot.org/'>National Artificial Intelligence Research Resource (NAIRR)</Link>{' '}
          Pilot project. The PATh project provides allocatable services to support the entire life cycle of AI
          workloads–training data generation, training data cleaning, model training, and inference
          (prediction) using AI models.
        </Paragraph>
        <Paragraph>
          To access NAIRR resources on PATh, AI researchers first need to acquire a NAIRR allocation. PATh can
          assist researchers preparing a NAIRR allocation proposal and are encouraged to talk to the PATh team
          at <Link href='mailto:nairr@path-cc.io'>nairr@path-cc.io</Link>.
        </Paragraph>
        <ButtonRow justifyContent='center'>
          <Button variant='contained' href='mailto:nairr@path-cc.io' sx={{ fontStyle: 'normal' }}>
            Talk to PATh about AI Services and NAIRR
          </Button>
        </ButtonRow>
      </Panel>

      <Section title='PATh Services For AI'>
        <Paragraph>
          PATh services are designed to address throughput-oriented workloads that consist of ensembles of
          jobs (such as hyperparameter optimization workloads). The ensembles are managed by a network of
          <Link href='https://osg-htc.org/services/access-point'>Access Points</Link> and can connect to capacity at:
        </Paragraph>
        <UnorderedList>
          <li>
            The purpose-built <Link href='/facility/'>PATh facility</Link>
          </li>
          <li>
            The <Link href='https://osg-htc.org/ospool'>OSPool</Link>
          </li>
          <li>or another ACCESS/NAIRR allocation owned by the PI</li>
        </UnorderedList>
        <Paragraph>
          All PATh services are fully integrated with the{' '}
          <Link href='https://osg-htc.org/osdf'>OSDF</Link> – a national-scale object delivery system.
        </Paragraph>
        <Paragraph>
          In the past 12 months, PATh Access Points completed more than <strong>200M jobs</strong> that
          consumed more than <strong>449K GPU hours</strong> and <strong>250M core hours</strong>. OSDF
          delivered more than <strong>112M objects</strong> for a total of <strong>53 PB</strong>.
        </Paragraph>
        <Paragraph>
          For questions about using NAIRR resources via PATh services, organizing AI workloads, or other
          questions, please <Link href='mailto:nairr@path-cc.io'>reach out</Link>. We have dedicated
          facilitators and staff supporting researchers using AI.
        </Paragraph>
      </Section>

      <Section title='PATh Facility for AI Workloads'>
        <Paragraph>The PATh Facility includes dedicated access to:</Paragraph>
        <UnorderedList>
          <li>10 machines with 4 40GB A100 GPUs 1.6TB of NVMe, and 512 GB RAM</li>
          <li>68 machines with 64 AMD EPYC cores (AMD 7513), 1.6TB of NVMe, and 256 GB RAM each.</li>
          <li>Individual jobs can use up to all the GPUs available on a single machine.</li>
        </UnorderedList>
      </Section>

      <Section title='OSPool for AI Workloads'>
        <Paragraph>
          The <Link href='https://osg-htc.org/services/open_science_pool.html'>OSPool</Link> consists of
          contributed resources from over 70 institutions across the United States.
        </Paragraph>
      </Section>

      <Section title='Who can access NAIRR Resources via PATh?'>
        <UnorderedList>
          <li>US-based researchers, students, and educators</li>
          <li>
            US-based institutions including academic institutions, non-profits, federal agencies or federally
            funded R&amp;D centers, state, local, or tribal agencies, startups and small businesses with
            federal grants
          </li>
          <li>
            Read more on{' '}
            <Link href='https://nairrpilot.org/opportunities/allocations#:~:text=For%20NAIRR%20Classroom%20projects%2C%20educators,equipped%20with%20TPUs%20and%20GPUs.'>
              NAIRR Pilot Website
            </Link>
          </li>
        </UnorderedList>
      </Section>

      <Section title='The Role of PATh'>
        <Paragraph>
          As of February 20th, 2025, <Link href='https://path-cc.io/'>PATh</Link> is now a listed resource
          provider for the <Link href='https://nairrpilot.org/'>(NAIRR) pilot project</Link>. Meaning, that
          PATh is now a partner that furthers NAIRR&apos;s purposes of spurring innovation, developing
          workforce talent, improving capacity, and advancing safe, secure, and trustworthy AI in research
          and society. PATh addresses researcher needs by providing computational resources needed to access,
          run, and test AI-related infrastructure.
        </Paragraph>
      </Section>

      <Section title='Recommended Use of PATh Services'>
        <Paragraph>
          In relation to NAIRR, PATh services are ideal for workloads organized into ensembles of many tasks,
          including training data generation, data pre-processing for training, hyperparameter tuning, and
          inference. These services make the greatest impact when users need to leverage workload automation
          or have a workload that can be expressed as a large number of individual jobs.
        </Paragraph>
      </Section>

      <Section title='What is NAIRR?'>
        <Paragraph>
          AI innovation is an emerging discipline with the capability to accelerate global innovation and aid
          existing research projects that tackle societal and global challenges. Despite these potentials,
          many public researchers lack access to these critical resources and training—inhibiting further
          advancement needed to conduct their research activities and to train the next generation of
          researchers.
        </Paragraph>
        <Paragraph>
          The{' '}
          <Link href='https://nairrpilot.org/'>National Artificial Intelligence Research (NAIRR) pilot project</Link>{' '}
          is a concept that aims to connect U.S researchers and educators with trustworthy AI resources and
          the computational, data, software, training, and educational resources to advance research,
          discovery, and innovation needed to advance AI research and research that employs AI—promoting
          shared national research infrastructure.
        </Paragraph>
        <Paragraph>
          NAIRR is a{' '}
          <Link href='https://www.nsf.gov/focus-areas/artificial-intelligence/nairr'>
            National Science Foundation (NSF)
          </Link>{' '}
          vision that currently supports over 250+ projects and is a{' '}
          <Link href='https://nairrpilot.org/about'>growing pilot</Link> that, in its first phase, is
          providing researchers and educators with the ability to access advanced computing for AI researchers
          and access to a growing list of AI-specific resources.
        </Paragraph>
      </Section>

      <Section title='What is PATh?'>
        <Paragraph>
          <Link href='https://path-cc.io/'>PATh</Link> is funded by the NSF to advance High Throughput
          Computing (HTC) and its impact on research. PATh brings together two entities with a strong history
          of supporting dHTC-enabled research: CHTC and the OSG Consortium to address the needs of the
          rapidly growing community of faculty and students who are embracing these technologies and services
          to advance their research.
        </Paragraph>
        <Paragraph>
          <Link href='/about/'>Learn more about PATh resources.</Link>
        </Paragraph>
      </Section>
    </BannerLayout>
  );
}
