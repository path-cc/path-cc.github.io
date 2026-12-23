import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import ContentPage from '@/components/ContentPage';
import Panel from '@/components/Panel';
import { Heading, Paragraph } from '@/components/Prose';
import { listingMetadata } from '@/utils/metadata';

export const metadata: Metadata = listingMetadata(
  'Charges',
  'How PATh credit accounts are charged: CPU Credit charges by per-job cores and memory, and GPU Credit charges by per-job GPUs, CPUs and memory.',
  '/credit-account-charges/'
);

const PROSE_WIDTH = { maxWidth: 900 } as const;

function ChargeTable({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <TableContainer sx={{ maxWidth: 640, mb: 2 }}>
      <Table size='small'>
        <TableHead>
          <TableRow>
            {head.map((cell) => (
              <TableCell key={cell}>
                {cell}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map(([a, b]) => (
            <TableRow key={a}>
              <TableCell>{a}</TableCell>
              <TableCell>{b}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

/** A shaded band for the additional charges. */
function Band({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Panel component='section' sx={{ my: 3 }}>
      <Heading level={3}>{title}</Heading>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', xl: 'repeat(2, minmax(0, 1fr))' },
          columnGap: 4,
          '& .MuiTableContainer-root': { bgcolor: 'common.white' },
        }}
      >
        {children}
      </Box>
    </Panel>
  );
}

export default function CreditAccountChargesPage() {
  return (
    <ContentPage title='Charges' maxWidth='lg'>
      <Paragraph sx={PROSE_WIDTH}>
        Credits may be requested and used under the CPU Credit category or the GPU Credit category. Credits are
        specific to each node type – CPU Credits are not transferable to GPU Credits, and vice-versa. CPU Credit
        charges are defined by a combination of per-job cores and memory request, while GPU Credit charges are defined
        by a combination of per-job GPU, CPU, and memory request.
      </Paragraph>

      <Heading level={2}>CPU Credits</Heading>
      <ChargeTable
        head={['Cores per job', 'Credit charge per core hour']}
        rows={[
          ['1', '1.0'],
          ['2-8', '1.2'],
          ['8-32', '1.5'],
          ['>32', '2.0'],
        ]}
      />
      <Paragraph sx={PROSE_WIDTH}>
        When running on a resource with hyperthreaded cores, a 40% discount is applied; e.g., 1 hyperthreaded core for
        1 hour costs 0.6 credits.
      </Paragraph>

      <Band title='Additional CPU Credit Charge'>
        <Box>
          <Heading level={4}>Memory Per Core</Heading>
          <Paragraph sx={PROSE_WIDTH}>When more than 2GB per core of memory is requested by the job, there’s an additional per-GB charge for memory.</Paragraph>
          <ChargeTable
            head={['Memory (GB) per job', 'Credit charge per hour, per GB']}
            rows={[
              ['Up to 2GB per core ("nominal")', 'No charge'],
              ['2-8 GB greater then nominal', '0.125'],
              ['8-32', '0.25'],
              ['32-128', '0.375'],
              ['128-512', '0.50'],
            ]}
          />
        </Box>
      </Band>

      <Heading level={3}>CPU Credit Example</Heading>
      <Paragraph sx={PROSE_WIDTH}>
        If an 8 core job requests 128 GB of RAM, there is an additional charge for 128 – (8 * 2) = 112 GB of RAM. If
        the job ran for an hour, it would use 0.375 * 112 = 42 credits total for memory and 1.2 * 8 = 9.6 credits for
        CPU.
      </Paragraph>

      <Heading level={2}>GPU Credits</Heading>
      <ChargeTable
        head={['GPUs per job', 'Credit charge per GPU hour']}
        rows={[
          ['1', '1.0'],
          ['2', '1.2'],
          ['3', '1.5'],
          ['4', '2.0'],
        ]}
      />

      <Band title='Additional GPU Credit Charge'>
        <Box>
          <Heading level={4}>CPUS per GPU</Heading>
          <Paragraph sx={PROSE_WIDTH}>
            When more than 16 cores per GPU is requested by the job, there’s an additional per-core charge for the CPU
            cores beyond the nominal.
          </Paragraph>
          <ChargeTable
            head={['CPUs per GPU', 'Credit charge per hour, per core']}
            rows={[
              ['Up to 16 cores per GPU ("nominal")', 'No charge'],
              ['16-48 cores per GPU', '0.125'],
              ['48-64', '0.20'],
            ]}
          />
        </Box>
        <Box>
          <Heading level={4}>Memory per GPU</Heading>
          <Paragraph sx={PROSE_WIDTH}>
            When more than 2 GB per core of memory is requested by the job, there’s an additional per-GB charge for
            memory for the beyond-nominal memory usage.
          </Paragraph>
          <ChargeTable
            head={['Memory (GB) per job', 'Credit charge per hour, per GB']}
            rows={[
              ['Up to 128GB per GPU ("nominal")', 'No charge'],
              ['128-384 GB per GPU', '0.012'],
              ['384-512', '0.020'],
            ]}
          />
        </Box>
      </Band>

      <Heading level={3}>GPU Credit Example</Heading>
      <Paragraph sx={PROSE_WIDTH}>
        If a 1 GPU job requests 256 GB of RAM and 32 cores, there is an additional charge for 256 – (1 * 128) = 128 GB
        of RAM and an additional charge for 32 – (1 * 16) = 16 cores. If the job ran for an hour, it would use 0.012 *
        128 = 1.536 credits total for memory, 0.125 * 16 = 2 credits for CPU, and 1.0 * 1 = 1.0 credits for GPU.
      </Paragraph>
    </ContentPage>
  );
}
