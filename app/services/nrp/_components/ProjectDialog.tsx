'use client';

import useSWR from 'swr';
import {
  Box,
  Button,
  Card,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  Skeleton,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { BRAND_RED } from '@/app/theme';
import { getProjectOverview, retryOnce, type InstitutionUsage, type ProjectRow } from '../_lib/nrpData';

type ProjectDialogProps = {
  project: ProjectRow | null;
  onClose: () => void;
};

function Detail({ label, value }: { label: string; value?: string }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography component='h3' variant='subtitle1' sx={{ fontWeight: 700, mb: 0.5 }}>
        {label}
      </Typography>
      <Typography>{value}</Typography>
    </Box>
  );
}

function StatCard({ label, value }: { label: string; value: string | undefined }) {
  return (
    <Card sx={{ height: '100%', bgcolor: 'secondary.main', color: 'common.white' }}>
      <Typography component='h3' sx={{ px: 2, py: 1, borderBottom: 1, borderColor: 'rgba(255,255,255,0.2)', fontWeight: 600 }}>
        {label}
      </Typography>
      <Typography component='p' variant='h4' sx={{ p: 2, fontWeight: 700 }}>
        {value ?? <Skeleton sx={{ bgcolor: 'grey.700' }} />}
      </Typography>
    </Card>
  );
}

function InstitutionBars({ institutions }: { institutions: InstitutionUsage[] }) {
  const withJobs = institutions.filter((entry) => entry.numJobs > 0);
  const max = withJobs[0]?.numJobs ?? 0;
  return (
    <Box component='ol' aria-label='# of Jobs by Institution' sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {withJobs.map((entry) => (
        <Box component='li' key={entry.institution} sx={{ mb: 1.25 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, fontSize: '0.875rem' }}>
            <span>{entry.institution}</span>
            <Box component='span' sx={{ whiteSpace: 'nowrap', fontWeight: 600 }}>
              {Math.round(entry.numJobs).toLocaleString('en-US')} jobs
            </Box>
          </Box>
          <Box aria-hidden sx={{ height: 8, bgcolor: 'grey.200', borderRadius: 1, mt: 0.5 }}>
            <Box sx={{ height: '100%', width: `${max ? (entry.numJobs / max) * 100 : 0}%`, bgcolor: BRAND_RED, borderRadius: 1 }} />
          </Box>
        </Box>
      ))}
    </Box>
  );
}

const total = (institutions: InstitutionUsage[], key: 'numJobs' | 'cpuHours' | 'gpuHours') =>
  Math.round(institutions.reduce((sum, entry) => sum + entry[key], 0)).toLocaleString('en-US');

/** Details of one project and its past-year use of NRP contributions, by institution. */
export default function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('lg'));
  const name = project?.projectName;

  const { data, error } = useSWR(
    name ? ['nrp-project-overview', name] : null,
    ([, projectName]) => retryOnce(() => getProjectOverview(projectName)),
    { revalidateOnFocus: false, shouldRetryOnError: false }
  );

  const stat = (value: (institutions: InstitutionUsage[]) => string) =>
    error ? 'Unavailable' : data ? value(data) : undefined;

  return (
    <Dialog open={project !== null} onClose={onClose} fullScreen={fullScreen} maxWidth='lg' fullWidth aria-labelledby='nrp-project-name'>
      <DialogTitle
        id='nrp-project-name'
        component='h2'
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}
      >
        {name}
        <Button variant='contained' color='secondary' onClick={onClose}>
          Close
        </Button>
      </DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Detail label='PI' value={project?.PIName} />
            <Detail label='Field of Research' value={project?.detailedFieldOfScience} />
            <Detail label='Organization' value={project?.Organization} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Detail label='Description' value={project?.Description} />
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Card variant='outlined' sx={{ height: '100%' }}>
              <Typography component='h3' sx={{ px: 2, py: 1, bgcolor: 'grey.100', fontWeight: 600 }}>
                Institutions Providing Project Resources
              </Typography>
              <Box sx={{ p: 2 }}>
                {error ? (
                  <Typography>Unavailable</Typography>
                ) : data ? (
                  <InstitutionBars institutions={data} />
                ) : (
                  <Skeleton variant='rectangular' height={120} />
                )}
              </Box>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <StatCard label='Contributing Institution Count' value={stat((institutions) => institutions.length.toLocaleString('en-US'))} />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <StatCard label={`Jobs Ran by ${name ?? ''}`} value={stat((institutions) => total(institutions, 'numJobs'))} />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <StatCard label={`${name ?? ''}'s CPU Core Hours`} value={stat((institutions) => total(institutions, 'cpuHours'))} />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <StatCard label={`${name ?? ''}'s GPU Hours`} value={stat((institutions) => total(institutions, 'gpuHours'))} />
          </Grid>
        </Grid>
      </DialogContent>
    </Dialog>
  );
}
