import type { Metadata } from 'next';
import { Button, Typography } from '@mui/material';
import ButtonRow from '@/components/ButtonRow';
import TocLayout, { type TocItem } from '@/components/TocLayout';
import { MDX_BODY } from '@/components/MdxBody';
import { listingMetadata } from '@/utils/metadata';
import Content from './content.mdx';

const TITLE = 'The PATh Facility';

export const metadata: Metadata = listingMetadata(
  TITLE,
  'The PATh Facility is a national-scale distributed High Throughput Computing resource to deliver computational capacity to NSF researchers through dHTC.',
  '/facility/'
);

const TOC: TocItem[] = [
  {
    name: 'Accessing the PATh Facility',
    href: '#accessing-the-path-facility',
    children: [{ name: 'Solicitations', href: '#solicitations' }],
  },
  { name: 'Facility Description', href: '#facility-description' },
];

function BelowToc() {
  return (
    <>
      <Typography component='h2' variant='h6' sx={{ mb: 1 }}>
        Have PATh Credits?
      </Typography>
      <ButtonRow>
        <Button variant='outlined' href='https://portal.path-cc.io/documentation/overview/account_setup/registration/'>
          Register Now
        </Button>
      </ButtonRow>
      <Typography component='h2' variant='h6' sx={{ mt: 3, mb: 1 }}>
        Current User?
      </Typography>
      <ButtonRow>
        <Button variant='outlined' href='https://portal.path-cc.io/documentation/'>
          Facility Documentation
        </Button>
      </ButtonRow>
    </>
  );
}

export default function FacilityPage() {
  return (
    <TocLayout title={TITLE} toc={TOC} belowToc={<BelowToc />}>
      <Content components={MDX_BODY} />
    </TocLayout>
  );
}
