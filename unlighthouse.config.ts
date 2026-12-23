// Defaults to production. `pnpm unlighthouse:local` scans a local build served
// on port 4173 (`npx serve out -l 4173`).
const SITE = process.env.UNLIGHTHOUSE_SITE ?? 'https://path-cc.io';

const isLocal = ['localhost', '127.0.0.1'].includes(new URL(SITE).hostname);

/** Sections whose pages all share one template, so a few stand for the rest. */
const TEMPLATED = /^\/(news|spotlights|events|presentations|GIL)\/./;
const PAGES_PER_TEMPLATE = 5;

/** The path of every page or nested sitemap in a sitemap file. */
async function fetchPaths(sitemap: string): Promise<string[]> {
  const res = await fetch(new URL(sitemap, SITE));
  if (!res.ok) throw new Error(`Failed to fetch ${sitemap} from ${SITE}: ${res.status}`);
  const xml = await res.text();
  // Sitemaps name the production host whichever site serves them.
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => new URL(loc.trim()).pathname);
  return xml.includes('<sitemapindex') ? (await Promise.all(paths.map(fetchPaths))).flat() : paths;
}

/** `count` items spread evenly over the list. */
function spread<T>(items: T[], count: number): T[] {
  if (items.length <= count) return items;
  return Array.from({ length: count }, (_, i) => items[Math.floor((i * items.length) / count)]);
}

/** Every page of its own kind, and a few of each templated section. */
async function pagesToScan(): Promise<string[]> {
  const pages: string[] = [];
  const sections = new Map<string, string[]>();
  for (const path of new Set(await fetchPaths('/sitemap.xml'))) {
    const section = TEMPLATED.exec(path)?.[1];
    if (section) sections.set(section, [...(sections.get(section) ?? []), path]);
    else if (!path.startsWith('/404')) pages.push(path);
  }
  return [...pages, ...[...sections.values()].flatMap((paths) => spread(paths, PAGES_PER_TEMPLATE))];
}

export default async function config() {
  return {
    site: SITE,
    // A list, because Unlighthouse ignores a function here that takes no arguments.
    urls: await pagesToScan(),
    // Simulate a phone on a slow connection for local builds too, which are otherwise measured at full speed.
    scanner: { throttle: true },
    // One page at a time, so pages do not slow each other's scores down.
    puppeteerClusterOptions: { maxConcurrency: 1 },
    lighthouseOptions: {
      // Keep scans of a local build out of the site's visitor statistics.
      blockedUrlPatterns: isLocal ? ['*analytics.osg-htc.org*', '*googletagmanager.com*', '*google-analytics.com*'] : [],
    },
  };
}
