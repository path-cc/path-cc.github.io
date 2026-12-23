'use client';

import { useState, type ElementType, type ReactNode } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export type AccordionItem = { title: string; content: ReactNode };

type AccordionListProps = {
  /** Prefix for the element ids, unique on the page. */
  id: string;
  items: AccordionItem[];
  /** The heading element wrapped around each title. */
  headingComponent?: ElementType;
};

/** Titles that open to show their content, one at a time. */
export default function AccordionList({ id, items, headingComponent = 'h3' }: AccordionListProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Box sx={{ mb: 3 }}>
      {items.map((item, index) => (
        <Accordion
          key={item.title}
          disableGutters
          variant='outlined'
          expanded={open === index}
          onChange={(_, expanded) => setOpen(expanded ? index : null)}
          slotProps={{ heading: { component: headingComponent } }}
        >
          {/* MUI wraps the summary in the heading and gives the content region the `aria-controls` id. */}
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            id={`${id}-${index}-title`}
            aria-controls={`${id}-${index}-content`}
          >
            <Typography component='span' sx={{ fontWeight: 500, fontSize: '1.05rem' }}>
              {item.title}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ '& > :last-child': { mb: 0 } }}>{item.content}</AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
