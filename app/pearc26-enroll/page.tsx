import type { Metadata } from 'next';
import ExportedImage from 'next-image-export-optimizer';
import { Box, Container } from '@mui/material';
import { listingMetadata } from '@/utils/metadata';
import AccessCodeView from './view';

const TITLE = 'Access Code Required';

// An access-code gate: there is nothing on it for search engines to list.
export const metadata: Metadata = {
  ...listingMetadata(
    TITLE,
    'Enter the access code to continue to PEARC 2026 enrollment.',
    '/pearc26-enroll/'
  ),
  robots: { index: false, follow: false },
};

/**
 * SHA-256 of the access code. To change the code, run
 * `printf %s 'new-code-here' | shasum -a 256` and paste the hex digest here.
 */
const CODE_HASH = 'd648faf4947e5c7252796f532d7109c14226a8255b82c93ec553f773b6e66236';

const REDIRECT_URL = 'https://registry.cilogon.org/registry/co_petitions/start/coef:652';

export default function Pearc26EnrollPage() {
  return (
    <Container component='main' maxWidth={false} sx={{ flexGrow: 1, display: 'flex', py: 8 }}>
      <Box sx={{ m: 'auto', textAlign: 'center', maxWidth: 400, px: 2.5 }}>
        <ExportedImage
          src='/images/logo/Logo_Round_Med.png'
          alt='PATh Logo'
          width={300}
          height={300}
          sizes='360px'
          style={{ width: '100%', height: 'auto' }}
        />
        <Box
          component='h1'
          sx={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', m: '-1px' }}
        >
          {TITLE}
        </Box>
        <AccessCodeView codeHash={CODE_HASH} redirectUrl={REDIRECT_URL} prompt='Enter the access code to continue' />
      </Box>
    </Container>
  );
}
