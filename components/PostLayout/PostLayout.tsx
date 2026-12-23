import type { ReactNode } from 'react';
import { Box, Container, Typography, type Breakpoint } from '@mui/material';

type PostLayoutProps = {
  title: string;
  /** Who wrote or presented it, on the left under the title. */
  byline?: string;
  /** Shown on the right under the title. */
  date?: string;
  /** `md` keeps prose near the optimal line length; wider suits a body with a sidebar. */
  maxWidth?: Breakpoint;
  children: ReactNode;
};

/**
 * The page of one dated item from a listing (an article, a post, a
 * presentation or an event): centred title, brand bar, byline and date.
 * Renders the page's `<main>` landmark and its `h1`.
 */
export default function PostLayout({ title, byline, date, maxWidth = 'md', children }: PostLayoutProps) {
  return (
    <Container component='main' maxWidth={maxWidth} sx={{ flexGrow: 1, py: 6 }}>
      <Typography variant='h3' component='h1' sx={{ textAlign: 'center', textWrap: 'balance', mb: 6 }}>
        {title}
      </Typography>
      <Box sx={{ height: '1rem', borderRadius: '10px', bgcolor: 'primary.main' }} />
      <Box sx={{ pt: 1, pb: 2, display: 'flex', justifyContent: 'space-between', gap: 2 }}>
        <Typography variant='h5' component='p'>
          {byline}
        </Typography>
        <Typography variant='h5' component='p' sx={{ textAlign: 'right' }}>
          {date}
        </Typography>
      </Box>
      {children}
    </Container>
  );
}
