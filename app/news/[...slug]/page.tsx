import type { Metadata } from 'next';
import { articleMetadata, formatLongDate } from '@chtc/web-components/content';
import MarkdownContainer from '@/components/MarkdownContainer';
import PostLayout from '@/components/PostLayout';
import { articleHref, getSiteArticle, getSiteArticles } from '@/utils/articles';
import { getAllNews, getLocalNewsPost } from '@/utils/localNews';
import { offSiteCanonical, withMetaDescription } from '@/utils/metadata';
import { PATH_SITE } from '@/site.config';

/** Marks where a post lists the published user stories. */
const USER_STORIES_MARKER = '<!-- user-stories -->';

export async function generateStaticParams() {
  return (await getAllNews()).map((article) => ({ slug: article.slug }));
}

type Params = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const slug = (await params).slug;
  const article = getLocalNewsPost(slug) ?? (await getSiteArticle(slug));
  return withMetaDescription(
    articleMetadata(
      { ...article, canonical_url: offSiteCanonical(article.canonical_url) },
      {
        // Explicit trailing slash: a dotted last segment would otherwise be
        // treated as a file name and skip `trailingSlash`.
        path: `/news/${slug.join('/')}/`,
        site: PATH_SITE,
      }
    ),
    article.excerpt
  );
}

/** The user stories as a markdown list: title, link and year. */
async function userStoriesList(): Promise<string> {
  const stories = await getSiteArticles('user');
  return stories
    .map(
      (story) =>
        `- **[${story.title}](${articleHref(story)})** (${story.date.getUTCFullYear()})`
    )
    .join('\n\n');
}

export default async function Page({ params }: Params) {
  const slug = (await params).slug;
  const local = getLocalNewsPost(slug);

  if (local) {
    const content = local.content.includes(USER_STORIES_MARKER)
      ? local.content.replace(USER_STORIES_MARKER, await userStoriesList())
      : local.content;
    return (
      <PostLayout
        title={local.title}
        byline={local.author}
        date={local.hideDate ? undefined : formatLongDate(local.date)}
      >
        <MarkdownContainer content={content} />
      </PostLayout>
    );
  }

  const article = await getSiteArticle(slug);
  return (
    <PostLayout title={article.title} byline={article.author} date={formatLongDate(article.date)}>
      <MarkdownContainer content={article.content} />
    </PostLayout>
  );
}
