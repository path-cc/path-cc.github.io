'use client';

import { useMemo, useState, type KeyboardEvent } from 'react';
import {
  Box,
  CircularProgress,
  Link,
  Pagination,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
} from '@mui/material';
import { formatBytes, type ProjectRow } from '../_lib/nrpData';

type SortKey = 'projectName' | 'numJobs' | 'osdfByteTransferCount' | 'Organization' | 'detailedFieldOfScience';
type Order = 'asc' | 'desc';

const COLUMNS: { key: SortKey; label: string; numeric: boolean }[] = [
  { key: 'projectName', label: 'Name', numeric: false },
  { key: 'numJobs', label: 'Jobs Ran', numeric: true },
  { key: 'osdfByteTransferCount', label: 'Bytes Transferred', numeric: true },
  { key: 'Organization', label: 'Organization', numeric: false },
  { key: 'detailedFieldOfScience', label: 'Field Of Science', numeric: false },
];

const ROWS_PER_PAGE = 10;

function compare(a: ProjectRow, b: ProjectRow, key: SortKey): number {
  const x = a[key];
  const y = b[key];
  if (typeof x === 'number' && typeof y === 'number') return x - y;
  return String(x ?? '').localeCompare(String(y ?? ''), 'en', { sensitivity: 'base' });
}

/** White shading to orange as a project's share of the largest transfer grows. */
function heatColor(bytes: number, maxBytes: number): string {
  const share = maxBytes > 0 ? bytes / maxBytes : 0;
  const t = Math.min(1, Math.log(4 * share + 1) / Math.log(5));
  return `rgb(255, ${Math.round(255 - t * 115)}, ${Math.round(255 - t * 255)})`;
}

function websiteUrl(address: string): string {
  return address.startsWith('http') ? address : `https://${address}`;
}

type ProjectTableProps = {
  rows: ProjectRow[] | undefined;
  onSelect: (project: ProjectRow) => void;
};

/** Sortable, paginated table of projects using NRP contributions; a row opens its details. */
export default function ProjectTable({ rows, onSelect }: ProjectTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('numJobs');
  const [order, setOrder] = useState<Order>('desc');
  const [page, setPage] = useState(0);

  const sorted = useMemo(() => {
    const list = [...(rows ?? [])].sort((a, b) => compare(a, b, sortKey));
    return order === 'desc' ? list.reverse() : list;
  }, [rows, sortKey, order]);

  const maxBytes = useMemo(() => Math.max(0, ...(rows ?? []).map((row) => row.osdfByteTransferCount)), [rows]);

  if (!rows) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress aria-label='Loading projects' />
      </Box>
    );
  }

  const first = page * ROWS_PER_PAGE;
  const last = Math.min(first + ROWS_PER_PAGE, sorted.length);

  const sortBy = (key: SortKey) => {
    if (key === sortKey) setOrder(order === 'asc' ? 'desc' : 'asc');
    else {
      setSortKey(key);
      setOrder(COLUMNS.find((column) => column.key === key)?.numeric ? 'desc' : 'asc');
    }
    setPage(0);
  };

  const onRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, project: ProjectRow) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(project);
    }
  };

  return (
    <Paper variant='outlined'>
      <TableContainer>
        <Table size='small' aria-label='NRP contribution use by project'>
          <TableHead>
            <TableRow>
              {COLUMNS.map((column) => (
                <TableCell
                  key={column.key}
                  align={column.numeric ? 'right' : 'left'}
                  sortDirection={sortKey === column.key ? order : false}
                  sx={{ whiteSpace: 'nowrap' }}
                >
                  <TableSortLabel
                    active={sortKey === column.key}
                    direction={sortKey === column.key ? order : 'asc'}
                    onClick={() => sortBy(column.key)}
                  >
                    {column.label}
                  </TableSortLabel>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {sorted.slice(first, last).map((project) => (
              <TableRow
                key={project.projectName}
                hover
                tabIndex={0}
                aria-label={`${project.projectName}: show project details`}
                onClick={() => onSelect(project)}
                onKeyDown={(event) => onRowKeyDown(event, project)}
                sx={{
                  cursor: 'pointer',
                  '&:focus-visible': { outline: 2, outlineColor: 'primary.main', outlineOffset: -2 },
                }}
              >
                <TableCell sx={{ textDecoration: 'underline' }}>{project.projectName}</TableCell>
                <TableCell align='right'>{Math.floor(project.numJobs).toLocaleString('en-US')}</TableCell>
                <TableCell
                  align='right'
                  sx={{ bgcolor: heatColor(project.osdfByteTransferCount, maxBytes), whiteSpace: 'nowrap' }}
                >
                  {formatBytes(project.osdfByteTransferCount)}
                </TableCell>
                <TableCell>
                  {project.projectInstitutionIpedsWebsiteAddress ? (
                    <Link
                      href={websiteUrl(project.projectInstitutionIpedsWebsiteAddress)}
                      target='_blank'
                      rel='noopener noreferrer'
                      onClick={(event) => event.stopPropagation()}
                    >
                      {project.Organization}
                    </Link>
                  ) : (
                    project.Organization
                  )}
                </TableCell>
                <TableCell>{project.detailedFieldOfScience}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box
        sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1, px: 2, py: 1.5 }}
      >
        <Typography variant='body2' role='status'>
          {sorted.length === 0 ? 'No projects' : `Showing ${first + 1}–${last} of ${sorted.length} projects`}
        </Typography>
        <Pagination
          aria-label='Project table pages'
          count={Math.max(1, Math.ceil(sorted.length / ROWS_PER_PAGE))}
          page={page + 1}
          onChange={(_, next) => setPage(next - 1)}
          siblingCount={0}
        />
      </Box>
    </Paper>
  );
}
