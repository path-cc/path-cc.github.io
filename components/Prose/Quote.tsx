import { Box } from '@mui/material';
import type { ProseProps } from './Prose.types';
import { mergeSx } from './mergeSx';

/** A quotation, or text for the reader to quote. */
export default function Quote({ node, sx, ...props }: ProseProps<'blockquote'>) {
  void node;
  return (
    <Box
      {...props}
      component='blockquote'
      sx={mergeSx(
        {
          position: 'relative',
          mx: 0,
          my: 4,
          p: '1.5em 2em 1.5em 3.25em',
          color: 'text.secondary',
          fontSize: '1.05em',
          fontStyle: 'italic',
          lineHeight: 1.6,
          background: 'linear-gradient(135deg, rgba(212, 16, 65, .07), rgba(212, 16, 65, 0) 70%)',
          borderLeft: '.3em solid',
          borderLeftColor: 'primary.main',
          borderRadius: '0 .5rem .5rem 0',
          boxShadow: '0 2px 8px rgba(0, 0, 0, .06)',
          '&::before': {
            content: '"\\201C"',
            position: 'absolute',
            top: '.1em',
            left: '.35em',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: '4em',
            lineHeight: 1,
            color: 'primary.main',
            opacity: 0.35,
            pointerEvents: 'none',
          },
          '& > :last-child': { mb: 0 },
          '& footer, & cite': { display: 'block', mt: 1.5, fontSize: '.85rem', fontStyle: 'normal' },
          '& footer::before, & cite::before': { content: '"\\2014\\00A0"' },
        },
        sx
      )}
    />
  );
}
