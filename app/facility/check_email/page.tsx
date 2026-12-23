import type { Metadata } from 'next';
import { Box, Container, Link, Typography } from '@mui/material';
import { listingMetadata } from '@/utils/metadata';

export const metadata: Metadata = listingMetadata(
  'Check Your Email',
  'Check your email for a message from registry@cilogon.org with more instructions to finish registering for the PATh Facility.',
  '/facility/check_email/'
);

export default function CheckEmailPage() {
  return (
    <Container component='main' maxWidth='sm' sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', py: 8 }}>
      <Box sx={{ m: 'auto', textAlign: 'center' }}>
        <Box
          component='svg'
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 16 16'
          fill='currentColor'
          aria-hidden='true'
          sx={{ width: '100%', maxHeight: 200, color: 'secondary.main' }}
        >
          <path d='M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.026A2 2 0 0 0 2 14h6.256A4.493 4.493 0 0 1 8 12.5a4.49 4.49 0 0 1 1.606-3.446l-.367-.225L8 9.586l-1.239-.757ZM16 4.697v4.974A4.491 4.491 0 0 0 12.5 8a4.49 4.49 0 0 0-1.965.45l-.338-.207L16 4.697Z' />
          <path d='M16 12.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Zm-1.993-1.679a.5.5 0 0 0-.686.172l-1.17 1.95-.547-.547a.5.5 0 0 0-.708.708l.774.773a.75.75 0 0 0 1.174-.144l1.335-2.226a.5.5 0 0 0-.172-.686Z' />
        </Box>
        <Typography component='h1' sx={{ pt: 3, fontSize: '1rem' }}>
          Check your email address for an email from{' '}
          <Link href='mailto:registry@cilogon.org'>registry@cilogon.org</Link> with more instructions.
        </Typography>
        <Typography sx={{ mt: 2 }}>
          You can also return to the <Link href='/facility/registration/'>Registration Page.</Link>
        </Typography>
      </Box>
    </Container>
  );
}
