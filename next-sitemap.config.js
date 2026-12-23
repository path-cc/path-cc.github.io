/* eslint-disable @typescript-eslint/no-require-imports -- next-sitemap loads this file as CommonJS. */
const fs = require('node:fs');
const path = require('node:path');

const EXPORT_DIR = path.join(__dirname, 'out');

/** Pages that ask not to be indexed, and redirect stubs. */
const NOT_INDEXABLE = /<meta\s+name="robots"\s+content="[^"]*noindex|<meta\s+http-equiv="refresh"/i;

/** Every exported HTML file, relative to the export root, with a leading slash. */
function exportedHtmlFiles(dir = EXPORT_DIR) {
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) return exportedHtmlFiles(full);
		return entry.name.endsWith('.html')
			? ['/' + path.relative(EXPORT_DIR, full).split(path.sep).join('/')]
			: [];
	});
}

/**
 * The key next-sitemap derives from an exported file: it drops the first
 * `index` and the first `.html`, so `a/index.html` becomes `a/` and
 * `genindex.html` becomes `gen`.
 */
function sitemapKey(file) {
	return file.replace('index', '').replace('.html', '').trim();
}

/** The URL a file is served at: `a/index.html` at `a/`, any other file at its own name. */
function servedPath(file) {
	return file.endsWith('/index.html') ? file.slice(0, -'index.html'.length) : file;
}

function isIndexable(file) {
	return !NOT_INDEXABLE.test(fs.readFileSync(path.join(EXPORT_DIR, file), 'utf8'));
}

/**
 * True when the derived key, with the trailing slash the sitemap adds, is not
 * the URL the file is served at. That is the case for the static `.html`
 * documents copied from `public/`, which keep their file names.
 */
function isMisnamed(file) {
	return sitemapKey(file).replace(/\/?$/, '/') !== servedPath(file);
}

/** @type {import('next-sitemap').IConfig} */
module.exports = {
	siteUrl: `https://${process.env.HOSTNAME || 'path-cc.io'}`,
	output: "export",
	// Match `trailingSlash: true` in next.config.mjs
	trailingSlash: true,
	// Leaves out noindex pages and redirect stubs, and the misnamed keys of
	// static documents, which `additionalPaths` lists at their real URLs.
	exclude: async () =>
		exportedHtmlFiles()
			.filter((file) => !isIndexable(file) || isMisnamed(file))
			.map(sitemapKey),
	additionalPaths: async (config) =>
		Promise.all(
			exportedHtmlFiles()
				.filter((file) => isMisnamed(file) && isIndexable(file))
				.map(async (file) => {
					const loc = servedPath(file);
					return { ...(await config.transform(config, loc)), trailingSlash: loc.endsWith('/') };
				})
		),
}
