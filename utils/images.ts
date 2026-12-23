import type { CSSProperties } from 'react';

/** How an image in the body of a page looks. */
export const CONTENT_IMAGE_STYLE = { maxWidth: '100%', height: 'auto', borderRadius: 8 } satisfies CSSProperties;

/** `<img sizes>` for an image in a body column, which is an `md` container at most. */
export const BODY_IMAGE_SIZES = '(max-width: 900px) 100vw, 852px';

/** Dimensions assumed for an image that declares none; the optimizer needs both. */
export const FALLBACK_IMAGE_SIZE = { width: 1200, height: 800 };

/** Card art for items that carry none of their own. */
export const FALLBACK_CARD_IMAGE = {
  path: '/images/news/path-share.png',
  alt: 'Partnership to Advance Throughput Computing',
};

/** Parse an HTML dimension attribute, which may arrive as a string. */
export function toPixels(value: unknown): number | undefined {
  const parsed = typeof value === 'number' ? value : Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

/** An image path from front matter as a site URL; absolute URLs are kept. */
export function withLeadingSlash(imagePath: string): string {
  return imagePath.startsWith('/') || imagePath.startsWith('http') ? imagePath : `/${imagePath}`;
}
