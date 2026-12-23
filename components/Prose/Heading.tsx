import { Typography } from '@mui/material';
import type { ProseProps } from './Prose.types';
import { mergeSx } from './mergeSx';

type Level = 2 | 3 | 4 | 5 | 6;

/** How each heading level looks. The top margin applies only below other content. */
const STYLES = {
  2: { variant: 'h4', mt: 6, mb: 2 },
  3: { variant: 'h5', mt: 4, mb: 1.5 },
  4: { variant: 'h6', mt: 3, mb: 1 },
  5: { variant: 'subtitle1', mt: 3, mb: 1 },
  6: { variant: 'subtitle2', mt: 3, mb: 1 },
} as const;

/** A heading within a page. The page title is `PageTitle`. */
export default function Heading({ level, node, sx, ...props }: ProseProps<'h2'> & { level: Level }) {
  void node;
  const { variant, mt, mb } = STYLES[level];
  return (
    <Typography
      {...props}
      component={`h${level}`}
      variant={variant}
      sx={mergeSx(
        { mt: 0, mb, '* + &': { mt }, ...(level > 4 && { fontWeight: 700 }) },
        sx
      )}
    />
  );
}
