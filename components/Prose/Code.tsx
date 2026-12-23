import { Box } from '@mui/material';
import type { ProseProps } from './Prose.types';
import { mergeSx } from './mergeSx';

const MONOSPACE = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

/** Code, a command or a file name within a sentence. */
export function InlineCode({ node, sx, ...props }: ProseProps<'code'>) {
  void node;
  return (
    <Box
      {...props}
      component='code'
      sx={mergeSx(
        { bgcolor: 'grey.100', px: 0.5, py: 0.25, borderRadius: '4px', fontFamily: MONOSPACE, fontSize: '0.875em' },
        sx
      )}
    />
  );
}

/** A block of commands, terminal output or other preformatted text. */
export function CodeBlock({ node, sx, ...props }: ProseProps<'pre'>) {
  void node;
  return (
    <Box
      {...props}
      component='pre'
      sx={mergeSx(
        {
          bgcolor: 'grey.100',
          color: 'text.primary',
          borderRadius: 1,
          p: 2,
          mt: 0,
          mb: 3,
          overflowX: 'auto',
          fontFamily: MONOSPACE,
          fontSize: '0.875rem',
          lineHeight: 1.6,
          '& code': { bgcolor: 'transparent', p: 0, fontSize: 'inherit', color: 'inherit' },
        },
        sx
      )}
    />
  );
}
