import type { ReactNode } from 'react';
import type { MDXComponents } from 'mdx/types';

/**
 * Components for an MDX file rendered inside a page layout: the styled
 * elements from `mdx-components.tsx` apply, but without the page wrapper
 * (which would add a second `<main>`).
 */
export const MDX_BODY: MDXComponents = {
  wrapper: ({ children }: { children?: ReactNode }) => <>{children}</>,
};
