// Computes the dynamic legacy → new redirects for the content collections
// (articles, events, presentations) from the live GitHub sources. This imports
// the app's TypeScript data utilities, so it only runs under a TS loader (tsx):
// it is used by generate-redirects.mjs (postbuild) and, opportunistically, by
// compare-migration.mjs.

// Runs under tsx (see package.json `postbuild`), which resolves the
// library's ESM `content` entry with its named exports intact.
import { getArticles, getEvents, getPresentations } from '@chtc/web-components/content';
import { articleHref } from '../utils/articles';
import { offSiteCanonical } from '../utils/metadata';
import { withRetry } from '../utils/retry';

/** @typedef {{ source: string, destination: string, text?: string }} Redirect */

const SITE = 'path';

/** The sibling sites, in the order a visitor is sent to them. */
const SIBLINGS = [
  { key: 'osg', origin: 'https://osg-htc.org' },
  { key: 'chtc', origin: 'https://chtc.cs.wisc.edu' },
];

const publishedOn = (item, site) =>
  Array.isArray(item.publish_on) && item.publish_on.includes(site);

/**
 * The file name as the Jekyll site addressed it: runs of dashes collapsed and
 * none left at the end (`a--b-.md` was published at `/…/a-b/`).
 */
const jekyllName = (name) => name.replace(/-{2,}/g, '-').replace(/-+$/, '');

/** A dated slug (`[y, m, d, name]`) as a path under its section. */
const jekyllPath = (slug) => [...slug.slice(0, -1), jekyllName(slug.at(-1))].join('/');

/** The first sibling site that publishes this item, if any. */
const sibling = (item) => SIBLINGS.find(({ key }) => publishedOn(item, key));

/**
 * Legacy article URLs → their new paths.
 *
 * The Jekyll site published every article in the shared CHTC/Articles
 * repository, PATh's or not, at `/news/<file name>/` (`permalink: pretty`),
 * where the file name is `<y>-<m>-<d>-<name>`. PATh's articles go to their
 * page here (see `articleHref`); the rest go to the sibling site that
 * publishes them, or else to the original their `canonical_url` names, or to
 * the news listing.
 * @returns {Promise<Redirect[]>}
 */
export async function articleRedirects() {
  const articles = await withRetry('Fetching articles', () => getArticles('CHTC', 'Articles', 'main'));
  return articles.flatMap((article) => {
    const source = `/news/${jekyllName(article.slug.join('-'))}/`;
    let destination;
    if (publishedOn(article, SITE)) {
      destination = articleHref(article);
    } else {
      const other = sibling(article);
      const section = article.type === 'news' ? 'news' : 'spotlights';
      destination = other
        ? `${other.origin}/${section}/${article.slug.join('/')}/`
        : (offSiteCanonical(article.canonical_url) ?? '/news/');
    }
    if (destination === source) return [];
    return [{ source, destination, text: article.title }];
  });
}

/**
 * Redirects for a dated collection (`/<section>/<y>/<m>/<d>/<name>/`).
 *
 * The Jekyll site built every item at the address its file name gives (see
 * `jekyllName`). PATh's own items keep that address here, so they only need a
 * rule when the file name has dashes the old address dropped; the others go
 * to the sibling site that publishes them, or to the section's listing.
 * @returns {Redirect[]}
 */
function datedRedirects(items, section) {
  return items.flatMap((item) => {
    const real = `/${section}/${item.slug.join('/')}/`;
    const legacy = `/${section}/${jekyllPath(item.slug)}/`;
    if (publishedOn(item, SITE)) {
      return legacy === real ? [] : [{ source: legacy, destination: real, text: item.title }];
    }
    const other = sibling(item);
    return [
      {
        source: legacy,
        destination: other ? `${other.origin}${real}` : `/${section}/`,
        text: item.title,
      },
    ];
  });
}

/**
 * Legacy event URLs (`/events/<y>/<m>/<d>/<name>/`).
 * @returns {Promise<Redirect[]>}
 */
export async function eventRedirects() {
  return datedRedirects(await withRetry('Fetching events', () => getEvents('CHTC', 'events', 'main')), 'events');
}

/**
 * Legacy presentation URLs (`/presentations/<y>/<m>/<d>/<name>/`).
 * @returns {Promise<Redirect[]>}
 */
export async function presentationRedirects() {
  return datedRedirects(
    await withRetry('Fetching presentations', () => getPresentations('CHTC', 'Presentations', 'main')),
    'presentations'
  );
}
