import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const DOCUMENT_DIR = path.join(process.cwd(), 'content', 'gil');

export interface GilDocument {
  slug: string;
  title: string;
  /** Publication date as an ISO `YYYY-MM-DD` string. */
  date: string;
  /** The summary shown on the index, in the same format as the body. */
  excerpt: string;
  format: 'markdown' | 'html';
  body: string;
}

function toIsoDate(value: unknown): string {
  const date = value instanceof Date ? value : new Date(String(value));
  return date.toISOString().slice(0, 10);
}

/** The first blank-line-delimited block of a body. */
function firstBlock(body: string): string {
  return body.trim().split(/\n\s*\n/)[0] ?? '';
}

function readDocument(file: string): GilDocument {
  const extension = path.extname(file);
  const parsed = matter(fs.readFileSync(path.join(DOCUMENT_DIR, file), 'utf-8'));
  const data = parsed.data as { title: string; date: unknown; excerpt?: unknown };

  return {
    slug: path.basename(file, extension),
    title: String(data.title).trim(),
    date: toIsoDate(data.date),
    excerpt: typeof data.excerpt === 'string' ? data.excerpt.trim() : firstBlock(parsed.content),
    format: extension === '.html' ? 'html' : 'markdown',
    body: parsed.content,
  };
}

/** Every GIL report, newest first; reports from the same day in reverse file-name order. */
export function getGilDocuments(): GilDocument[] {
  return fs
    .readdirSync(DOCUMENT_DIR)
    .filter((file) => /\.(md|html)$/.test(file))
    .map(readDocument)
    .sort((a, b) => b.date.localeCompare(a.date) || (a.slug < b.slug ? 1 : a.slug > b.slug ? -1 : 0));
}

export function getGilDocument(slug: string): GilDocument | undefined {
  return getGilDocuments().find((document) => document.slug === slug);
}
