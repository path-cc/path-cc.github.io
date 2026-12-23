import { Box, Link, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import type { ProseProps } from './Prose.types';
import { CodeBlock, InlineCode } from './Code';
import Heading from './Heading';
import Quote from './Quote';
import { OrderedList, Paragraph, UnorderedList } from './Text';

/* eslint-disable @typescript-eslint/no-unused-vars -- `node` is dropped so it does not become an attribute. */

type CellProps = ProseProps<'td'> & { tag: 'th' | 'td' };

function Cell({ tag, node, align, ...props }: CellProps) {
  return (
    <TableCell
      {...props}
      component={tag}
      variant={tag === 'th' ? 'head' : 'body'}
      align={align === 'char' ? undefined : align}
    />
  );
}

/**
 * The site's component for each HTML element, for renderers that turn
 * markdown or HTML into React: MDX pages, markdown posts and long documents.
 */
export const proseElements = {
  h2: (props: ProseProps<'h2'>) => <Heading level={2} {...props} />,
  h3: (props: ProseProps<'h3'>) => <Heading level={3} {...props} />,
  h4: (props: ProseProps<'h4'>) => <Heading level={4} {...props} />,
  h5: (props: ProseProps<'h5'>) => <Heading level={5} {...props} />,
  h6: (props: ProseProps<'h6'>) => <Heading level={6} {...props} />,
  p: Paragraph,
  a: ({ node, href, ...props }: ProseProps<'a'>) => <Link href={href ?? '#'} {...props} />,
  ul: UnorderedList,
  ol: OrderedList,
  blockquote: Quote,
  code: InlineCode,
  pre: CodeBlock,
  hr: ({ node, ...props }: ProseProps<'hr'>) => (
    <Box {...props} component='hr' sx={{ my: 5, border: 0, borderTop: 1, borderColor: 'divider' }} />
  ),
  table: ({ node, ...props }: ProseProps<'table'>) => (
    <TableContainer sx={{ mb: 3 }}>
      <Table size='small' {...props} />
    </TableContainer>
  ),
  thead: ({ node, ...props }: ProseProps<'thead'>) => <TableHead {...props} />,
  tbody: ({ node, ...props }: ProseProps<'tbody'>) => <TableBody {...props} />,
  tr: ({ node, ...props }: ProseProps<'tr'>) => <TableRow {...props} />,
  th: (props: ProseProps<'th'>) => <Cell tag='th' {...props} />,
  td: (props: ProseProps<'td'>) => <Cell tag='td' {...props} />,
};
