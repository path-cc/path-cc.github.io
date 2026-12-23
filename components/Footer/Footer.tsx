import ExportedImage from 'next-image-export-optimizer';
import { Box, Container, Grid, IconButton, Link, Typography } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { YOUTUBE_CHANNEL } from '@/utils/youtube';

/** The footer's link columns. */
const FOOTER_LINKS: {
  name: string;
  children: { name: string; url: string }[];
}[] = [
  {
    name: 'Researchers',
    children: [
      { name: 'PATh Compute Credits', url: '/facility/#accessing-the-path-facility' },
      { name: 'OSG Portal', url: 'https://portal.osg-htc.org' },
    ],
  },
  {
    name: 'Organizations',
    children: [
      { name: 'PATh for Organizations', url: '/#path-for-organizations' },
      { name: 'Software', url: '/software/' },
    ],
  },
  {
    name: 'Documentation',
    children: [
      { name: 'PATh Facility', url: 'https://portal.path-cc.io/documentation' },
      { name: 'OSPool User', url: 'https://portal.osg-htc.org/documentation' },
    ],
  },
  {
    name: 'Engagement',
    children: [
      { name: 'News', url: '/news/' },
      { name: 'Events', url: '/events/' },
      { name: 'Contact', url: '/contact/' },
      { name: 'Branding', url: '/branding/' },
    ],
  },
];

const SOCIAL = [
  { href: 'https://github.com/path-cc/path-cc.github.io', label: 'PATh on GitHub', Icon: GitHubIcon },
  { href: YOUTUBE_CHANNEL, label: 'PATh on YouTube', Icon: YouTubeIcon },
];

/**
 * Room on the right of the bottom strip for the support button, which floats
 * over the lower right corner of the window (`SupportWidget`). It shrinks as
 * the margin beside the `xl` container (1536px) grows to hold the button.
 */
const SUPPORT_WIDGET_CLEARANCE = 'max(0px, 172px - max(0px, (100vw - 1536px) / 2))';

/**
 * The site footer: the PATh logo and link columns on the brand red, then the
 * NSF funding statement and social links on a darker strip.
 */
export default function Footer() {
  return (
    <Box
      component='footer'
      sx={{
        mt: 'auto',
        color: 'primary.contrastText',
        '& a:focus-visible, & a.Mui-focusVisible': { outlineColor: 'currentcolor' },
      }}
    >
      <Box sx={{ bgcolor: 'primary.main' }}>
        <Container maxWidth='xl' sx={{ py: 4 }}>
          <Grid container spacing={4} justifyContent='center' alignItems='center'>
            <Grid size='auto' sx={{ display: { xs: 'none', md: 'flex' } }}>
              <Link href='/' aria-label='PATh home' underline='none' sx={{ display: 'inline-flex' }}>
                <ExportedImage
                  src='/images/logo/Logo_Round_Med.png'
                  alt='PATh logo'
                  width={80}
                  height={80}
                  style={{ width: 80, height: 80 }}
                />
              </Link>
            </Grid>
            <Grid size={{ xs: 12, md: 8 }}>
              <Grid container spacing={3}>
                {FOOTER_LINKS.map((category) => (
                  <Grid key={category.name} size={{ xs: 6, lg: 3 }}>
                    <Typography component='h2' variant='subtitle1' sx={{ fontWeight: 700, mb: 1 }}>
                      {category.name}
                    </Typography>
                    <Box component='ul' sx={{ listStyle: 'none', m: 0, p: 0 }}>
                      {category.children.map((child) => (
                        <Box component='li' key={child.url + child.name} sx={{ mb: 0.5 }}>
                          <Link href={child.url} color='inherit' underline='hover' sx={{ fontSize: '0.95rem' }}>
                            {child.name}
                          </Link>
                        </Box>
                      ))}
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box sx={{ bgcolor: 'primary.dark' }}>
        <Container maxWidth='xl' sx={{ py: 2 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'flex-start', md: 'center' },
              gap: 3,
              pr: { md: SUPPORT_WIDGET_CLEARANCE },
            }}
          >
            <Link href='https://www.nsf.gov/cise/oac' underline='none' sx={{ display: 'inline-flex', flexShrink: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src='/images/logo/nsf-logo.svg' alt='NSF Logo' width={70} height={70} />
            </Link>
            <Typography variant='body2' sx={{ color: 'inherit', flexGrow: 1 }}>
              This project is supported by National Science Foundation under Cooperative Agreement{' '}
              <Link
                href='https://www.nsf.gov/awardsearch/showAward?AWD_ID=2030508'
                color='inherit'
                sx={{ fontWeight: 700 }}
              >
                OAC-2030508
              </Link>
              . Any opinions, findings, conclusions or recommendations expressed in this material are
              those of the authors and do not necessarily reflect the views of the National Science
              Foundation.
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0 }}>
              {SOCIAL.map(({ href, label, Icon }) => (
                <IconButton key={href} href={href} aria-label={label} sx={{ color: 'inherit' }}>
                  <Icon />
                </IconButton>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
