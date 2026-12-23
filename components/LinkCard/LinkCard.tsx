import type { ReactNode } from 'react';
import { Card, type SxProps, type Theme } from '@mui/material';

type LinkCardProps = {
  children: ReactNode;
  sx?: SxProps<Theme>;
};

/**
 * The frame of every card that leads to another page. It lifts when hovered
 * and is outlined while a link in it has keyboard focus. A `Card` that leads
 * nowhere stays still.
 */
export default function LinkCard({ children, sx }: LinkCardProps) {
  return (
    <Card
      sx={[
        {
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'box-shadow .2s ease, transform .2s ease',
          '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 12px 32px rgba(0, 0, 0, 0.14)' },
          '&:has(a:focus-visible)': { outline: '2px solid', outlineColor: 'primary.dark', outlineOffset: '2px' },
          '& .arrow-link-icon': { transition: 'transform .15s ease-in-out' },
          '&:hover .arrow-link-icon': { transform: 'translateX(3px)' },
          '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Card>
  );
}
