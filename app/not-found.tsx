import type { Metadata } from 'next';
import { Link } from '@mui/material';
import { pageTitle } from '@chtc/web-components/content';
import ContentPage from '@/components/ContentPage';
import { Paragraph } from '@/components/Prose';
import { PATH_SITE } from '@/site.config';

export const metadata: Metadata = {
  title: pageTitle('404 Not Found', PATH_SITE),
  description:
    'The page you were looking for was not found on the PATh website.',
  // Nothing here is worth a search result, and it has no canonical URL of its
  // own: the same page answers for every address that does not exist.
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <ContentPage title='404 Page Not Found'>
      <Paragraph>
        The page you were looking for was not found. If you believe this was in
        error, please contact{' '}
        <Link href='mailto:support@path-cc.io'>support@path-cc.io</Link>.
      </Paragraph>
      <Paragraph>
        For other ways to get in touch, see{' '}
        <Link href='/contact/'>Contact PATh</Link>.
      </Paragraph>
    </ContentPage>
  );
}
