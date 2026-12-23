interface HastNode {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

const HEADING = /^h([1-6])$/;

function visitHeadings(node: HastNode, visit: (heading: HastNode, level: number) => void): void {
  for (const child of node.children ?? []) {
    // The generated footnotes section brings its own heading.
    if (child.properties?.dataFootnotes !== undefined) continue;
    const match = HEADING.exec(child.tagName ?? '');
    if (match) visit(child, Number(match[1]));
    visitHeadings(child, visit);
  }
}

/**
 * Fit a body's headings under the page title: when the body uses `h1`, every
 * heading moves down one level, so sections and subsections stay distinct.
 */
export function rehypeBodyHeadings() {
  return (tree: HastNode) => {
    let usesH1 = false;
    visitHeadings(tree, (_, level) => {
      usesH1 ||= level === 1;
    });
    if (!usesH1) return;
    visitHeadings(tree, (heading, level) => {
      heading.tagName = `h${Math.min(level + 1, 6)}`;
    });
  };
}
