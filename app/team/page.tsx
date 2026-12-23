import { Box, Grid, Typography } from '@mui/material';
import ContentPage from '@/components/ContentPage';
import MiniBarHeading from '@/components/MiniBarHeading';
import PersonCard from '@/components/PersonCard';
import { listingMetadata } from '@/utils/metadata';
import { recordStaffImages } from '@/utils/remoteImages';
import { byName, byWeight, getTeam, type TeamMember } from './_lib/team';
import TeamCard from './_components/TeamCard';

export const metadata = listingMetadata(
  'Meet The Team',
  'Meet the leadership, staff and past members of the Partnership to Advance Throughput Computing.',
  '/team/'
);

/** Headings that structure the page for assistive technology without being shown. */
const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  p: 0,
  m: '-1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
} as const;

function MemberGrid({ members }: { members: TeamMember[] }) {
  return (
    <Grid container spacing={2}>
      {members.map((member, index) => (
        // Names are not unique: one person can hold two staff-list entries.
        <Grid key={`${member.name}-${index}`} size={{ xs: 6, sm: 4, md: 3, xl: 2 }}>
          <TeamCard member={member} />
        </Grid>
      ))}
    </Grid>
  );
}

export default async function Page() {
  const team = await getTeam();
  // Declare the portraits for the export image optimizer; see remoteImages.ts.
  recordStaffImages(team);

  const leaders = team.filter((member) => member.promoted).sort(byWeight);
  const others = team.filter((member) => !member.promoted).sort(byName);
  const current = others.filter((member) => member.status !== 'Past');
  const past = others.filter((member) => member.status === 'Past');

  return (
    <ContentPage title='Meet The Team' maxWidth='xl'>
      <Typography component='h2' sx={visuallyHidden}>
        Leadership
      </Typography>
      <Grid container spacing={2} sx={{ mb: 5 }}>
        {leaders.map((member) => (
          <Grid key={member.name} size={{ xs: 12, lg: 6 }}>
            <PersonCard
              name={member.name}
              website={member.website}
              image={member.image}
              title={member.title}
              institution={member.institution}
              portraitSide='left'
            />
          </Grid>
        ))}
      </Grid>

      <Typography component='h2' sx={visuallyHidden}>
        Team Members
      </Typography>
      <MemberGrid members={current} />

      <Box sx={{ mt: 6 }}>
        <MiniBarHeading>Past Team Members</MiniBarHeading>
        <MemberGrid members={past} />
      </Box>
    </ContentPage>
  );
}
