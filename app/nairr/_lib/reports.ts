import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export interface NairrReport {
  title: string;
  body: string;
}

/** A markdown report under `content/nairr/`, by file name without the extension. */
export function getNairrReport(name: string): NairrReport {
  const file = path.join(process.cwd(), 'content', 'nairr', `${name}.md`);
  const { data, content } = matter(fs.readFileSync(file, 'utf-8'));
  return { title: String(data.title), body: content };
}
