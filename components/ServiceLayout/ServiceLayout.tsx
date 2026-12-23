import type { ReactNode } from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import Panel from '@/components/Panel';
import SidebarLayout from '@/components/SidebarLayout';

type SidebarGroup = {
  audience: string;
  actions: { lead: string; label: string; href: string }[];
};

const SIDEBAR: SidebarGroup[] = [
  {
    audience: 'Researchers',
    actions: [
      { lead: 'Apply for', label: 'Compute Credits', href: '/facility/#accessing-the-path-facility' },
      { lead: 'Sign up for access on the', label: 'OSG Portal', href: 'https://portal.osg-htc.org' },
    ],
  },
  {
    audience: 'Organizations',
    actions: [{ lead: 'Join us', label: 'PATh for Organizations', href: '/#path-for-organizations' }],
  },
  {
    audience: 'Everyone',
    actions: [{ lead: 'Download our', label: 'Software', href: '/software/' }],
  },
];

type ServiceLayoutProps = {
  title: string;
  children: ReactNode;
};

/**
 * A service page, with calls to action for researchers, organizations and
 * everyone beside the body.
 */
export default function ServiceLayout({ title, children }: ServiceLayoutProps) {
  return (
    <SidebarLayout title={title} sidebar={<GetStarted />}>
      {children}
    </SidebarLayout>
  );
}

function GetStarted() {
  return (
    <Panel component='aside' aria-label='Get started'>
      <Stack spacing={4}>
        {SIDEBAR.map((group) => (
          <Box key={group.audience} sx={{ textAlign: 'center' }}>
            <Typography component='h2' variant='h6' sx={{ mb: 2 }}>
              {group.audience}
            </Typography>
            <Stack spacing={2} alignItems='center'>
              {group.actions.map((action) => (
                <Typography key={action.label}>
                  {action.lead}{' '}
                  <Button variant='outlined' size='small' href={action.href} sx={{ mt: 0.5 }}>
                    {action.label}
                  </Button>
                </Typography>
              ))}
            </Stack>
          </Box>
        ))}
      </Stack>
    </Panel>
  );
}
