import { Box, Typography } from '@mui/material';
import type { ProseProps } from './Prose.types';
import { mergeSx } from './mergeSx';

/** A paragraph of body text. */
export function Paragraph({ node, sx, ...props }: ProseProps<'p'>) {
  void node;
  return <Typography {...props} component='p' sx={mergeSx({ mb: 2, lineHeight: 1.7 }, sx)} />;
}

const LIST = { pl: 3, mt: 0, mb: 2, lineHeight: 1.7, '& > li': { mb: 0.75 }, '& ul, & ol': { mb: 0 } } as const;

export function UnorderedList({ node, sx, ...props }: ProseProps<'ul'>) {
  void node;
  return <Box {...props} component='ul' sx={mergeSx(LIST, sx)} />;
}

export function OrderedList({ node, sx, ...props }: ProseProps<'ol'>) {
  void node;
  return <Box {...props} component='ol' sx={mergeSx(LIST, sx)} />;
}
