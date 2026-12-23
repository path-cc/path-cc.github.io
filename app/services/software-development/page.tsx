import type { Metadata } from 'next';
import ServiceLayout from '@/components/ServiceLayout';
import { MDX_BODY } from '@/components/MdxBody';
import { listingMetadata } from '@/utils/metadata';
import { SERVICES } from '../_data/services';
import Content from './content.mdx';

const service = SERVICES.find((s) => s.href === '/services/software-development/')!;

export const metadata: Metadata = listingMetadata(service.title, service.metaDescription, service.href);

export default function SoftwareDevelopmentPage() {
  return (
    <ServiceLayout title={service.title}>
      <Content components={MDX_BODY} />
    </ServiceLayout>
  );
}
