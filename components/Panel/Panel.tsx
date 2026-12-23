import type { ElementType, ReactNode } from 'react';
import { Box, type SxProps, type Theme } from '@mui/material';

type PanelProps = {
  children: ReactNode;
  /** `filled` is a light grey block; `outlined` is a white one with a border. */
  variant?: 'filled' | 'outlined';
  component?: ElementType;
  'aria-label'?: string;
  sx?: SxProps<Theme>;
};

/** A rounded block that sets content apart from the text around it. */
export default function Panel({ children, variant = 'filled', component = 'div', sx, ...props }: PanelProps) {
  return (
    <Box
      component={component}
      {...props}
      sx={[
        { borderRadius: 1, p: 3 },
        variant === 'filled' ? { bgcolor: 'grey.100' } : { border: 1, borderColor: 'divider' },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
}
