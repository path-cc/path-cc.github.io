import { Box } from '@mui/material';
import PersonCard from '@/components/PersonCard';
import { getFacilitators } from '@/app/team/_lib/team';
import { recordStaffImages } from '@/utils/remoteImages';

/** The research computing facilitators, each with their description and portrait. */
export default async function FacilitatorList() {
  const facilitators = await getFacilitators();
  recordStaffImages(facilitators);

  return (
    <Box component='ul' sx={{ listStyle: 'none', p: 0, m: 0, mb: 6 }}>
      {facilitators.map((person) => (
        <Box component='li' key={person.name} sx={{ mb: 2 }}>
          <PersonCard
            name={person.name}
            website={person.website}
            image={person.image}
            institution={person.institution}
            description={person.description}
            headingComponent='h2'
          />
        </Box>
      ))}
    </Box>
  );
}
