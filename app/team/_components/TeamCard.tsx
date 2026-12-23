import { Box, Card, CardContent, Typography } from '@mui/material';
import { PersonName } from '@/components/PersonCard';
import Portrait from '@/components/Portrait';
import type { TeamMember } from '../_lib/team';

function MiniBar() {
  return <Box sx={{ width: '2rem', height: 3, bgcolor: 'primary.main', borderRadius: 2, mb: 1 }} />;
}

/** Grid widths below are xs 6 / sm 4 / md 3 / xl 2 of a `xl` container. */
const CARD_SIZES = '(max-width: 600px) 50vw, (max-width: 900px) 33vw, (max-width: 1536px) 25vw, 260px';

/** A team member: portrait on top, then name, title and institution. */
export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Portrait name={member.name} image={member.image} sizes={CARD_SIZES} />
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, p: 2 }}>
        <MiniBar />
        <Typography variant='subtitle1' component='h3' fontWeight={700} lineHeight={1.3}>
          <PersonName name={member.name} website={member.website} />
        </Typography>
        <Typography variant='body2' sx={{ mt: 0.5 }}>
          {member.title}
        </Typography>
        {member.institution && (
          <Typography variant='caption' color='text.secondary' sx={{ mt: 'auto', pt: 1.5 }}>
            {member.institution}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
