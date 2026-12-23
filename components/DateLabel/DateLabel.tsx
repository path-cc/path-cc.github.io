import type { ReactNode } from 'react';
import { Typography } from '@mui/material';
import { formatLongDate } from '@chtc/web-components/content';

type DateLabelProps = {
  date: Date | string;
  /** Text shown instead of the full date, e.g. a date range. */
  children?: ReactNode;
};

/** The date on a card or in a list: small grey capitals. */
export default function DateLabel({ date, children }: DateLabelProps) {
  return (
    <Typography
      component='time'
      dateTime={new Date(date).toISOString().slice(0, 10)}
      variant='overline'
      sx={{ display: 'block', color: 'text.secondary', fontWeight: 700, lineHeight: 1.6 }}
    >
      {children ?? formatLongDate(date)}
    </Typography>
  );
}
