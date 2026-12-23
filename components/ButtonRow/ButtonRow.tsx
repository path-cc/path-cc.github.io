import type { ReactNode } from 'react';
import { Stack, type StackProps } from '@mui/material';

type ButtonRowProps = {
  children: ReactNode;
  justifyContent?: StackProps['justifyContent'];
};

/** One or more buttons side by side under the text they belong to, wrapping when they do not fit. */
export default function ButtonRow({ children, justifyContent }: ButtonRowProps) {
  return (
    <Stack direction='row' spacing={1} justifyContent={justifyContent} sx={{ flexWrap: 'wrap', mb: 2 }}>
      {children}
    </Stack>
  );
}
