import ExportedImage from 'next-image-export-optimizer';
import { Box, Button, Divider, Link, Typography } from '@mui/material';
import { articleHref } from '@/utils/articles';
import { CONTENT_IMAGE_STYLE } from '@/utils/images';
import { getAllNews } from '@/utils/localNews';

const COUNT = 3;
const IMAGE_WIDTH = 384;
const IMAGE_HEIGHT = 216;

/**
 * A sticky side column: the three newest news items (the same list as
 * `/news/`), each with its image and title, and a Contact Us button. Pages
 * show it beside their main column from the `md` breakpoint up and hide it
 * below.
 */
export default async function NewsSidebar() {
  const latest = (await getAllNews()).slice(0, COUNT);

  return (
    <Box component='aside' aria-label='Latest news' sx={{ position: 'sticky', top: 16 }}>
      <Typography component='h2' variant='h6' sx={{ mb: 1.5 }}>
        News
      </Typography>
      {latest.map((article) => {
        const href = articleHref(article);
        return (
          <Box key={href} sx={{ mb: 2 }}>
            {article.image?.path ? (
              <Link href={href} tabIndex={-1} aria-hidden='true' underline='none' sx={{ display: 'block', mb: 0.5 }}>
                <ExportedImage
                  src={article.image.path}
                  alt={article.image.alt ?? ''}
                  width={IMAGE_WIDTH}
                  height={IMAGE_HEIGHT}
                  sizes='(max-width: 899px) 0px, 300px'
                  style={{ ...CONTENT_IMAGE_STYLE, width: '100%', objectFit: 'cover' }}
                />
              </Link>
            ) : null}
            <Typography component='h3' sx={{ fontSize: '0.8rem', fontWeight: 600, lineHeight: 1.4 }}>
              <Link href={href} underline='hover'>
                {article.title}
              </Link>
            </Typography>
          </Box>
        );
      })}
      <Divider sx={{ my: 2 }} />
      <Button variant='contained' href='mailto:support@path-cc.io'>
        Contact Us
      </Button>
    </Box>
  );
}
