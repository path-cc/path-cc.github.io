import type { Metadata } from 'next';
import {
  articleMetadata,
  formatLongDate,
  type BackendArticle,
} from '@chtc/web-components/content';
import MarkdownContainer from '@/components/MarkdownContainer';
import PostLayout from '@/components/PostLayout';
import { getSiteArticle, getSiteArticles } from '@/utils/articles';
import { offSiteCanonical, withMetaDescription } from '@/utils/metadata';
import { PATH_SITE } from '@/site.config';

/** User stories live here; news has its own section at `/news`. */
const PAGE_TYPES: BackendArticle['type'][] = ['user'];

export async function generateStaticParams() {
  const articles = await getSiteArticles();
  return articles
    .filter((article) => PAGE_TYPES.includes(article.type))
    .map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const article = await getSiteArticle(slug);
  return withMetaDescription(
    articleMetadata(
      { ...article, canonical_url: offSiteCanonical(article.canonical_url) },
      {
        // Explicit trailing slash: a dotted last segment would otherwise be
        // treated as a file name and skip `trailingSlash`.
        path: `/spotlights/${slug.join('/')}/`,
        site: PATH_SITE,
      }
    ),
    article.excerpt
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const slug = (await params).slug;
  const article = await getSiteArticle(slug);

  return (
    <PostLayout title={article.title} byline={article.author} date={formatLongDate(article.date)}>
      <MarkdownContainer content={article.content} />
    </PostLayout>
  );
}
