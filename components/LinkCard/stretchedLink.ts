/**
 * Styles that extend a link's click target over the whole `LinkCard` it is
 * in. The card draws the focus outline, so the link has none of its own.
 */
export const stretchedLink = {
  '&::after': { content: '""', position: 'absolute', inset: 0 },
  '&:focus-visible': { outline: 'none' },
} as const;
