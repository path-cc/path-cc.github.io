import fs from 'node:fs';
import path from 'node:path';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

interface Participant {
  Name: string;
  Institution: string | null;
  State?: string | null;
}

/** Event participants from `content/throughput-computing/<year>/participants.json`. */
export default function ParticipantsTable({ year, showState = false }: { year: number; showState?: boolean }) {
  const file = path.join(process.cwd(), 'content', 'throughput-computing', String(year), 'participants.json');
  const participants = JSON.parse(fs.readFileSync(file, 'utf-8')) as Participant[];
  const capitalized = { textTransform: 'capitalize' } as const;

  return (
    <TableContainer>
      <Table size='small'>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Institution</TableCell>
            {showState ? <TableCell>State</TableCell> : null}
          </TableRow>
        </TableHead>
        <TableBody>
          {participants.map((participant, index) => (
            <TableRow key={`${participant.Name}-${index}`}>
              <TableCell sx={capitalized}>{participant.Name.toLowerCase()}</TableCell>
              <TableCell sx={capitalized}>{participant.Institution}</TableCell>
              {showState ? <TableCell sx={capitalized}>{participant.State}</TableCell> : null}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
