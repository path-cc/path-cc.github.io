import fs from 'node:fs';
import path from 'node:path';
import type { CSSProperties } from 'react';
import ExportedImage from 'next-image-export-optimizer';
import { imageSize } from 'image-size';
import { Box } from '@mui/material';
import Markdown, { type Components } from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import { proseElements, rehypeBodyHeadings } from '@/components/Prose';
import { BODY_IMAGE_SIZES, CONTENT_IMAGE_STYLE, FALLBACK_IMAGE_SIZE, toPixels } from '@/utils/images';
import {
  preprocessSource,
  remarkKramdownAttributes,
  remarkKramdownHeadingIds,
  remarkSmartTypography,
  remarkVerbatimHtml,
} from './kramdown';

export interface DocumentContentProps {
  /** The document body, front matter already removed. */
  source: string;
  /**
   * `markdown` is parsed as kramdown-flavoured GitHub markdown with raw HTML
   * allowed; `html` is rendered as written.
   */
  format: 'markdown' | 'html';
}

/** Intrinsic size of an image under `public/`, so the optimizer gets a true aspect ratio. */
function publicImageSize(src: string): { width: number; height: number } | undefined {
  try {
    const file = path.join(process.cwd(), 'public', decodeURIComponent(src));
    const { width, height } = imageSize(fs.readFileSync(file));
    return width && height ? { width, height } : undefined;
  } catch {
    return undefined;
  }
}

const components: Components = {
  ...proseElements,
  img: ({ src, alt, width, height, className, style, id }) => {
    if (typeof src !== 'string' || src === '') return null;
    const intrinsic = src.startsWith('/') ? publicImageSize(src) : undefined;
    const percentWidth = typeof width === 'string' && width.endsWith('%') ? width : undefined;
    const imageStyle = { ...CONTENT_IMAGE_STYLE, ...(style as CSSProperties), ...(percentWidth ? { width: percentWidth } : {}) };
    if (!intrinsic && /^(https?:)?\/\//.test(src)) {
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={src} alt={alt ?? ''} id={id} className={className} style={imageStyle} />;
    }
    return (
      <ExportedImage
        src={src}
        alt={alt ?? ''}
        id={id}
        width={percentWidth ? (intrinsic?.width ?? FALLBACK_IMAGE_SIZE.width) : (toPixels(width) ?? intrinsic?.width ?? FALLBACK_IMAGE_SIZE.width)}
        height={percentWidth ? (intrinsic?.height ?? FALLBACK_IMAGE_SIZE.height) : (toPixels(height) ?? intrinsic?.height ?? FALLBACK_IMAGE_SIZE.height)}
        sizes={BODY_IMAGE_SIZES}
        className={className}
        style={imageStyle}
      />
    );
  },
};

/** Layout for figures and footnotes, and the Bootstrap utility classes the documents use. */
const documentSx = {
  color: 'text.primary',
  lineHeight: 1.7,
  // Long words wrap only when they would overflow the line, so table columns
  // keep whole words; links and code inside cells may still wrap anywhere.
  overflowWrap: 'break-word',
  '& th a, & td a, & th code, & td code': { overflowWrap: 'anywhere' },
  '& li > p': { mb: 1 },
  '& figure': { mx: 0, mt: 0, mb: 2, py: 3 },
  '& figcaption, & .figure-caption': { fontSize: '0.875rem', color: 'text.secondary', mt: 1 },
  '& .table-striped tbody tr:nth-of-type(odd) > *': { bgcolor: 'rgba(0, 0, 0, 0.04)' },
  '& .table-border, & .table-border th, & .table-border td': { border: '1px solid', borderColor: 'divider' },
  '& .table-light, & .table-light > * > *': { bgcolor: '#f8f9fa' },
  '& .sr-only': {
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clip: 'rect(0 0 0 0)',
    whiteSpace: 'nowrap',
  },
  '& [data-footnotes]': { mt: 4, fontSize: '0.9rem' },
  '& [data-footnotes] > h2': { fontSize: '1.2rem' },
  '& .row, & [class*="col-"]': { display: 'block', width: '100%' },
  '& .text-center': { textAlign: 'center' },
  '& .text-end': { textAlign: 'right' },
  '& .text-danger': { color: '#dc3545' },
  '& .text-info': { color: '#087990' },
  '& .text-success': { color: '#198754' },
  '& .text-primary': { color: 'primary.main' },
  '& .fst-italic, & .fst-italics': { fontStyle: 'italic' },
  '& .text-decoration-underline': { textDecoration: 'underline' },
  '& .bg-light:not(pre)': { bgcolor: '#f8f9fa' },
  '& .rounded:not(pre)': { borderRadius: '0.375rem' },
  '& .border:not(pre)': { border: '1px solid', borderColor: 'divider' },
  '& .fs-6': { fontSize: '1rem' },
  '& .d-flex': { display: 'flex' },
  '& .d-none': { display: 'none' },
  '& .d-inline': { display: 'inline' },
  '& .mx-auto': { mx: 'auto' },
  '& .m-0': { m: 0 },
  '& .mb-0': { mb: 0 },
  '& .mb-4': { mb: 3 },
  '& .mt-4': { mt: 3 },
  '& .p-2:not(pre)': { p: 1 },
  '& .p-3': { p: 2 },
  '& .px-5': { px: 6 },
  '& .px-0': { px: 0 },
  '& .pt-3': { pt: 2 },
  '& .pt-4': { pt: 3 },
  '& .pb-2': { pb: 1 },
  '& .pb-5': { pb: 6 },
  '& .py-3': { py: 2 },
  '& .py-4': { py: 3 },
} as const;

/**
 * A long-form document — a report or technical write-up — rendered from
 * markdown or HTML source on the server.
 */
export default function DocumentContent({ source, format }: DocumentContentProps) {
  const prepared = preprocessSource(source);
  const remarkPlugins =
    format === 'html'
      ? [remarkVerbatimHtml(prepared)]
      : [
          remarkGfm,
          remarkKramdownAttributes,
          remarkKramdownHeadingIds,
          remarkSmartTypography,
        ];

  return (
    <Box sx={documentSx}>
      <Markdown
        remarkPlugins={remarkPlugins}
        rehypePlugins={[rehypeRaw, rehypeBodyHeadings]}
        components={components}
      >
        {format === 'html' ? '' : prepared}
      </Markdown>
    </Box>
  );
}
