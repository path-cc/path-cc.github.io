'use client';

import { useEffect, useMemo, useState } from 'react';
import { Box, Link, List, ListItem } from '@mui/material';
import type { TocEntry } from './TocLayout.types';

/** Headings above this line (px from the top of the viewport) count as read. */
const READ_LINE = 120;

type FlatEntry = { id: string; name: string; depth: number };

function flatten(entries: TocEntry[], depth = 0): FlatEntry[] {
  return entries.flatMap((entry) => [
    { id: entry.id, name: entry.name, depth },
    ...flatten(entry.children ?? [], depth + 1),
  ]);
}

/**
 * The page's table of contents as a jump list, with the section the reader is
 * in highlighted. Re-clicking the current entry scrolls back to its heading.
 */
export default function TocNav({ entries, label }: { entries: TocEntry[]; label: string }) {
  const flat = useMemo(() => flatten(entries), [entries]);
  const [active, setActive] = useState<string | undefined>(undefined);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | undefined;
      const positioned = flat
        .map((entry) => ({ id: entry.id, element: document.getElementById(entry.id) }))
        .filter((entry): entry is { id: string; element: HTMLElement } => entry.element !== null)
        .sort((a, b) => a.element.getBoundingClientRect().top - b.element.getBoundingClientRect().top);
      for (const { id, element } of positioned) {
        if (element.getBoundingClientRect().top <= READ_LINE) current = id;
        else break;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [flat]);

  return (
    <Box component='nav' aria-label={label}>
      <List dense disablePadding>
        {flat.map((entry) => {
          const isActive = entry.id === active;
          return (
            <ListItem key={`${entry.id}-${entry.depth}`} disablePadding>
              <Link
                href={`#${entry.id}`}
                onClick={() =>
                  location.hash === `#${entry.id}` && document.getElementById(entry.id)?.scrollIntoView()
                }
                underline='none'
                aria-current={isActive ? 'location' : undefined}
                sx={{
                  display: 'block',
                  width: '100%',
                  py: 0.5,
                  pl: 2 + entry.depth * 2,
                  pr: 1,
                  fontSize: '0.9rem',
                  lineHeight: 1.35,
                  borderLeft: '3px solid',
                  borderColor: isActive ? 'primary.main' : 'divider',
                  color: isActive ? 'primary.main' : 'text.secondary',
                  fontWeight: isActive ? 700 : 400,
                  '&:hover': { color: 'primary.main' },
                }}
              >
                {entry.name}
              </Link>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}
