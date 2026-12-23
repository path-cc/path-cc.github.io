import type { Metadata } from 'next';
import {
  openGraphDefaults,
  pageTitle,
  shareImages,
  twitterDefaults,
} from '@chtc/web-components/content';
import { plainText } from '@/utils/markdown';
import { PATH_SITE } from '@/site.config';

/**
 * Metadata for a listing page: title, description, and its own canonical URL.
 *
 * The library builds metadata from a piece of content; a listing page has
 * none, so this assembles the same shape from the two lines of copy a list
 * page does have. It emits a complete `openGraph` block for the reason given
 * in `openGraphDefaults`: Next replaces the inherited one rather than
 * merging it.
 */
export function listingMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  const full = pageTitle(title, PATH_SITE);
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...openGraphDefaults(PATH_SITE),
      type: 'website',
      title: full,
      description,
      url: path,
      images: shareImages(undefined, undefined, PATH_SITE),
    },
    twitter: { ...twitterDefaults, title: full, description },
  };
}

/** Hosts that are this site; a canonical naming one of them means "this page". */
const OWN_HOSTS = new Set(['path-cc.io', 'www.path-cc.io']);

/**
 * An article's `canonical_url`, unless it names this site: a canonical
 * pointing at another address of the page itself would name a redirect as the
 * authoritative copy. Syndicated articles keep their off-site canonical;
 * values wrapped in parentheses or padded with whitespace are cleaned up, and
 * anything still unparseable is dropped.
 */
export function offSiteCanonical(raw: string | undefined): string | undefined {
  const cleaned = raw?.trim().replace(/^\((.*)\)$/, '$1').trim();
  if (!cleaned) return undefined;
  try {
    const url = new URL(cleaned);
    return OWN_HOSTS.has(url.hostname) ? undefined : url.href;
  } catch {
    return undefined;
  }
}

/** Search results cut descriptions off at about this many characters. */
const DESCRIPTION_LIMIT = 160;
/** Whole sentences shorter than this say too little, so the text is cut mid-sentence instead. */
const SENTENCES_MINIMUM = 70;
/** A full stop after one of these, or after an initial, does not end a sentence. */
const ABBREVIATION = /(?:\b(?:[A-Z]|Dr|Prof|Mr|Ms|Mrs|St|vs|etc|No|Inc)|\b[a-z]\.[a-z])\.$/;

/**
 * Markdown as a page description that search results show in full: as many
 * whole sentences as fit, or else the words that fit and an ellipsis.
 */
export function metaDescription(markdown: string | undefined): string | undefined {
  const text = plainText(markdown);
  if (!text) return undefined;
  if (text.length <= DESCRIPTION_LIMIT) return text;

  let sentences = '';
  for (const end of text.matchAll(/[.!?][”"’')]*(?=\s)/g)) {
    const candidate = text.slice(0, end.index + end[0].length);
    if (candidate.length > DESCRIPTION_LIMIT) break;
    if (!ABBREVIATION.test(candidate)) sentences = candidate;
  }
  if (sentences.length >= SENTENCES_MINIMUM) return sentences;

  const cut = text.slice(0, DESCRIPTION_LIMIT);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–—-]+$/, '')}…`;
}

/**
 * Page metadata with its description, and the copies link previews use, taken
 * from `markdown`, or shortened from its own when there is none.
 */
export function withMetaDescription(metadata: Metadata, markdown?: string): Metadata {
  const description = metaDescription(markdown?.trim() || metadata.description || undefined);
  return {
    ...metadata,
    description,
    openGraph: { ...metadata.openGraph, description },
    twitter: { ...metadata.twitter, description },
  };
}
