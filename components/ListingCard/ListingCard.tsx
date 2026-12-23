import type { ElementType, ReactNode } from 'react';
import ExportedImage from 'next-image-export-optimizer';
import { Box, Link, Typography } from '@mui/material';
import { MarkdownContent, linkedCardExcerptComponents } from '@chtc/web-components/content';
import ArrowLink from '@/components/ArrowLink';
import LinkCard, { stretchedLink } from '@/components/LinkCard';

type ListingCardProps = {
  href: string;
  title: string;
  image?: { path: string; alt?: string };
  /** `crop` fills a 2:1 frame. `natural` keeps the image's own shape, cropping only what is taller than 2:1. */
  imageShape?: 'crop' | 'natural';
  /** The rendered width of the image, as an `<img sizes>` value. */
  imageSizes?: string;
  /** Markdown; links in it render as text, since the whole card is a link. */
  excerpt?: string;
  /** A `DateLabel`, at the foot of the card. */
  date?: ReactNode;
  /** The title's heading element, one level below the heading the card sits under. */
  headingComponent?: ElementType;
  /** A large card for the first item of a page, with the image beside the text from the `md` breakpoint up. */
  featured?: boolean;
};

const IMAGE_SIZES = '(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 500px';
const FEATURED_IMAGE_SIZES = '(max-width: 900px) 100vw, (max-width: 1200px) 50vw, 990px';

/** One item of a listing (an article or an event), clickable anywhere: image, title, excerpt and date. */
export default function ListingCard({
  href,
  title,
  image,
  imageShape = 'crop',
  imageSizes,
  excerpt,
  date,
  headingComponent = 'h2',
  featured = false,
}: ListingCardProps) {
  return (
    <LinkCard sx={featured ? { flexDirection: { md: 'row' } } : undefined}>
      {image && (
        <Box
          sx={[
            {
              // `50cqi` is half the width of this box.
              containerType: 'inline-size',
              '& img': { display: 'block', width: '100%', height: 'auto', objectFit: 'cover' },
            },
            imageShape === 'crop'
              ? { position: 'relative', aspectRatio: '2 / 1', '& img': { position: 'absolute', inset: 0, height: '100%' } }
              : { '& img': { maxHeight: '50cqi' } },
            featured && { flexShrink: 0, width: { md: '50%', lg: '66%' } },
            featured && imageShape === 'natural' && { alignSelf: { md: 'center' } },
          ]}
        >
          <ExportedImage
            src={image.path}
            alt={image.alt ?? ''}
            width={1200}
            height={600}
            sizes={imageSizes ?? (featured ? FEATURED_IMAGE_SIZES : IMAGE_SIZES)}
            priority={featured}
          />
        </Box>
      )}
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, minWidth: 0, p: featured ? { xs: 2, md: 4 } : 2 }}>
        <Box sx={{ width: '5rem', height: '.25rem', borderRadius: 1, bgcolor: 'primary.main', mb: 1 }} />
        <Typography
          variant={featured ? 'h4' : 'h6'}
          component={headingComponent}
          sx={{ fontWeight: 700, textWrap: 'balance', mb: featured ? 2 : 1 }}
        >
          <Link href={href} underline='none' color='inherit' sx={stretchedLink}>
            {title}
          </Link>
        </Typography>
        {excerpt && (
          <Box sx={{ mb: 2 }}>
            <MarkdownContent components={linkedCardExcerptComponents}>{excerpt}</MarkdownContent>
          </Box>
        )}
        <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
          <Box>{date}</Box>
          {/* The title's link covers the whole card, so this is only a visual cue. */}
          <Box aria-hidden='true' sx={{ flexShrink: 0 }}>
            <ArrowLink>Read more</ArrowLink>
          </Box>
        </Box>
      </Box>
    </LinkCard>
  );
}
