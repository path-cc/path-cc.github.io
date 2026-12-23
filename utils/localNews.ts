import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { BackendArticle } from '@chtc/web-components/content';
import { getSiteArticles } from '@/utils/articles';
import { FALLBACK_CARD_IMAGE, withLeadingSlash } from '@/utils/images';
import { firstParagraph } from '@/utils/markdown';
import { recordRemoteImages } from '@/utils/remoteImages';

const NEWS_DIR = path.join(process.cwd(), 'content', 'news');

/** A news post kept in this repository rather than in the shared Articles repository. */
export interface LocalNewsPost extends BackendArticle {
  /** Posts that list articles on their page leave the date out of the header. */
  hideDate: boolean;
}

/** `YYYY-MM-DD` at the start of a file name. */
const FILE_DATE = /^(\d{4})-(\d{1,2})-(\d{1,2})-/;

function toDate(value: unknown, fileName: string): Date {
  if (value instanceof Date) return value;
  if (typeof value === 'string') {
    // `2021-08-12 12:00:00 -0600` is not ISO 8601; give it a `T` and a colon in the offset.
    const iso = value.replace(
      /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}:\d{2})\s*([+-]\d{2})(\d{2})$/,
      '$1T$2$3:$4'
    );
    const parsed = new Date(iso);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  const match = FILE_DATE.exec(fileName);
  if (match) {
    const [, y, m, d] = match;
    return new Date(Date.UTC(Number(y), Number(m) - 1, Number(d), 12));
  }
  return new Date(0);
}

function readPost(fileName: string): LocalNewsPost {
  const slug = fileName.replace(/\.md$/, '');
  const { data, content } = matter(fs.readFileSync(path.join(NEWS_DIR, fileName), 'utf8'));
  const imagePath: string | undefined = data.image?.path ?? data.image_src;
  const image = imagePath
    ? {
        path: withLeadingSlash(imagePath),
        alt: data.image?.alt ?? data.image_alt ?? '',
      }
    : FALLBACK_CARD_IMAGE;

  return {
    slug: [slug],
    path: fileName,
    content,
    title: String(data.title).trim(),
    author: data.author,
    date: toDate(data.date, fileName),
    publish_on: ['path'],
    type: 'news',
    image,
    excerpt: (data.excerpt ?? data.description ?? firstParagraph(content))?.toString().trim(),
    hideDate: data.hide_date === true,
  };
}

/** Every local news post, newest first. */
export function getLocalNews(): LocalNewsPost[] {
  const posts = fs
    .readdirSync(NEWS_DIR)
    .filter((fileName) => fileName.endsWith('.md'))
    .map(readPost)
    .sort((a, b) => b.date.getTime() - a.date.getTime());
  recordRemoteImages(posts.map((post) => post.image.path));
  return posts;
}

/** One local post by the slug its page was generated for. */
export function getLocalNewsPost(slug: string[]): LocalNewsPost | undefined {
  const key = slug.join('/');
  return getLocalNews().find((post) => post.slug.join('/') === key);
}

/**
 * Everything the news listing shows: the published news articles and the
 * local posts, newest first.
 */
export async function getAllNews(): Promise<BackendArticle[]> {
  const articles = await getSiteArticles('news');
  return [...articles, ...getLocalNews()].sort(
    (a, b) => b.date.getTime() - a.date.getTime()
  );
}
