import { Box, Link } from '@mui/material';
import AccordionList from '@/components/AccordionList';
import { UnorderedList } from '@/components/Prose';
import { CC_STAR_SITES } from './ccStarSites';

/** The OSG map of CC* campuses. */
export function CcStarMap() {
  return (
    <Box
      component='iframe'
      title='Map of OSG-supported colleges and universities contributing via the CC* program'
      src='https://map.osg-htc.org/map/iframe?view=CCStar#38.61687,-97.86621|4|hybrid'
      loading='lazy'
      sx={{ display: 'block', width: '100%', height: 500, border: 0, my: 2 }}
    />
  );
}

/** Every CC* institution, collapsed until opened. */
export function CcStarInstitutions() {
  return (
    <AccordionList
      id='cc-star-institutions'
      headingComponent='h5'
      items={[
        {
          title: 'All CC* Institutions',
          content: (
            <UnorderedList>
              {CC_STAR_SITES.map((site) => (
                <li key={site.name}>{site.href ? <Link href={site.href}>{site.name}</Link> : site.name}</li>
              ))}
            </UnorderedList>
          ),
        },
      ]}
    />
  );
}
