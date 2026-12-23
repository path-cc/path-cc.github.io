import { Divider, Typography } from '@mui/material';

/**
 * A section heading set between two rules. The `id` lets other pages link
 * to the section (`/#services`).
 */
export default function TextDivider({ id, children }: { id: string; children: string }) {
  return (
    <Divider
      id={id}
      sx={{
        my: { xs: 4, md: 5 },
        '&::before, &::after': { borderColor: 'grey.400' },
      }}
    >
      <Typography variant='h6' component='h2' sx={{ fontWeight: 500, px: 1 }}>
        {children}
      </Typography>
    </Divider>
  );
}
