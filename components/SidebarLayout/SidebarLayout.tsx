import type { ReactNode } from 'react';
import { Box, Container } from '@mui/material';
import PageTitle from '@/components/PageTitle';

type SidebarLayoutProps = {
  title: string;
  /** Shown beside the body on wide screens only. */
  sidebar?: ReactNode;
  children: ReactNode;
};

/**
 * A page with its title and body in a reading column and a sidebar beside
 * them. Renders the page's `<main>` landmark and its `h1`.
 */
export default function SidebarLayout({ title, sidebar, children }: SidebarLayoutProps) {
  return (
    <Container component='main' maxWidth='lg' sx={{ flexGrow: 1, py: { xs: 5, md: 8 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) 16rem' },
          columnGap: 6,
        }}
      >
        <Box sx={{ minWidth: 0, maxWidth: 852 }}>
          <PageTitle>{title}</PageTitle>
          {children}
        </Box>
        {sidebar && <Box sx={{ display: { xs: 'none', lg: 'block' } }}>{sidebar}</Box>}
      </Box>
    </Container>
  );
}
