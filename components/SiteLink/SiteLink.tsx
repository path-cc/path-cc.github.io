'use client';

import type { ComponentProps } from 'react';
import NextLink from 'next/link';

/** Paths that name a file to download or view rather than a page. */
const FILE_PATH = /\.(?:bib|csv|docx?|gif|ics|jpe?g|pdf|png|pptx?|svg|txt|webp|xlsx?|zip)$/i;

type SiteLinkProps = ComponentProps<typeof NextLink>;

/**
 * The element behind every MUI link and button on the site: `next/link` for
 * pages, and a plain anchor for files, which have no route to prefetch.
 */
export default function SiteLink(props: SiteLinkProps) {
  const { href } = props;
  if (typeof href === 'string' && FILE_PATH.test(href.split(/[?#]/)[0])) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { as, replace, scroll, shallow, passHref, prefetch, legacyBehavior, onNavigate, ...anchor } = props;
    return <a {...anchor} href={href} />;
  }
  return <NextLink {...props} />;
}
