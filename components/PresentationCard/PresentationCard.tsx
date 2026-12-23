'use client';

import { useEffect, useRef, useState, type ElementType } from 'react';
import ExportedImage from 'next-image-export-optimizer';
import { Box, CardContent, Link, Typography } from '@mui/material';
import { MarkdownContent, excerptComponents, type BackendPresentation } from '@chtc/web-components/content';
import DateLabel from '@/components/DateLabel';
import LinkCard from '@/components/LinkCard';
import { FALLBACK_CARD_IMAGE } from '@/utils/images';
import { youtubeThumbnail } from '@/utils/youtube';
import KeywordChips from './KeywordChips';

const COLLAPSED_HEIGHT = '4.5em';

type PresentationCardProps = {
  presentation: BackendPresentation;
  /** The title's heading element, one level below the heading the card sits under. */
  headingComponent?: ElementType;
};

/** A presentation in a listing: its slide or video still, title, speaker, keywords and description. */
export default function PresentationCard({ presentation, headingComponent = 'h2' }: PresentationCardProps) {
  const { title, presenter, event, date, description, keywords = [], thumbnail, youtubeId, slug } = presentation;
  const href = `/presentations/${slug.join('/')}/`;

  const descriptionRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const measure = () => {
      const element = descriptionRef.current;
      if (element) setOverflows(element.scrollHeight > element.clientHeight + 1);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [description]);

  const clipped = overflows && !expanded;

  return (
    <LinkCard>
      {/* The title below links to the same page, so this copy is skipped by keyboard and screen readers. */}
      <Link href={href} tabIndex={-1} aria-hidden='true' underline='none' sx={{ display: 'block' }}>
        <ExportedImage
          src={thumbnail?.src ?? (youtubeId ? youtubeThumbnail(youtubeId) : FALLBACK_CARD_IMAGE.path)}
          alt=''
          width={1200}
          height={675}
          sizes='(max-width: 900px) 100vw, (max-width: 1200px) 50vw, 500px'
          style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover' }}
        />
      </Link>
      <CardContent>
        <Typography variant='h6' component={headingComponent}>
          <Link href={href} underline='hover' color='inherit'>
            {title}
          </Link>
        </Typography>
        <Typography color='text.secondary' sx={{ mb: 1 }}>
          {event ? `${presenter} at ${event}` : presenter}
        </Typography>
        <KeywordChips keywords={keywords} />
        {description && (
          <Box
            ref={descriptionRef}
            onClick={clipped ? () => setExpanded(true) : undefined}
            sx={{
              my: 1,
              maxHeight: expanded ? 'none' : COLLAPSED_HEIGHT,
              overflow: 'hidden',
              ...(clipped && {
                cursor: 'pointer',
                maskImage: 'linear-gradient(to bottom, black 50%, transparent)',
              }),
            }}
          >
            <MarkdownContent components={excerptComponents}>{description}</MarkdownContent>
          </Box>
        )}
        <DateLabel date={date} />
      </CardContent>
    </LinkCard>
  );
}
