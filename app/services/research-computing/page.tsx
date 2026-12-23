import type { Metadata } from 'next';
import TocLayout, { type TocItem } from '@/components/TocLayout';
import { MDX_BODY } from '@/components/MdxBody';
import { listingMetadata } from '@/utils/metadata';
import { SERVICES } from '../_data/services';
import { CcStarInstitutions, CcStarMap } from './_components/CcStar';
import Content from './content.mdx';

const service = SERVICES.find((s) => s.href === '/services/research-computing/')!;

const base = listingMetadata(service.title, service.metaDescription, service.href);

/** The OSG site carries the primary copy of this page. */
export const metadata: Metadata = {
  ...base,
  alternates: { canonical: 'https://osg-htc.org/campus-cyberinfrastructure/' },
};

const TOC: TocItem[] = [
  {
    name: 'Support for CC* Campuses',
    href: '#support-for-cc-campuses',
    children: [
      { name: 'Deployment', href: '#deployment' },
      { name: 'Operation', href: '#operation' },
    ],
  },
  {
    name: 'CC* Impact on Open Science',
    href: '#cc-campus-impact-on-open-science',
    children: [
      { name: 'Computing', href: '#computing' },
      { name: 'Data Storage', href: '#data-storage' },
    ],
  },
];

export default function ResearchComputingPage() {
  return (
    <TocLayout title={service.title} toc={TOC}>
      <Content components={{ ...MDX_BODY, CcStarMap, CcStarInstitutions }} />
    </TocLayout>
  );
}
