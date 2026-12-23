import { Box, Button, Typography } from '@mui/material';

/** A centred question or prompt with one button, for the end of a section. */
export default function CallToAction({ title, href, label }: { title: string; href: string; label: string }) {
  return (
    <Box
      sx={{
        my: 4,
        p: 3,
        textAlign: 'center',
        bgcolor: 'rgba(212, 16, 65, .05)',
        border: '1px solid rgba(212, 16, 65, .15)',
        borderTop: 4,
        borderTopColor: 'primary.main',
        borderRadius: 1,
      }}
    >
      <Typography component='h2' variant='h6'>
        {title}
      </Typography>
      <Button variant='contained' href={href} sx={{ mt: 2 }}>
        {label}
      </Button>
    </Box>
  );
}
