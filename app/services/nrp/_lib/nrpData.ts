/**
 * Data access for the NRP page: OSG Topology project records, OSPool usage
 * from the adstash Elasticsearch summary index, and NRP resource use from
 * the NRP Thanos (Prometheus) API. Used both at build time (for the
 * snapshot shipped with the page) and in the browser.
 */

const TOPOLOGY_PROJECTS_URL = 'https://topology.opensciencegrid.org/miscproject/json';
const ADSTASH_SEARCH_URL = 'https://elastic.osg.chtc.io/q/ospool-summary-*/_search';
const THANOS_QUERY_URL = 'https://thanos.nrp-nautilus.io/api/v1/query';

/** Namespaces whose NRP use counts toward the OSPool totals. */
const OSPOOL_NAMESPACES = '~"osg-opportunistic|icecube-ml|osg-icecube|osg-ligo|osg-nrao"';

const REQUEST_TIMEOUT_MS = 15_000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** One row of the projects table: a Topology project joined with its usage. */
export type ProjectRow = {
  projectName: string;
  numJobs: number;
  osdfByteTransferCount: number;
  detailedFieldOfScience?: string;
  projectInstitutionIpedsWebsiteAddress?: string;
  PIName?: string;
  Organization?: string;
  Description?: string;
};

/** Summed NRP resource use for a period, keyed by Prometheus resource name. */
export type ResourceUsage = {
  cpu?: number;
  nvidia_com_gpu?: number;
};

export type UsageTotals = {
  day: ResourceUsage | null;
  week: ResourceUsage | null;
  month: ResourceUsage | null;
};

export type OrgUsage = {
  ligo: ResourceUsage | null;
  icecube: ResourceUsage | null;
};

/** A project's use of one contributing institution. */
export type InstitutionUsage = {
  institution: string;
  numJobs: number;
  cpuHours: number;
  gpuHours: number;
};

/** Everything the page shows, as captured at build time. */
export type NrpSnapshot = {
  date: string;
  projects: ProjectRow[] | null;
  totals: UsageTotals;
  orgs: OrgUsage;
};

/** A failure to load the projects table, naming which source failed. */
export class NrpSourceError extends Error {
  constructor(
    readonly source: 'topology' | 'usage',
    cause: unknown
  ) {
    super(`Error fetching ${source} data`, { cause });
    this.name = 'NrpSourceError';
  }
}

type TopologyProject = {
  Name?: string;
  PIName?: string;
  Organization?: string;
  Description?: string;
};

type SumAgg = { value: number | null };
type EsBucket = {
  key: string;
  NumJobs: SumAgg;
  CpuHours?: SumAgg;
  GpuHours?: SumAgg;
  OSDFByteTransferCount?: SumAgg;
  CommonFields?: { hits: { hits: { _source: Record<string, unknown> }[] } };
};
type EsResponse = { aggregations: Record<string, { buckets: EsBucket[] }> };

type PrometheusResponse = {
  data: { result: { metric: { resource: string }; value: [number, string] }[] };
};

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
  if (!response.ok) throw new Error(`Invalid response from ${url}: ${response.status}`);
  return (await response.json()) as T;
}

/** Calls `fn`, and once more after a short pause if it fails. */
export async function retryOnce<T>(fn: () => Promise<T>, delayMs = 1500): Promise<T> {
  try {
    return await fn();
  } catch {
    await new Promise((resolve) => setTimeout(resolve, delayMs));
    return fn();
  }
}

/** Resolves to `null` instead of rejecting. */
export async function orNull<T>(promise: Promise<T>): Promise<T | null> {
  try {
    return await promise;
  } catch {
    return null;
  }
}

function sum(agg: SumAgg | undefined): number {
  return agg?.value ?? 0;
}

function sourcePath(bucket: EsBucket, ...path: string[]): string | undefined {
  let value: unknown = bucket.CommonFields?.hits.hits[0]?._source;
  for (const key of path) {
    if (value && typeof value === 'object' && key in value) value = (value as Record<string, unknown>)[key];
    else return undefined;
  }
  return typeof value === 'string' ? value : undefined;
}

/** Filters to the past year of OSPool summary records that ran on NRP. */
function nrpYearFilter(extra: object[] = []) {
  const now = Date.now();
  return {
    bool: {
      filter: [
        { range: { Date: { gte: now - 365 * DAY_MS, lte: now } } },
        ...extra,
        { exists: { field: 'isNRP' } },
      ],
      must_not: [{ term: { 'isNRP.keyword': 'UNKNOWN' } }],
    },
  };
}

function searchAdstash(body: object): Promise<EsResponse> {
  return fetchJson<EsResponse>(ADSTASH_SEARCH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

/** Past-year NRP usage per project, joined with the project's Topology record. */
export async function getProjectRows(): Promise<ProjectRow[]> {
  const [topology, usage] = await Promise.all([
    fetchJson<Record<string, TopologyProject>>(TOPOLOGY_PROJECTS_URL).catch((cause) => {
      throw new NrpSourceError('topology', cause);
    }),
    searchAdstash({
      size: 0,
      query: nrpYearFilter(),
      aggs: {
        bucket: {
          terms: { field: 'ProjectName.keyword', size: 10000 },
          aggs: {
            NumJobs: { sum: { field: 'NumJobs' } },
            OSDFByteTransferCount: { sum: { field: 'OSDFByteTransferCount' } },
            CommonFields: {
              top_hits: {
                _source: {
                  includes: ['DetailedFieldOfScience', 'ProjectInstitution.ipeds_metadata.website_address'],
                },
                size: 1,
              },
            },
          },
        },
      },
    }).catch((cause) => {
      throw new NrpSourceError('usage', cause);
    }),
  ]);

  return usage.aggregations.bucket.buckets
    .filter((bucket) => bucket.key in topology)
    .map((bucket) => {
      const project = topology[bucket.key];
      return {
        projectName: bucket.key,
        numJobs: sum(bucket.NumJobs),
        osdfByteTransferCount: sum(bucket.OSDFByteTransferCount),
        detailedFieldOfScience: sourcePath(bucket, 'DetailedFieldOfScience'),
        projectInstitutionIpedsWebsiteAddress: sourcePath(bucket, 'ProjectInstitution', 'ipeds_metadata', 'website_address'),
        PIName: project.PIName,
        Organization: project.Organization,
        Description: project.Description,
      };
    });
}

/** Past-year NRP usage of one project, per contributing institution, most jobs first. */
export async function getProjectOverview(projectName: string): Promise<InstitutionUsage[]> {
  const usage = await searchAdstash({
    size: 0,
    query: nrpYearFilter([{ term: { 'ProjectName.keyword': projectName } }]),
    aggs: {
      agg: {
        terms: { field: 'ResourceInstitution.name.keyword', size: 10000 },
        aggs: {
          NumJobs: { sum: { field: 'NumJobs' } },
          CpuHours: { sum: { field: 'CpuHours' } },
          GpuHours: { sum: { field: 'GpuHours' } },
        },
      },
    },
  });
  return usage.aggregations.agg.buckets
    .map((bucket) => ({
      institution: bucket.key,
      numJobs: sum(bucket.NumJobs),
      cpuHours: sum(bucket.CpuHours),
      gpuHours: sum(bucket.GpuHours),
    }))
    .sort((a, b) => b.numJobs - a.numJobs);
}

/** NRP resource-hours used by the given namespaces over the past `days` days. */
export async function getNrpUsage(days: number, namespaceFilter: string): Promise<ResourceUsage> {
  const now = Math.floor(Date.now() / 1000);
  const query = `sum by(resource) (sum_over_time(namespace_used_resources{namespace=${namespaceFilter}}[${days}d:1h]@${now}))`;
  const url = `${THANOS_QUERY_URL}?query=${encodeURIComponent(query)}&dedup=true&partial_response=true`;
  const json = await fetchJson<PrometheusResponse>(url);
  const usage: ResourceUsage = {};
  for (const item of json.data.result) {
    const resource = item.metric.resource;
    if (resource === 'cpu' || resource === 'nvidia_com_gpu') usage[resource] = Number(item.value[1]);
  }
  return usage;
}

/** OSPool use of NRP contributions over the past day, week and month. */
export async function getUsageTotals(): Promise<UsageTotals> {
  const [day, week, month] = await Promise.all(
    [1, 7, 30].map((days) => orNull(retryOnce(() => getNrpUsage(days, OSPOOL_NAMESPACES))))
  );
  return { day, week, month };
}

/** Past-year NRP use of the LIGO and IceCube OSG namespaces. */
export async function getOrgUsage(): Promise<OrgUsage> {
  const [ligo, icecube] = await Promise.all(
    ['ligo', 'icecube'].map((org) => orNull(retryOnce(() => getNrpUsage(365, `"osg-${org}"`))))
  );
  return { ligo, icecube };
}

const BYTE_UNITS = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

/** `1234567` → `"1 MB"`, in powers of 1000 rounded to a whole number. */
export function formatBytes(bytes: number): string {
  if (!bytes) return '0 Bytes';
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1000)), BYTE_UNITS.length - 1);
  return `${(bytes / 1000 ** i).toFixed(0)} ${BYTE_UNITS[i]}`;
}

/** Whole-number count with thousands separators, or `N/A` when missing. */
export function formatCount(value: number | undefined | null): string {
  return value || value === 0 ? Math.floor(value).toLocaleString('en-US') : 'N/A';
}
