import { Chip, Stack } from '@mui/material';
import { getTagColor } from '@chtc/web-components/content';

/** A presentation's keywords, each in its own colour. */
export default function KeywordChips({ keywords }: { keywords: string[] }) {
  return (
    <Stack direction='row' spacing={1} sx={{ mb: 1, flexWrap: 'wrap' }}>
      {[...new Set(keywords)].map((keyword) => (
        <Chip key={keyword} label={keyword} size='small' sx={{ bgcolor: getTagColor(keyword), color: 'common.white' }} />
      ))}
    </Stack>
  );
}
