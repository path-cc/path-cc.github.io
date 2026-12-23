import type { ReactNode } from 'react';
import ExportedImage from 'next-image-export-optimizer';
import { Box, Container } from '@mui/material';
import NewsSidebar from '@/components/NewsSidebar';
import PageTitle from '@/components/PageTitle';

const BANNER = { src: '/images/nairr.jpg', width: 2880, height: 762 };

/**
 * A page under the full-width red banner, with the latest news beside the
 * body from the `md` breakpoint up. Renders the page's `<main>` landmark and
 * its `h1`.
 */
export default function BannerLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box component='main' sx={{ flexGrow: 1 }}>
      <ExportedImage
        src={BANNER.src}
        alt=''
        width={BANNER.width}
        height={BANNER.height}
        sizes='100vw'
        priority
        style={{ display: 'block', width: '100%', height: 'auto', maxHeight: 200, objectFit: 'cover' }}
      />
      <Container maxWidth='lg' sx={{ py: { xs: 4, md: 6 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 3fr) minmax(0, 1fr)' },
            columnGap: 6,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <PageTitle>{title}</PageTitle>
            {children}
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <NewsSidebar />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
