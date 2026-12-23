import ExportedImage from 'next-image-export-optimizer';
import { Box, Typography } from '@mui/material';
import { CONTENT_IMAGE_STYLE } from '@/utils/images';

type FigureProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Largest width the image is shown at, in px. Defaults to its own, up to the md content column. */
  maxWidth?: number;
  /** For animated images, which the optimizer would flatten to one frame. */
  unoptimized?: boolean;
  priority?: boolean;
  /** Draw a thin border, for screenshots whose background blends into the page. */
  framed?: boolean;
};

/**
 * A local image in a prose page, at its own aspect ratio, optionally
 * captioned. For `page.mdx` files, whose markdown `![]()` images render as a
 * plain unoptimized `<img>`.
 */
export default function Figure({
  src,
  alt,
  width,
  height,
  caption,
  maxWidth = Math.min(width, 852),
  unoptimized,
  priority,
  framed = false,
}: FigureProps) {
  return (
    <Box component='figure' sx={{ my: 4, mx: 0 }}>
      <Box sx={{ maxWidth, mx: 'auto' }}>
        <ExportedImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={`(max-width: ${maxWidth + 48}px) 100vw, ${maxWidth}px`}
          unoptimized={unoptimized}
          priority={priority}
          style={{
            ...CONTENT_IMAGE_STYLE,
            width: '100%',
            display: 'block',
            ...(framed && { border: '1px solid rgba(0, 0, 0, 0.24)' }),
          }}
        />
      </Box>
      {caption && (
        <Typography
          component='figcaption'
          variant='body2'
          color='text.secondary'
          sx={{ mt: 1.5, fontStyle: 'italic', textAlign: 'center' }}
        >
          {caption}
        </Typography>
      )}
    </Box>
  );
}
