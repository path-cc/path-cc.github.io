import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { BackendEvent } from '@chtc/web-components/content';
import { toIsoDay } from '@/utils/eventDate';
import { withLeadingSlash } from '@/utils/images';

const EVENTS_DIR = path.join(process.cwd(), 'content', 'events');

const SIDEBAR_MARKER = '<!-- sidebar -->';
const ENDBLOCK_MARKER = '<!-- endblock -->';

function readEvent(fileName: string): BackendEvent {
  const slug = fileName.replace(/\.md$/, '');
  const { data, content } = matter(fs.readFileSync(path.join(EVENTS_DIR, fileName), 'utf8'));
  const [main, afterMain = ''] = content.split(SIDEBAR_MARKER);
  const [sidebar, endblock = ''] = afterMain.split(ENDBLOCK_MARKER);
  const title = String(data.title).trim();

  return {
    slug: [slug],
    path: fileName,
    title,
    short_title: data.short_title,
    start_date: toIsoDay(data.start_date),
    end_date: toIsoDay(data.end_date),
    publish_on: ['path'],
    excerpt: data.excerpt?.toString().trim(),
    image: data.image
      ? { path: withLeadingSlash(data.image), alt: title }
      : undefined,
    banner: data.header_image
      ? {
          path: withLeadingSlash(data.header_image),
          alt: title,
          credit: data.header_credit?.toString().trim() || undefined,
        }
      : undefined,
    content: main.trim(),
    sidebar: sidebar.trim() || undefined,
    endblock: endblock.trim() || undefined,
  };
}

/**
 * The events whose pages live in this repository, each at `/events/<name>/`.
 * They are not part of the events listing.
 */
export function getLegacyEvents(): BackendEvent[] {
  return fs
    .readdirSync(EVENTS_DIR)
    .filter((fileName) => fileName.endsWith('.md'))
    .map(readEvent);
}
