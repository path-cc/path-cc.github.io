import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import ExportedImage from 'next-image-export-optimizer';
import { Box, Button, Link, Typography } from '@mui/material';
import ButtonRow from '@/components/ButtonRow';
import Panel from '@/components/Panel';
import { Paragraph } from '@/components/Prose';
import ServiceLayout from '@/components/ServiceLayout';
import { listingMetadata } from '@/utils/metadata';

const TITLE = 'Install Our Software';

export const metadata: Metadata = listingMetadata(
  TITLE,
  'Install the HTCondor Software Suite and the OSG software PATh provides: HTCondor, HTCondor-CE, the OSPool Access Point, and OSDF data caches and origins.',
  '/software/'
);

type ProviderProps = {
  name: string;
  href: string;
  logo: { src: string; alt: string; width: number; height: number };
  children: ReactNode;
};

/** A software provider: its logo, name and summary in a bordered box. */
function Provider({ name, href, logo, children }: ProviderProps) {
  return (
    <Panel
      variant='outlined'
      sx={{
        mb: 3,
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)',
        gap: 3,
        alignItems: 'center',
      }}
    >
      <Link href={href} underline='none' sx={{ display: 'block', lineHeight: 0 }}>
        <ExportedImage
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          unoptimized
          style={{ width: '100%', height: 'auto' }}
        />
      </Link>
      <Box>
        <Typography component='h2' variant='h4' sx={{ mb: 1.5 }}>
          <Link href={href} underline='hover'>
            {name}
          </Link>
        </Typography>
        <Paragraph sx={{ mb: 0 }}>{children}</Paragraph>
      </Box>
    </Panel>
  );
}

type ProductProps = {
  name: string;
  /** Where the product's name links; unlinked when absent. */
  href?: string;
  description: string;
  actions: { label: string; href: string }[];
};

function Product({ name, href, description, actions }: ProductProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography component='h3' variant='h5' sx={{ py: 1 }}>
        {href ? (
          <Link href={href} underline='hover'>
            {name}
          </Link>
        ) : (
          name
        )}
      </Typography>
      <Paragraph>{description}</Paragraph>
      <ButtonRow>
        {actions.map((action) => (
          <Button key={action.href} variant='contained' href={action.href}>
            {action.label}
          </Button>
        ))}
      </ButtonRow>
    </Box>
  );
}

function Products({ children }: { children: ReactNode }) {
  return <Box sx={{ borderLeft: 1, borderColor: 'divider', pl: 3, mb: 5 }}>{children}</Box>;
}

export default function SoftwarePage() {
  return (
    <ServiceLayout title={TITLE}>
      <Provider
        name='HTCSS'
        href='https://htcondor.org'
        logo={{ src: '/images/logo/HTCondor_red_blk.svg', alt: 'HTCondor Logo', width: 1284, height: 380 }}
      >
        HTCondor Software Suite (HTCSS) provides an array of services for automating and managing High Throughput
        workloads and computing capacity.
      </Provider>
      <Products>
        <Product
          name='HTCondor'
          href='https://htcondor.org/htcondor/download/'
          description='HTCondor is a software system that creates a High-Throughput Computing (HTC) environment. It effectively uses the computing power of machines connected over a network, be they a single cluster, a set of clusters on a campus, cloud resources either standalone or temporarily joined to a local cluster, or international grids. Power comes from the ability to effectively harness shared resources with distributed ownership.'
          actions={[{ label: 'Install HTCondor', href: 'https://htcondor.org/htcondor/download/' }]}
        />
        <Product
          name='HTCondor-CE'
          href='https://htcondor.org/htcondor-ce/download/'
          description={`The HTCondor-CE software is a Compute Entrypoint (CE) based on HTCondor for sites that are part of a larger computing grid (e.g. European Grid Infrastructure, Open Science Grid). As such, HTCondor-CE serves as a "door" for incoming resource allocation requests (RARs) — it handles authorization and delegation of these requests to a grid site's local batch system. Supported batch systems include Grid Engine, HTCondor, LSF, PBS Pro/Torque, and Slurm.`}
          actions={[{ label: 'Install HTCondor-CE', href: 'https://htcondor.org/htcondor-ce/download/' }]}
        />
      </Products>

      <Provider
        name='OSG'
        href='https://osg-htc.org'
        logo={{ src: '/images/logo/OSG-logo.svg', alt: 'OSG Logo', width: 336, height: 224 }}
      >
        Through the OSG consortium, PATh provides a variety of software that integrate with the OSG fabric of services.
      </Provider>
      <Products>
        <Product
          name='OSPool Access Point (AP)'
          href='https://osg-htc.org/docs/submit/osg-flock/'
          description='This specialized HTCSS Access Point (AP) allows a user to submit locally and have their jobs run locally or, if the user chooses and if local resources are unavailable, have their jobs automatically flock to OSG.'
          actions={[{ label: 'Install an OSPool AP', href: 'https://osg-htc.org/docs/submit/osg-flock/' }]}
        />
        <Product
          name='Data Cache'
          description='OSDF Caches transfer data to clients such as jobs or users. A set of caches are operated across the OSG for the benefit of nearby sites; in addition, each site may run its own cache in order to reduce the amount of data transferred over the WAN.'
          actions={[
            { label: 'Install from Container', href: 'https://osg-htc.org/docs/data/osdf/install-cache-container/' },
            { label: 'Install from RPM', href: 'https://osg-htc.org/docs/data/osdf/install-cache-rpm/' },
          ]}
        />
        <Product
          name='Data Origin'
          description="Origins store copies of users' data. Each community (or experiment) needs to run one origin to export its data via the federation."
          actions={[
            { label: 'Install from Container', href: 'https://osg-htc.org/docs/data/osdf/install-origin-container/' },
            { label: 'Install from RPM', href: 'https://osg-htc.org/docs/data/osdf/install-origin-rpm/' },
          ]}
        />
      </Products>
    </ServiceLayout>
  );
}
