import { Box, Card, CardContent, Typography } from '@mui/material';
import MemoryIcon from '@mui/icons-material/Memory';
import DeveloperBoardIcon from '@mui/icons-material/DeveloperBoard';
import type { SvgIconComponent } from '@mui/icons-material';
import { formatCount, type ResourceUsage } from '../_lib/nrpData';

type UsageCardProps = {
  title: string;
  /** `undefined` while loading; `null` when no data could be fetched. */
  usage: ResourceUsage | null | undefined;
};

function UsageRow({ icon: Icon, label, unit, value }: { icon: SvgIconComponent; label: string; unit: string; value: string }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
      <Typography component='p' variant='h6' sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 600 }}>
        <Icon aria-hidden fontSize='small' />
        {label}
      </Typography>
      <Box sx={{ textAlign: 'right' }}>
        <Typography component='p' variant='h6' sx={{ color: 'primary.main', fontWeight: 600, lineHeight: 1.2 }}>
          {value}
        </Typography>
        <Typography component='p' variant='caption' sx={{ whiteSpace: 'nowrap' }}>
          {unit}
        </Typography>
      </Box>
    </Box>
  );
}

/** CPU core-hours and GPU hours for one period or organization. */
export default function UsageCard({ title, usage }: UsageCardProps) {
  const value = (key: keyof ResourceUsage) => (usage === undefined ? 'Loading' : formatCount(usage?.[key]));
  return (
    <Card variant='outlined' sx={{ height: '100%' }}>
      <Typography
        component='h4'
        sx={{ px: 2, py: 1.25, bgcolor: 'grey.100', borderBottom: 1, borderColor: 'divider', fontWeight: 600 }}
      >
        {title}
      </Typography>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <UsageRow icon={MemoryIcon} label='CPU' unit='Core Hours' value={value('cpu')} />
        <UsageRow icon={DeveloperBoardIcon} label='GPU' unit='Hours' value={value('nvidia_com_gpu')} />
      </CardContent>
    </Card>
  );
}
