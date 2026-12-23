/**
 * The remark and rehype plugins every `app/**\/page.mdx` page is compiled
 * with.
 *
 * Turbopack cannot take plugin functions from the config, only module names
 * and serializable options, so plugins are named by module.
 */
export const mdxOptions = {
  remarkPlugins: [
    // `export const frontmatter`, read from the module like any other export.
    'remark-frontmatter',
    'remark-mdx-frontmatter',
    'remark-gfm',
  ],
  rehypePlugins: [
    'rehype-slug',
    // `export const tableOfContents`, with the ids rehype-slug gave the headings.
    '@stefanprobst/rehype-extract-toc',
    '@stefanprobst/rehype-extract-toc/mdx',
  ],
};
