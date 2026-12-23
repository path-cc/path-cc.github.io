import ExportedImage from 'next-image-export-optimizer';
import Markdown, { type Components } from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import { proseElements, rehypeBodyHeadings } from '@/components/Prose';
import { BODY_IMAGE_SIZES, CONTENT_IMAGE_STYLE, FALLBACK_IMAGE_SIZE, toPixels } from '@/utils/images';

export interface MarkdownContainerProps {
  content: string;
  /** Extra element renderers, merged over the defaults. */
  components?: Components;
  /** Starts the ids of this body's headings, to keep them unique on a page with several bodies. */
  headingIdPrefix?: string;
}

/*
 * Bodies carry raw HTML from the content repositories, and their `<img>` tags
 * rarely declare dimensions. `ExportedImage` uses them for the placeholder's
 * aspect ratio and to cap the srcset, while the CSS decides the rendered
 * size, so an assumed landscape ratio is safe.
 */
const defaultComponents: Components = {
  ...proseElements,
  img: ({ src, alt, width, height, id, className, title, style }) => {
    if (typeof src !== 'string' || src === '') return null;

    const declaredWidth = toPixels(width);

    return (
      <ExportedImage
        src={src}
        alt={alt ?? ''}
        id={id}
        className={className}
        title={title}
        width={declaredWidth ?? FALLBACK_IMAGE_SIZE.width}
        height={toPixels(height) ?? FALLBACK_IMAGE_SIZE.height}
        // A declared width is what the image renders at — `maxWidth`
        // only ever shrinks it — so it beats the page-level hint.
        sizes={declaredWidth ? `${declaredWidth}px` : BODY_IMAGE_SIZES}
        style={{
          ...CONTENT_IMAGE_STYLE,
          width: declaredWidth ? `${declaredWidth}px` : undefined,
          margin: '1rem 0',
          ...style,
        }}
      />
    );
  },
};

/**
 * Markdown from the shared content repositories (articles, events and
 * presentations) and local markdown files, with raw HTML allowed, rendered
 * with the site's prose elements. Every heading gets an id to link to.
 */
const MarkdownContainer = ({ content, components, headingIdPrefix = '' }: MarkdownContainerProps) => (
  <Markdown
    rehypePlugins={[rehypeRaw, rehypeBodyHeadings, [rehypeSlug, { prefix: headingIdPrefix }]]}
    components={{ ...defaultComponents, ...components }}
  >
    {content}
  </Markdown>
);

export default MarkdownContainer;
