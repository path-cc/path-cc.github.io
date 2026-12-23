# PATh - Partnership to Advance Throughput Computing

[PATh](https://path-cc.io/) brings together the Center for High Throughput Computing and the OSG in order to advance the nation’s campuses and science communities through the use of distributed High Throughput Computing.

This website is a statically exported [Next.js](https://nextjs.org/) site built with [MUI](https://mui.com/) and the shared [`@chtc/web-components`](https://github.com/CHTC/web-components) library. Please create a pull request to modify the website.

## Development

Requires Node.js 22 and pnpm (the version is pinned by `packageManager` in `package.json`; `corepack enable` picks it up).

```shell
pnpm install
pnpm dev
```

The site is then at http://localhost:3000.

Set `GITHUB_TOKEN` (for example `export GITHUB_TOKEN=$(gh auth token)`) so the content fetches described below are not rate-limited by GitHub.

### Using Docker

```shell
docker compose up
```

### Where things live

| Path | What it holds |
| --- | --- |
| `app/<route>/` | One directory per URL. A page is `page.tsx` (or `page.mdx`); page-only components sit in `_components/`, data in `_data/` or `_lib/`. |
| `components/` | Components shared by several pages (header, footer, sidebars, layouts, markdown renderers). |
| `utils/` | Data access for the shared content repositories, metadata helpers and the image bookkeeping for the optimizer. |
| `content/` | Markdown and data that belong to this site only: local news posts (`news/`), GIL reports (`gil/`), NAIRR reports (`nairr/`), older events (`events/`), Throughput Computing participant lists and standalone pages. |
| `public/` | Static files served as-is, at the same URL (`public/images/x.png` is `/images/x.png`). |
| `static-redirects.json`, `redirects/*.json` | Redirects for URLs that moved; see [Redirects](#redirects). |
| `scripts/` | Build steps and the migration and export audits. |

### Content from the shared repositories

News, user spotlights, events, presentations and the team list are not stored here. They are fetched at build time from [CHTC/Articles](https://github.com/CHTC/Articles), [CHTC/events](https://github.com/CHTC/events), [CHTC/Presentations](https://github.com/CHTC/Presentations) and [CHTC/staff-list](https://github.com/CHTC/staff-list), which the CHTC, OSG and PATh sites share.

Each item has a `publish_on` list in its front matter. This site shows only the items whose list includes `path`:

```yaml
publish_on:
  - path
  - chtc
```

To add or change a news story, spotlight, event or presentation, open a pull request on the content repository, not here. The next build of this site picks it up; the deploy workflow runs three times a day for that reason.

Articles of type `news` appear under `/news/<y>/<m>/<d>/<name>/` and articles of type `user` under `/spotlights/<y>/<m>/<d>/<name>/`. Legacy URLs for these items, and for items published only on a sibling site, get redirect pages (see `scripts/content-redirects.mjs`).

The getters in `utils/` (`getSiteArticles`, `getSiteEvents`, `getSitePresentations`, `getStaff`) wrap the library's GitHub requests in `withRetry` from `utils/retry.ts`, which retries a failed request with backoff, so a brief network error does not fail the build.

### Code standards

See [`AGENTS.md`](AGENTS.md) and [`.ai/instructions.md`](.ai/instructions.md).

## Building

```shell
pnpm build
```

`pnpm build` writes the static site to `out/`. Its `postbuild` step:

1. checks the remote images the pages declared,
2. optimizes every image (`next-image-export-optimizer`),
3. writes the sitemap (`next-sitemap`),
4. writes the redirect pages (`scripts/generate-redirects.mjs`).

Running `next build` directly skips all of that. To look at the result, serve `out/` with any static server, for example `npx serve out`.

### Checks

```shell
pnpm lint                              # ESLint
pnpm exec tsc --noEmit                 # type check
pnpm compare:migration                 # every legacy URL resolves to a page or redirect in out/
python3 scripts/audit-export.py out    # metadata, canonical and optimized-image audit of out/
```

### Lighthouse scan

[Unlighthouse](https://unlighthouse.dev) runs Lighthouse over the pages in the sitemap and shows the scores in the browser. Pages of the same kind, such as news articles, are sampled. Reports go to `.unlighthouse/`.

```shell
pnpm unlighthouse:live                 # scan https://path-cc.io

npx serve out -l 4173                  # or serve a local build,
pnpm unlighthouse:local                # and scan it from a second terminal
```

## Redirects

The site is a static export, so Next.js `redirects()` are not available. Instead, `scripts/generate-redirects.mjs` writes a small HTML page at each old URL that forwards the visitor (a meta refresh, plus a script that keeps the `#fragment`).

Hand-written redirects live in `static-redirects.json` and in one file per site area under `redirects/` (`redirects/services.json`, `redirects/docs.json`, …). Every `redirects/*.json` file is read. To add a redirect, add an entry to the file for that area, or create a new file:

```json
[
  { "source": "/old/path/", "destination": "/new/path/", "text": "Title of the new page" }
]
```

`destination` may be a path on this site or a full URL on another site. `text` is the link text shown if the browser does not forward automatically. A redirect never overwrites a real page: if `out/` already has a file at `source`, the entry is skipped.

### `.html` URLs

Pages are exported with `trailingSlash: true`, so every page lives at `/x/` (the file `out/x/index.html`). GitHub Pages serves `/x.html` from the file `out/x.html`, not from that directory, so a legacy `.html` URL needs both:

- the real page at `/x/`, built from `app/x/page.tsx`, and
- a redirect entry with `"source": "/x.html"` and `"destination": "/x/"`.

`generate-redirects.mjs` writes a source that ends in a file extension as that file (`out/x.html`), and any other source as `<source>/index.html`.

## Deployment

To have your changes merged into the main website you must create a pull request and get one review before you are allowed to merge.

The `Deploy Next.js site to Pages` workflow (`.github/workflows/nextjs.yml`) builds the site:

- on every pull request: it checks the site's internal links and publishes a preview to the CHTC website-preview server;
- on every push to `main`, three times a day (to pick up new content) and on manual runs: it deploys `out/` to GitHub Pages, served at https://path-cc.io/ (`public/CNAME`).
