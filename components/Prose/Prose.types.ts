import type { ComponentPropsWithoutRef, ElementType } from 'react';
import type { SxProps, Theme } from '@mui/material';

/**
 * Props of a prose element: those of the HTML element it renders, plus `sx`.
 * Markdown renderers also pass the syntax-tree `node`, which is not an attribute.
 */
export type ProseProps<Tag extends ElementType> = Omit<ComponentPropsWithoutRef<Tag>, 'color'> & {
  node?: unknown;
  sx?: SxProps<Theme>;
};
