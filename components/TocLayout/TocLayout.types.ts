/** One table-of-contents entry, as written in a page: a label and an optional anchor. */
export type TocItem = {
  name: string;
  /** `#anchor` on this page. Defaults to `#` plus the slugified name. */
  href?: string;
  children?: TocItem[];
};

/** A table-of-contents entry with its anchor resolved to an element id. */
export type TocEntry = {
  id: string;
  name: string;
  children?: TocEntry[];
};
