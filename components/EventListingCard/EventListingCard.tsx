import type { ElementType } from 'react';
import { formatEventDate, type BackendEvent } from '@chtc/web-components/content';
import DateLabel from '@/components/DateLabel';
import ListingCard from '@/components/ListingCard';
import { eventHref } from '@/utils/events';

type EventListingCardProps = {
  event: BackendEvent;
  /** Show the event's short title, where it has one, and leave out its excerpt. */
  compact?: boolean;
  headingComponent?: ElementType;
  imageSizes?: string;
  featured?: boolean;
};

/** An event in a listing. Its art is often a logo or a banner, so it is shown at its own shape. */
export default function EventListingCard({ event, compact = false, ...props }: EventListingCardProps) {
  return (
    <ListingCard
      {...props}
      href={eventHref(event)}
      title={(compact && event.short_title) || event.title}
      image={event.image?.path ? event.image : undefined}
      imageShape='natural'
      excerpt={compact ? undefined : event.excerpt}
      date={<DateLabel date={event.start_date}>{formatEventDate(event.start_date, event.end_date)}</DateLabel>}
    />
  );
}
