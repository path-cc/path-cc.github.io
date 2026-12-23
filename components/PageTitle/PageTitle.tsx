import type { ReactNode } from 'react';
import type { SxProps, Theme } from '@mui/material';
import MiniBarHeading from '@/components/MiniBarHeading';

/** The page's `h1`, with the brand-red bar above it. */
export default function PageTitle({ children, sx }: { children: ReactNode; sx?: SxProps<Theme> }) {
  return (
    <MiniBarHeading component='h1' variant='h3' sx={[{ mb: 4 }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {children}
    </MiniBarHeading>
  );
}
