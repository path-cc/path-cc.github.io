/*
 * Kramdown-flavoured markdown support for react-markdown.
 *
 * The long-form documents are markdown written for Jekyll's kramdown
 * converter. `preprocessSource` removes Liquid markup, and the remark plugins
 * below reproduce the kramdown behaviour those documents rely on: attribute
 * lists (`{: .class #id}`), generated heading ids, and typographic quotes.
 */

/** The slice of an mdast/unist node these plugins read and write. */
export interface TreeNode {
  type: string;
  value?: string;
  depth?: number;
  children?: TreeNode[];
  data?: { hProperties?: Record<string, unknown> };
}

type Plugin = () => (tree: TreeNode) => void;

const FENCE = /^\s*(```|~~~)/;
const STANDALONE_IAL = /^\{:[^}]*\}\s*$/;
const LIQUID_URL = /\{\{\s*['"]([^'"]+)['"]\s*\|\s*relative_url\s*\}\}/g;
const LIQUID_TAG = /^[ \t]*\{%.*?%\}[ \t]*$/gm;
const STYLE_BLOCK = /<style[\s\S]*?<\/style>/gi;
const PRE_BLOCK = /<pre[\s>][\s\S]*?<\/pre>/gi;
const KNOWN_INLINE_TAGS = new Set(['pre', 'code', 'span', 'a', 'b', 'i', 'em', 'strong', 'br', 'small', 'sup', 'sub', 'u', 'mark', 'kbd', 'samp', 'var', 'img']);

/**
 * Inside `<pre>`, a tag that is not HTML (`<metric name="…">`) is sample
 * text, so show it rather than let the HTML parser swallow it.
 */
function escapeSampleTags(source: string): string {
  return source.replace(PRE_BLOCK, (block) =>
    block.replace(/<(\/?)([a-zA-Z][\w-]*)/g, (match, slash: string, name: string) =>
      KNOWN_INLINE_TAGS.has(name.toLowerCase()) ? match : `&lt;${slash}${name}`
    )
  );
}

/**
 * Remove what only Jekyll understood: Liquid tags and filters and `<style>`
 * blocks, show non-HTML tags inside `<pre>` as text, and — so a standalone attribute-list line always forms its own
 * paragraph — make sure a blank line follows each one.
 */
export function preprocessSource(source: string): string {
  const withoutLiquid = source
    .replace(LIQUID_TAG, '')
    .replace(LIQUID_URL, '$1')
    .replace(/(src|href)="\s+/g, '$1="')
    .replace(STYLE_BLOCK, '');
  return normalizeAttributeLists(escapeSampleTags(withoutLiquid));
}

function normalizeAttributeLists(source: string): string {
  const lines = source.split('\n');
  const output: string[] = [];
  let fenced = false;

  lines.forEach((line, index) => {
    if (FENCE.test(line)) fenced = !fenced;
    output.push(line);
    if (!fenced && STANDALONE_IAL.test(line) && (lines[index + 1] ?? '').trim() !== '') {
      output.push('');
    }
  });

  return output.join('\n');
}

interface Attributes {
  id?: string;
  className: string[];
  extra: Record<string, string>;
}

const IAL = /^\{:\s*([^}]*)\}/;

/** Parse the inside of `{: #id .class key="value"}`; unrecognised tokens are ignored. */
function parseAttributeList(body: string): Attributes {
  const attributes: Attributes = { className: [], extra: {} };
  for (const token of body.match(/(?:[^\s"]+|"[^"]*")+/g) ?? []) {
    if (token.startsWith('#')) attributes.id = token.slice(1);
    else if (token.startsWith('.')) attributes.className.push(token.slice(1));
    else {
      const pair = /^([\w-]+)="([^"]*)"$/.exec(token);
      if (pair) attributes.extra[pair[1]] = pair[2];
    }
  }
  return attributes;
}

function applyToNode(node: TreeNode, attributes: Attributes): void {
  if (node.type === 'html') {
    node.value = addAttributesToHtml(node.value ?? '', attributes);
    return;
  }
  const properties = (node.data ??= {}).hProperties ?? {};
  node.data.hProperties = properties;
  if (attributes.id) properties.id = attributes.id;
  if (attributes.className.length > 0) {
    properties.className = [
      ...(Array.isArray(properties.className) ? (properties.className as string[]) : []),
      ...attributes.className,
    ];
  }
  Object.assign(properties, attributes.extra);
}

/** Merge an attribute list into the first start tag of a raw HTML block. */
function addAttributesToHtml(html: string, attributes: Attributes): string {
  const tag = /^(\s*<[a-zA-Z][\w-]*)([^>]*)>/.exec(html);
  if (!tag) return html;
  let rest = tag[2];
  if (attributes.className.length > 0) {
    const classes = attributes.className.join(' ');
    rest = /\sclass="/.test(rest)
      ? rest.replace(/\sclass="([^"]*)"/, (_m, existing: string) => ` class="${existing} ${classes}"`)
      : `${rest} class="${classes}"`;
  }
  if (attributes.id && !/\sid="/.test(rest)) rest += ` id="${attributes.id}"`;
  return html.replace(tag[0], `${tag[1]}${rest}>`);
}

function textOf(node: TreeNode): string {
  if (typeof node.value === 'string' && node.type !== 'html') return node.value;
  return (node.children ?? []).map(textOf).join('');
}

function walk(node: TreeNode, parent: TreeNode | null, visit: (node: TreeNode, parent: TreeNode | null) => void): void {
  visit(node, parent);
  // Snapshot: visitors may splice the child list.
  for (const child of [...(node.children ?? [])]) walk(child, node, visit);
}

/**
 * Kramdown attribute lists.
 *
 * - A line holding only `{: ...}` applies to the block after it.
 * - `{: ...}` as the first line of a paragraph inside a list item applies to
 *   the list item.
 * - `{: ...}` directly after an inline element (`**bold**{: .x}`,
 *   `<https://…>{: #id}`) applies to that element.
 */
export const remarkKramdownAttributes: Plugin = () => (tree) => {
  walk(tree, null, (node) => {
    const children = node.children;
    if (!children) return;

    for (let index = 0; index < children.length; index += 1) {
      const child = children[index];

      // Block attribute list on its own paragraph.
      if (child.type === 'paragraph') {
        const text = textOf(child).trim();
        const lines = text.split('\n').map((line) => line.trim());
        const onlyLists = lines.length > 0 && lines.every((line) => /^\{:[^}]*\}$/.test(line));
        if (onlyLists) {
          const attributes = lines.map((line) => parseAttributeList(IAL.exec(line)?.[1] ?? ''));
          const target = children[index + 1];
          if (target) {
            attributes.forEach((entry) => applyToNode(target, entry));
          } else if (node.type === 'listItem') {
            attributes.forEach((entry) => applyToNode(node, entry));
          }
          children.splice(index, 1);
          index -= 1;
          continue;
        }
      }

      // Attribute lists leading a paragraph's text.
      if (child.type === 'paragraph' && child.children?.[0]?.type === 'text') {
        const first = child.children[0];
        let value = first.value ?? '';
        let match = IAL.exec(value);
        const target = node.type === 'listItem' && index === 0 ? node : child;
        while (match && target) {
          applyToNode(target, parseAttributeList(match[1]));
          value = value.slice(match[0].length).replace(/^[ \t]*\n?[ \t]*/, '');
          match = IAL.exec(value);
        }
        first.value = value;
      }

      // Inline attribute list following an inline element.
      if (child.type === 'text' && index > 0) {
        const match = IAL.exec(child.value ?? '');
        const previous = children[index - 1];
        if (match && ['strong', 'emphasis', 'link', 'inlineCode'].includes(previous.type)) {
          applyToNode(previous, parseAttributeList(match[1]));
          child.value = (child.value ?? '').slice(match[0].length);
        }
      }
    }
  });
};

/** Kramdown's heading id: drop leading non-letters and punctuation, hyphenate spaces. */
function kramdownId(text: string): string {
  const id = text
    .replace(/^[^a-zA-Z]+/, '')
    .replace(/[^a-zA-Z0-9 _-]/g, '')
    .replace(/ /g, '-')
    .toLowerCase();
  return id === '' ? 'section' : id;
}

/**
 * Give markdown headings the ids kramdown would, so existing in-page and
 * external anchors resolve. A trailing `{#id}` or `{: .class}` on a heading
 * sets its attributes instead.
 */
export const remarkKramdownHeadingIds: Plugin = () => (tree) => {
  const seen = new Map<string, number>();
  walk(tree, null, (node) => {
    if (node.type !== 'heading') return;
    const last = node.children?.[node.children.length - 1];
    const trailing = last?.type === 'text' ? /\s*\{(?::|(?=[#.]))\s*([^}]*)\}\s*$/.exec(last.value ?? '') : null;
    if (last && trailing) {
      applyToNode(node, parseAttributeList(trailing[1]));
      last.value = (last.value ?? '').slice(0, trailing.index);
    }
    const properties = ((node.data ??= {}).hProperties ??= {});
    if (properties.id) return;
    const base = kramdownId(textOf(node));
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    properties.id = count === 0 ? base : `${base}-${count}`;
  });
};

/** The typographic substitutions kramdown makes in running text. */
function smarten(text: string, atStart: boolean, afterInline: boolean): string {
  const replaced = text.replace(/---/g, '—').replace(/--/g, '–').replace(/\.\.\./g, '…');
  return replaced.replace(/(["'])/g, (_match, quote: string, offset: number) => {
    const previous = offset === 0 ? (atStart && !afterInline ? ' ' : 'x') : replaced[offset - 1];
    const opening = /[\s([{—–]/.test(previous);
    if (quote === '"') return opening ? '“' : '”';
    return opening ? '‘' : '’';
  });
}

/** Kramdown's smart quotes, dashes and ellipses, applied to text outside code. */
export const remarkSmartTypography: Plugin = () => (tree) => {
  walk(tree, null, (node, parent) => {
    if (node.type !== 'text' || node.value === undefined || !parent) return;
    if (['code', 'inlineCode', 'html'].includes(parent.type)) return;
    const siblings = parent.children ?? [];
    const index = siblings.indexOf(node);
    const afterInline = index > 0 && siblings[index - 1].type !== 'text';
    node.value = smarten(node.value, index === 0, afterInline);
  });
};

/**
 * Replace the parsed document with its source as a single HTML node.
 *
 * Documents written as `.html` were never run through a markdown converter;
 * treating them as markdown would turn indented markup into code blocks.
 */
export function remarkVerbatimHtml(html: string): Plugin {
  return () => (tree) => {
    tree.children = [{ type: 'html', value: html }];
  };
}
