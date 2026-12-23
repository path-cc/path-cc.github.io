import type { ElementType, ReactNode } from 'react';
import ExportedImage from 'next-image-export-optimizer';
import { Box, Link, Typography } from '@mui/material';
import ArrowLink from '@/components/ArrowLink';
import LinkCard, { stretchedLink } from '@/components/LinkCard';

type FeatureCardProps = {
  title: string;
  href: string;
  /** The title's heading element, one level below the heading the card sits under. */
  headingComponent?: ElementType;
  /** A few words above the title. */
  eyebrow?: string;
  /** Decorative icon before the eyebrow. */
  icon?: ReactNode;
  image?: { src: string; alt: string };
  /** The rendered width of `image`, as an `<img sizes>` value. */
  imageSizes?: string;
  /** Text of the link at the foot of the card. Without it, the title is the link. */
  linkLabel?: string;
  children?: ReactNode;
};

/** A card with a brand-red top rule that presents one page, clickable anywhere. */
export default function FeatureCard({
  title,
  href,
  headingComponent = 'h2',
  eyebrow,
  icon,
  image,
  imageSizes = '(max-width: 900px) 100vw, 400px',
  linkLabel,
  children,
}: FeatureCardProps) {
  return (
    <LinkCard sx={{ borderTop: 4, borderTopColor: 'primary.main' }}>
      {image && (
        <Box sx={{ position: 'relative', aspectRatio: '2 / 1' }}>
          <ExportedImage src={image.src} alt={image.alt} fill sizes={imageSizes} style={{ objectFit: 'cover' }} />
        </Box>
      )}
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, px: 3, py: 2.5 }}>
        {eyebrow && (
          <Typography
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.75,
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'primary.main',
              mb: 0.75,
            }}
          >
            {icon && (
              <Box component='span' aria-hidden='true' sx={{ display: 'inline-flex', '& svg': { fontSize: '1rem' } }}>
                {icon}
              </Box>
            )}
            {eyebrow}
          </Typography>
        )}
        <Typography component={headingComponent} sx={{ fontWeight: 500, fontSize: '1.25rem', lineHeight: 1.35, mb: 1 }}>
          {linkLabel ? (
            title
          ) : (
            <Link href={href} underline='hover' sx={stretchedLink}>
              {title}
            </Link>
          )}
        </Typography>
        {children && (
          <Typography sx={{ color: 'text.secondary', fontSize: '0.95rem', lineHeight: 1.6, mb: linkLabel ? 1.5 : 0 }}>
            {children}
          </Typography>
        )}
        {linkLabel && (
          <ArrowLink href={href} stretched>
            {linkLabel}
          </ArrowLink>
        )}
      </Box>
    </LinkCard>
  );
}
