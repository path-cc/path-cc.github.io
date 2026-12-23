import type { ReactNode } from 'react';
import ExportedImage from 'next-image-export-optimizer';
import { Grid, Link, Typography } from '@mui/material';
import ContentPage from '@/components/ContentPage';
import Panel from '@/components/Panel';
import { Paragraph, UnorderedList } from '@/components/Prose';
import { listingMetadata } from '@/utils/metadata';

export const metadata = listingMetadata(
  'Glossary and Concepts',
  'The terms and concepts the PATh partners have introduced to describe High Throughput Computing, from HTC and dHTC to Access Points, the OSPool and the OSDF.',
  '/glossary/'
);

/** A glossary entry's panel. */
function Entry({ children }: { children: ReactNode }) {
  return <Panel sx={{ mb: 3, '& > :last-child': { mb: 0 } }}>{children}</Panel>;
}

/** A term, with an anchor other entries and pages link to. */
function Term({ id, children }: { id: string; children: ReactNode }) {
  return (
    <Typography id={id} variant='h6' component='h2' sx={{ mb: 1 }}>
      {children}
    </Typography>
  );
}

function Diagram({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <ExportedImage
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes='(max-width: 900px) 90vw, 400px'
      style={{ width: '100%', height: 'auto', display: 'block', margin: 'auto' }}
    />
  );
}

export default function Page() {
  return (
    <ContentPage title='Glossary and Concepts' maxWidth='lg'>
      <Paragraph sx={{ mb: 4 }}>
        Since the inception of “High Throughput Computing” in 1996 the PATh partners have coined many terms and
        concepts to help better describe their computational methodology. Below are the terms that have been
        introduced and a description of each.
      </Paragraph>

      <Entry>
        <Term id='high-throughput-computing-htc'>High Throughput Computing (HTC)</Term>
        <Paragraph>Maximizing the throughput of a computing resource toward a common problem.</Paragraph>
      </Entry>

      <Entry>
        <Term id='distributed-high-throughput-computing-dhtc'>Distributed High Throughput Computing (dHTC)</Term>
        <Paragraph>
          Specialized by the <Link href='#osg-consortium'>OSG</Link>, dHTC involves running a HTC infrastructure
          across many independent, collaborating administrative domains.
        </Paragraph>
      </Entry>

      <Entry>
        <Term id='osg-consortium'>
          <Link href='https://osg-htc.org' underline='hover'>OSG Consortium</Link>
        </Term>
        <Paragraph>
          A consortium dedicated to the advancement of all of Open Science via the practice of{' '}
          <Link href='#distributed-high-throughput-computing-dhtc'>distributed High Throughput Computing</Link>, and
          the advancement of its state of the art.
        </Paragraph>
        <Paragraph>
          The OSG Consortium provides a fabric of services, including a software stack, that organizations can use
          to build dHTC environments. These services can be used by resource providers to build dHTC environments.
        </Paragraph>
        <UnorderedList>
          <li>
            The consortium coordinates the efforts contributed by projects such as the NSF-funded{' '}
            <Link href='https://iris-hep.org/'>IRIS-HEP</Link> and PATh.
          </li>
          <li>
            One important service in the OSG fabric of services is the{' '}
            <Link href='#open-science-pool-ospool'>Open Science Pool</Link>.
          </li>
        </UnorderedList>
      </Entry>

      <Entry>
        <Term id='htcondor-software-suite-htcss'>
          <Link href='https://htcondor.org' underline='hover'>HTCondor Software Suite (HTCSS)</Link>
        </Term>
        <Paragraph>
          HTCSS, based out of the <Link href='https://chtc.cs.wisc.edu'>Center for High Throughput Computing</Link>{' '}
          at UW-Madison, implements several technologies for creating a dHTC environment.
        </Paragraph>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Term id='access-point'>Access Point (AP)</Term>
            <Paragraph>
              Users can place their workloads (such as jobs, job sets, and DAGs) at an Access Point. The Access Point
              accesses one or more resource pools to acquire resources.
            </Paragraph>
            <Term id='execution-point-ep'>Execution Point (EP)</Term>
            <Paragraph>The Execution Point is given jobs by an Access Point and executes them.</Paragraph>
            <Term id='central-manager'>Central Manager (CM)</Term>
            <Paragraph>Locates daemons and allocates shares of the overall resource pool.</Paragraph>
            <Term id='compute-entrypoint-ce'>Compute Entrypoint (CE)</Term>
            <Paragraph>
              Provides a mechanism to integrate a local resource (such as a batch system) with the outside world.
            </Paragraph>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Diagram
              src='/images/HTCSS-service-interaction.jpg'
              alt='Image detailing the interaction between users and HTCSS services'
              width={365}
              height={500}
            />
          </Grid>
        </Grid>
      </Entry>

      <Entry>
        <Grid container spacing={3} alignItems='center'>
          <Grid size={{ xs: 12, lg: 7 }}>
            <Term id='open-science-compute-federation-oscf'>Open Science Compute Federation (OSCF)</Term>
            <Paragraph>
              The OSCF provides a set of services for requesting and allocating computing resources and creating{' '}
              <Link href='#distributed-high-throughput-computing-dhtc'>dHTC</Link> environments.
            </Paragraph>
            <UnorderedList>
              <li>
                The <Link href='#compute-entrypoint-ce'>Compute Entrypoint</Link>, hosted on-premises or
                off-premises, provides a way for the factory to send resource requests to a compute resource.
              </li>
              <li>The factory acts on behalf of an organization that requests resources.</li>
              <li>
                If HTCSS is used by the organization, each resource starts an{' '}
                <Link href='#execution-point-ep'>Execution Point</Link> and joins a{' '}
                <Link href='#central-manager'>Central Manager</Link>.
              </li>
            </UnorderedList>
          </Grid>
          <Grid size={{ xs: 12, lg: 5 }}>
            <Diagram
              src='/images/OSFC-graphic.jpg'
              alt='OSFC graphic detailing the interaction between the CE, factory, and resources'
              width={538}
              height={300}
            />
          </Grid>
        </Grid>
      </Entry>

      <Entry>
        <Grid container spacing={3} alignItems='center'>
          <Grid size={{ xs: 12, lg: 7 }}>
            <Term id='open-science-pool-ospool'>
              <Link href='https://opensciencegrid.org/about/open_science_pool/' underline='hover'>Open Science Pool (OSPool)</Link>
            </Term>
            <Paragraph>An environment for any scientist or group doing open science in the US.</Paragraph>
            <UnorderedList>
              <li>
                Any campus, group, or collaboration can attach an access point to the OSPool and receive a share of
                the resources.
              </li>
              <li>OSG-Operated Access Points are meant to provide a place for PI-driven groups to place their jobs.</li>
              <li>
                Users can Bring Your Own Resources (BYOR) to utilize their own resources (such as an XRAC allocation)
                via the OSPool.
              </li>
            </UnorderedList>
          </Grid>
          <Grid size={{ xs: 12, lg: 5 }}>
            <Diagram
              src='/images/OSPool-graphic.jpg'
              alt='Graphic detailing the interaction happening in the OSPool'
              width={537}
              height={300}
            />
          </Grid>
        </Grid>
      </Entry>

      <Entry>
        <Grid container spacing={3} alignItems='center'>
          <Grid size={{ xs: 12, lg: 7 }}>
            <Term id='open-science-data-federation'>
              <Link href='https://opensciencegrid.org/docs/data/stashcache/overview/#data-federation-overview' underline='hover'>
                Open Science Data Federation (OSDF)
              </Link>
            </Term>
            <Paragraph>
              The OSDF is a set of federated origin and cache services that coordinate a namespace for data access.
            </Paragraph>
            <UnorderedList>
              <li>
                Jobs at an <Link href='#execution-point-ep'>Execution Point</Link> can access data via the OSDF,
                potentially authorized by an access token.
              </li>
              <li>
                The OSDF system serves the data from the closest cache, retrieving it from an origin via the OSDF
                redirector if not on the local disk of the cache.
              </li>
              <li>
                OSG-Operated Access Points provides an origin service which users can place data in or users can
                attach their own storage to serve as an origin.
              </li>
            </UnorderedList>
          </Grid>
          <Grid size={{ xs: 12, lg: 5 }}>
            <Diagram
              src='/images/OSDF.jpg'
              alt='Graphic detailing the interaction happening in the Open Science Data Federation'
              width={745}
              height={500}
            />
          </Grid>
        </Grid>
      </Entry>
    </ContentPage>
  );
}
