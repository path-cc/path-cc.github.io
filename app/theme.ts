'use client';

import { createTheme, type Theme } from '@mui/material/styles';
import { pathTheme as baseTheme } from '@chtc/web-components/themes';
import SiteLink from '@/components/SiteLink';

/** The PATh brand red, used for links, the footer and every accent. */
export const BRAND_RED = baseTheme.palette.primary.main;
/** The brand red darkened, for the strip below the footer. */
export const BRAND_RED_DARK = '#a50c32';
/** The grey the brand uses for body copy. */
export const BRAND_STEEL = '#5C5A5A';

/** Marks the element that has keyboard focus. */
const FOCUS_OUTLINE = { outline: `2px solid ${BRAND_RED_DARK}`, outlineOffset: '2px' } as const;

/**
 * Presentation layer on top of the PATh brand theme
 * (`@chtc/web-components/themes`), which supplies the primary and secondary
 * colors, the typeface and responsive heading sizes. This layer adds the
 * brand's greys, a lighter type scale, softer surfaces, rounded shapes, no
 * all-caps buttons and `SiteLink` behind links and buttons, so MUI components
 * site-wide pick them up. The shared content components (article, event,
 * staff cards) are styled against this theme.
 */
const theme = createTheme(baseTheme, {
  palette: {
    primary: { dark: BRAND_RED_DARK, contrastText: '#ffffff' },
    text: { primary: '#1d1d1f', secondary: BRAND_STEEL },
  },
  shape: { borderRadius: 12 },
  typography: {
    h1: { fontWeight: 300, letterSpacing: '-0.01em', lineHeight: 1.1 },
    h2: { fontWeight: 300, letterSpacing: '-0.01em', lineHeight: 1.15 },
    h3: { fontWeight: 400, lineHeight: 1.2 },
    h4: { fontWeight: 400 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
  },
  components: {
    MuiLink: {
      // A link in running text is underlined. Titles, cards and menus, where
      // the setting already says "link", pass `underline='hover'` or `'none'`.
      defaultProps: { component: SiteLink, underline: 'always' },
      styleOverrides: {
        root: ({ ownerState }: { ownerState: { color?: unknown } }) => ({
          textUnderlineOffset: '0.15em',
          textDecorationColor: 'currentcolor',
          // Long addresses wrap instead of leaving their container.
          overflowWrap: 'break-word',
          ...((ownerState.color === undefined || ownerState.color === 'primary') && {
            '&:hover': { color: BRAND_RED_DARK },
          }),
          '&:focus-visible': { ...FOCUS_OUTLINE, borderRadius: 2 },
        }),
      },
    },
    MuiTypography: {
      // Subtitles are text; a heading names its level with `component`.
      defaultProps: { variantMapping: { subtitle1: 'p', subtitle2: 'p' } },
    },
    MuiButtonBase: {
      // Route any `<Button href>` / `<IconButton href>` / clickable
      // ButtonBase through `SiteLink`. Set via the theme (not a per-call
      // `component` prop) so it also works from Server Components without
      // passing a function across the RSC boundary. External and mailto
      // hrefs fall back to a normal anchor.
      defaultProps: { LinkComponent: SiteLink },
      styleOverrides: { root: { '&.Mui-focusVisible': FOCUS_OUTLINE } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 10, paddingInline: '1.15rem' },
        sizeLarge: { paddingInline: '1.6rem', paddingBlock: '0.7rem' },
        containedPrimary: ({ theme }: { theme: Theme }) => ({
          '&:hover': { backgroundColor: theme.palette.primary.dark },
        }),
      },
    },
    // Rows of a menu or drawer touch its edges, so their outline is drawn inside them.
    MuiMenuItem: {
      styleOverrides: { root: { '&.Mui-focusVisible': { ...FOCUS_OUTLINE, outlineOffset: '-2px' } } },
    },
    MuiListItemButton: {
      styleOverrides: { root: { '&.Mui-focusVisible': { ...FOCUS_OUTLINE, outlineOffset: '-2px' } } },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }: { theme: Theme }) => ({
          borderRadius: theme.shape.borderRadius,
          border: `1px solid ${theme.palette.divider}`,
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: ({ theme }: { theme: Theme }) => ({ borderRadius: theme.shape.borderRadius }),
      },
    },
    MuiStack: {
      // Space with `gap`, not margins, so wrapped rows (tag chips) are spaced too.
      defaultProps: { useFlexGap: true },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 600 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { verticalAlign: 'top', lineHeight: 1.5 },
        head: ({ theme }: { theme: Theme }) => ({ fontWeight: 700, backgroundColor: theme.palette.grey[100] }),
      },
    },
  },
});

export default theme;
