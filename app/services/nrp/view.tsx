'use client';

import { useCallback, useEffect, useState } from 'react';
import useSWR from 'swr';
import { Alert, Box, Button, Grid, Link, Typography } from '@mui/material';
import ButtonRow from '@/components/ButtonRow';
import ContentPage from '@/components/ContentPage';
import { Heading, Paragraph, UnorderedList } from '@/components/Prose';
import ProjectTable from './_components/ProjectTable';
import ProjectDialog from './_components/ProjectDialog';
import UsageCard from './_components/UsageCard';
import {
  NrpSourceError,
  getOrgUsage,
  getProjectRows,
  getUsageTotals,
  retryOnce,
  type NrpSnapshot,
  type ProjectRow,
  type ResourceUsage,
} from './_lib/nrpData';

const SWR_OPTIONS = { revalidateOnFocus: false, revalidateOnReconnect: false, shouldRetryOnError: false } as const;

const OSPOOL_URL = 'https://osg-htc.org/services/open_science_pool.html';

const ERROR_TEXT = {
  topology: 'Error fetching topology data, learn more on the OSG status page: status.osg-htc.org',
  usage: 'Error fetching usage data, learn more on the OSG status page: status.osg-htc.org',
};

function readProjectParam(): string | null {
  return new URLSearchParams(window.location.search).get('project');
}

function setProjectParam(name: string | null) {
  const url = new URL(window.location.href);
  if (name) {
    url.searchParams.set('project', name);
    window.history.pushState({}, '', url);
  } else {
    url.searchParams.delete('project');
    window.history.replaceState({}, '', url);
  }
}

/**
 * Live value for one card when it loaded, otherwise the build snapshot's.
 * `undefined` while the live request is still running.
 */
function pick(
  live: ResourceUsage | null | undefined,
  liveDone: boolean,
  backup: ResourceUsage | null
): { usage: ResourceUsage | null | undefined; fromBackup: boolean } {
  if (live) return { usage: live, fromBackup: false };
  if (!liveDone) return { usage: undefined, fromBackup: false };
  return { usage: backup, fromBackup: backup !== null };
}

/**
 * NRP's contributions to PATh: OSPool usage totals, per-organization use, and
 * a table of the projects that ran on NRP resources. Data is fetched live in
 * the browser; when a source is unreachable the build-time snapshot is shown
 * with its date.
 */
export default function NrpView({ snapshot }: { snapshot: NrpSnapshot }) {
  const projects = useSWR('nrp-projects', () => retryOnce(getProjectRows), SWR_OPTIONS);
  const totals = useSWR('nrp-totals', getUsageTotals, SWR_OPTIONS);
  const orgs = useSWR('nrp-orgs', getOrgUsage, SWR_OPTIONS);

  const totalsDone = totals.data !== undefined || totals.error !== undefined;
  const orgsDone = orgs.data !== undefined || orgs.error !== undefined;
  const cards = {
    month: pick(totals.data?.month, totalsDone, snapshot.totals.month),
    week: pick(totals.data?.week, totalsDone, snapshot.totals.week),
    day: pick(totals.data?.day, totalsDone, snapshot.totals.day),
    ligo: pick(orgs.data?.ligo, orgsDone, snapshot.orgs.ligo),
    icecube: pick(orgs.data?.icecube, orgsDone, snapshot.orgs.icecube),
  };

  const projectsFailed = projects.error !== undefined;
  const rows: ProjectRow[] | undefined = projects.data ?? (projectsFailed ? (snapshot.projects ?? []) : undefined);
  const projectsError =
    projectsFailed && !snapshot.projects
      ? ERROR_TEXT[projects.error instanceof NrpSourceError ? projects.error.source : 'usage']
      : null;

  const fromBackup =
    Object.values(cards).some((card) => card.fromBackup) || (projectsFailed && snapshot.projects !== null);

  const [selectedName, setSelectedName] = useState<string | null>(null);
  const selected = selectedName ? (rows?.find((row) => row.projectName === selectedName) ?? null) : null;

  useEffect(() => {
    const sync = () => setSelectedName(readProjectParam());
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const openProject = useCallback((project: ProjectRow) => {
    setSelectedName(project.projectName);
    setProjectParam(project.projectName);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedName(null);
    setProjectParam(null);
  }, []);

  return (
    <ContentPage
      title='NRP’s Collaboration with PATh Delivers Computing Capacity and Services for Researchers'
      maxWidth='lg'
    >
      <Box sx={{ maxWidth: 852 }}>
        <Paragraph>
          <Link href='/'>PATh</Link> and{' '}
          <Link href='https://nationalresearchplatform.org/'>National Research Platform (NRP)</Link> collaborate and
          share a common mission to build open cyberinfrastructure and expand services for scientific research
          affiliated with US academic institutions. Both projects are supported by the National Science Foundation
          (NSF)&apos;s Office of Advanced Cyberinfrastructure (OAC) award.
        </Paragraph>

        <Heading level={2}>NRP contributes to PATh by:</Heading>
        <UnorderedList>
          <li>
            Increasing PATh&apos;s overall computing capacity by contributing to the{' '}
            <Link href={OSPOOL_URL}>OSPool</Link>, a pool of shared computing capacity accessible to researchers
            affiliated with a US academic institution.
          </li>
          <li>Sharing their global Kubernetes infrastructure, which manages the deployment of PATh services.</li>
          <li>
            Making it easier for institutions to contribute capacity to the <Link href={OSPOOL_URL}>OSPool</Link> due
            to the system infrastructure that NRP can run on a contributing institution&apos;s behalf.
          </li>
          <li>
            Providing access for its community to PATh&apos;s{' '}
            <Link href='https://osg-htc.org/services/osdf.html'>Open Science Data Federation (OSDF)</Link> and{' '}
            <Link href='https://pelicanplatform.org/'>Pelican</Link> services for data access and staging.
          </li>
        </UnorderedList>

        <Heading level={3}>Totals</Heading>
        <Paragraph>OSPool usage of NRP Contributions.</Paragraph>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <UsageCard title='Month' usage={cards.month.usage} />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <UsageCard title='Week' usage={cards.week.usage} />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <UsageCard title='Day' usage={cards.day.usage} />
        </Grid>
      </Grid>

      <Heading level={3}>NRP Contribution use by Project</Heading>
      <Paragraph>Project usage of NRP resource contributions last year.</Paragraph>
      <Grid container spacing={3} sx={{ justifyContent: 'center' }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <UsageCard title='LIGO' usage={cards.ligo.usage} />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <UsageCard title='IceCube' usage={cards.icecube.usage} />
        </Grid>
      </Grid>

      {projectsError && (
        <Alert severity='error' sx={{ mt: 3 }}>
          {projectsError}
        </Alert>
      )}

      <Box sx={{ my: 3 }}>
        <ProjectTable rows={rows} onSelect={openProject} />
      </Box>

      {fromBackup && (
        <Typography variant='body2' sx={{ color: 'text.secondary', mb: 3 }}>
          Last Updated: {new Date(snapshot.date).toUTCString()}
        </Typography>
      )}
      <ButtonRow>
        <Button href='https://dash.nrp-nautilus.io/' variant='contained'>
          Explore NRP Resources
        </Button>
        <Button href='/spotlights/2025/04/07/nrps-path-collaboration/' variant='contained'>
          Read more about NRP + PATh Collaboration
        </Button>
      </ButtonRow>

      <ProjectDialog project={selected} onClose={closeProject} />
    </ContentPage>
  );
}
