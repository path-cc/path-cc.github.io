import type { MetadataRoute } from 'next';
import { siteConfig } from '@/site.config';

/*
 * Web app manifest, emitted at /manifest.webmanifest and linked from every
 * page. Colors are the brand values from `app/theme.ts` — repeated as
 * literals rather than imported, because that module is a client component
 * and this route has no reason to pull MUI's theme factory into the build.
 */
// `manifest.ts` is a Route Handler, and a statically exported site has no
// server to run it on request, so it has to be marked static explicitly.
export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff', // palette.background.default
    theme_color: '#d41041', // BRAND_RED
    icons: [
      {
        src: '/images/logo/Logo_Round_Med.png',
        type: 'image/png',
        sizes: '300x300',
      },
      {
        src: '/images/logo/Logo_Round.png',
        type: 'image/png',
        sizes: '1771x1772',
      },
    ],
  };
}
