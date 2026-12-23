'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Renders its children on the home page only. The children stay server
 * components; this wrapper only decides whether they are shown, so the root
 * layout can place home-only content outside the page, such as above the header.
 */
export default function HomeOnly({ children }: { children: ReactNode }) {
  return usePathname() === '/' ? children : null;
}
