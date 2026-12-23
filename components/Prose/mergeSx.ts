import type { SxProps, Theme } from '@mui/material';

/** Combine a component's own styles with the caller's, the caller's winning. */
export function mergeSx(base: SxProps<Theme>, extra?: SxProps<Theme>): SxProps<Theme> {
  return [base, ...(Array.isArray(extra) ? extra : [extra])] as SxProps<Theme>;
}
