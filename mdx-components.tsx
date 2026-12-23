import type { MDXComponents } from 'mdx/types';
import { Container } from '@mui/material';
import PageTitle from '@/components/PageTitle';
import { proseElements } from '@/components/Prose';
import { CONTENT_IMAGE_STYLE } from '@/utils/images';

/**
 * Renders MDX content pages with the site's prose elements and wraps each
 * page in a readable-width container. Applied automatically to every
 * `page.mdx`.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...proseElements,
    wrapper: ({ children }) => (
      <Container component='main' maxWidth='md' sx={{ flexGrow: 1, py: { xs: 5, md: 8 } }}>
        {children}
      </Container>
    ),
    h1: ({ children }) => <PageTitle>{children}</PageTitle>,
    img: ({ src, alt }) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={typeof src === 'string' ? src : ''}
        alt={alt ?? ''}
        style={{
          ...CONTENT_IMAGE_STYLE,
          display: 'block',
          margin: '1.5rem auto',
        }}
      />
    ),
    ...components,
  };
}
