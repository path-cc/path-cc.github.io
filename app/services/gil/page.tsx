import type { Metadata } from 'next';
import { Box, Link } from '@mui/material';
import DateLabel from '@/components/DateLabel';
import ServiceLayout from '@/components/ServiceLayout';
import { MDX_BODY } from '@/components/MdxBody';
import { listingMetadata } from '@/utils/metadata';
import { getGilDocuments } from '@/app/GIL/_lib/documents';
import { SERVICES } from '../_data/services';
import Content from './content.mdx';

const service = SERVICES.find((s) => s.href === '/services/gil/')!;

export const metadata: Metadata = listingMetadata(service.title, service.metaDescription, service.href);

export default function GilServicePage() {
  return (
    <ServiceLayout title={service.title}>
      <Content components={MDX_BODY} />
      <Box component='ul' sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {getGilDocuments().map((article) => (
          <Box
            component='li'
            key={article.slug}
            sx={{ borderLeft: 4, borderColor: 'primary.main', bgcolor: 'grey.50', px: 2.5, py: 1.5, mb: 1.5 }}
          >
            <Link href={`/GIL/${article.slug}/`} underline='hover' sx={{ fontWeight: 600 }}>
              {article.title}
            </Link>
            <DateLabel date={article.date} />
          </Box>
        ))}
      </Box>
    </ServiceLayout>
  );
}
