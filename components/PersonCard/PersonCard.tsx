import type { ElementType } from 'react';
import { Box, Card, Typography } from '@mui/material';
import Portrait from '@/components/Portrait';
import PersonName from './PersonName';

type PersonCardProps = {
  name: string;
  website?: string;
  image?: string;
  title?: string;
  institution?: string;
  description?: string;
  /** Which edge the portrait fills. */
  portraitSide?: 'left' | 'right';
  /** `small` suits a narrow column. */
  size?: 'small' | 'large';
  headingComponent?: ElementType;
};

/**
 * A person: their name, title, institution and description beside a portrait
 * that fills the card from top to bottom; on phones the description sits
 * underneath. The page that renders it must
 * record the portraits with `recordStaffImages`.
 */
export default function PersonCard({
  name,
  website,
  image,
  title,
  institution,
  description,
  portraitSide = 'right',
  size = 'large',
  headingComponent = 'h3',
}: PersonCardProps) {
  const large = size === 'large';
  const portraitWidth = large ? { xs: '38%', sm: '220px' } : '110px';
  const padding = large ? { xs: 2, md: 3 } : 2;
  const columns = (width: string) =>
    portraitSide === 'left' ? `${width} minmax(0, 1fr)` : `minmax(0, 1fr) ${width}`;
  const row = portraitSide === 'left' ? 'portrait name' : 'name portrait';
  const wideRows = portraitSide === 'left' ? '"portrait name" "portrait description"' : '"name portrait" "description portrait"';

  return (
    <Card
      sx={{
        height: '100%',
        display: 'grid',
        gridTemplateColumns:
          typeof portraitWidth === 'string'
            ? columns(portraitWidth)
            : { xs: columns(portraitWidth.xs), sm: columns(portraitWidth.sm) },
        // On phones a description runs under the name and portrait, which would
        // otherwise be stretched into a sliver beside it.
        ...(description
          ? { gridTemplateRows: 'auto 1fr', gridTemplateAreas: { xs: `"${row}" "description description"`, sm: wideRows } }
          : { gridTemplateAreas: `"${row}"` }),
      }}
    >
      <Box sx={{ gridArea: 'portrait', display: 'flex' }}>
        <Portrait
          name={name}
          image={image}
          // The portrait is cropped to the card's height, so it is drawn wider than its box.
          sizes={large ? '(max-width: 600px) 80vw, 400px' : '160px'}
          initialsSize={large ? '3rem' : '1.75rem'}
          fillHeight
        />
      </Box>
      <Box sx={{ gridArea: 'name', p: padding, pb: description ? 0 : padding }}>
        <Box sx={{ width: '2rem', height: 3, bgcolor: 'primary.main', borderRadius: 2, mb: 1 }} />
        <Typography
          variant={large ? 'h5' : 'subtitle1'}
          component={headingComponent}
          sx={{ fontWeight: 700, lineHeight: 1.3 }}
        >
          <PersonName name={name} website={website} />
        </Typography>
        {title && <Typography sx={{ mt: 1 }}>{title}</Typography>}
        {institution && (
          <Typography variant='body2' color='text.secondary' sx={{ mt: 1 }}>
            {institution}
          </Typography>
        )}
      </Box>
      {description && (
        <Typography sx={{ gridArea: 'description', p: padding, pt: 2, lineHeight: 1.7 }}>{description}</Typography>
      )}
    </Card>
  );
}
