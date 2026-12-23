/** The fixed lists the home page renders: maps, service order, videos and partners. */

/** YouTube videos shown as thumbnails under "Documentation & Training". */
export const VIDEO_IDS = ['D14eMrkZ2gQ', '0JQ8or3lue0', 'azA7-4cPYEY', 'igU0RQFkR20'];

export interface MapTile {
  title: string;
  href: string;
  /** Preview image under `public/`, 2:1. */
  image: string;
  width: number;
  height: number;
}

const OSG_MAP = 'https://map.osg-htc.org';

/** The "OSG by Maps" tiles. */
export const MAPS: MapTile[] = [
  {
    title: 'HTCondor Systems',
    href: 'https://htcondor.org/user-map',
    image: '/images/osg_map_previews/HTCSS_Users.png',
    width: 1001,
    height: 501,
  },
  {
    title: 'All OSG',
    href: `${OSG_MAP}#45.737115,-90.140436|2`,
    image: '/images/osg_map_previews/Sites.png',
    width: 1000,
    height: 500,
  },
  {
    title: 'OSPool',
    href: `${OSG_MAP}?view=OSPool#15.737115,-90.140436|3`,
    image: '/images/osg_map_previews/OSPool_Contributors.png',
    width: 1000,
    height: 500,
  },
  {
    title: 'OSDF',
    href: `${OSG_MAP}?view=OpenScienceDataFederation#45.737115,-90.140436|2`,
    image: '/images/osg_map_previews/OSDF.png',
    width: 1000,
    height: 500,
  },
  {
    title: 'CC*',
    href: `${OSG_MAP}?view=CCStar#38.737115,-90.140436|5`,
    image: '/images/osg_map_previews/CC-Star.png',
    width: 1000,
    height: 500,
  },
];

/** The order of the home page's "Services" grid, by service page URL. */
export const HOME_SERVICE_ORDER = [
  '/services/credit-accounts/',
  '/services/facilitation/',
  '/services/gil/',
  '/services/nrp/',
  '/services/production-services/',
  '/services/software-development/',
  '/services/research-computing/',
];

export interface Partner {
  name: string;
  href: string;
  image: string;
  width: number;
  height: number;
  /** Shown on hover and focus. */
  note?: string;
  /** Grid columns (of 12) the logo spans from `sm` and from `lg` up. */
  columns: { sm: number; lg: number };
}

/** Partner logos, in two rows as on the page. */
export const PARTNER_ROWS: Partner[][] = [
  [
    {
      name: 'Center for High Throughput Computing',
      href: 'https://chtc.cs.wisc.edu/',
      columns: { sm: 6, lg: 4 },
      image: '/images/logo/CHTC_Sticker_Short.svg',
      width: 704,
      height: 216,
    },
    {
      name: 'Open Science Grid',
      href: 'https://osg-htc.org/',
      columns: { sm: 5, lg: 3 },
      image: '/images/logo/OSG-logo-no-text.svg',
      width: 586,
      height: 291,
    },
  ],
  [
    {
      name: 'Pelican',
      href: 'https://pelicanplatform.org/',
      columns: { sm: 5, lg: 3 },
      image: '/images/logo/PelicanPlatformLogo.png',
      width: 18844,
      height: 6690,
    },
    {
      name: 'National Research Platform',
      href: 'https://nationalresearchplatform.org/',
      columns: { sm: 6, lg: 4 },
      image: '/images/logo/NRP_Horizontal_Logo.webp',
      width: 2192,
      height: 404,
      note: 'NRP is a significant provider of capacity to the OSPool.',
    },
    {
      name: 'National Data Platform',
      href: 'https://nationaldataplatform.org/',
      columns: { sm: 6, lg: 4 },
      image: '/images/logo/National_Data_Platform_horiz_stacked.svg',
      width: 13654,
      height: 2377,
    },
  ],
];

/** A block that is a link as a whole: it lifts off the page when hovered or focused. */
export const HOVER_LIFT = {
  borderRadius: '6px',
  transition: 'box-shadow .15s ease-in-out',
  '&:hover, &:focus-visible': { boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.15)' },
} as const;
