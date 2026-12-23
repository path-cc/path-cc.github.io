import type { Metadata } from 'next';
import TocLayout, { type TocItem } from '@/components/TocLayout';
import { MDX_BODY } from '@/components/MdxBody';
import { listingMetadata } from '@/utils/metadata';
import Content from './content.mdx';

const TITLE = 'Registration and Login for the PATh Facility';

export const metadata: Metadata = listingMetadata(
  TITLE,
  'How to apply for a PATh Facility account, meet with a Research Computing Facilitator, and log in once you have been granted credits by the NSF.',
  '/facility/registration/'
);

const TOC: TocItem[] = [
  { name: 'Get PATh Account', href: '#get-a-path-facility-account' },
  { name: 'Meet Research Facilitator', href: '#meet-with-a-research-computing-facilitator' },
  { name: 'Login', href: '#login' },
  { name: 'Get Help', href: '#get-help' },
];

export default function RegistrationPage() {
  return (
    <TocLayout title={TITLE} toc={TOC}>
      <Content components={MDX_BODY} />
    </TocLayout>
  );
}
