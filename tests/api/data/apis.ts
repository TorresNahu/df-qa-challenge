/**
 * APIs published in the DEV Swagger dropdown (/swagger/index.html), one entry per definition.
 * Drives the GetVersion health checks in tests/api/health.spec.ts.
 * Paths are relative to BASE_API_URL; no hosts here.
 */

export interface KnownIssue {
  /** Finding id in docs/findings.md, e.g. 'F-01'. */
  findingId: string;
  /** Short description of the known bug. */
  summary: string;
}

export interface ApiDefinition {
  /** Name as shown in the Swagger dropdown. */
  name: string;
  /** GetVersion endpoint path. */
  versionPath: string;
  /** Extra request headers (CORE selects its version with X-Api-Version). */
  headers?: Record<string, string>;
  /** Extra tags on top of the shared health tags. */
  tags?: string[];
  /** Known bug: the test is skipped with test.fixme() and points to the finding. */
  knownIssue?: KnownIssue;
}

export const apis: ApiDefinition[] = [
  { name: 'CORE API - v3', versionPath: '/core/Info/GetVersion', headers: { 'X-Api-Version': '3' } },
  { name: 'CORE API - v1', versionPath: '/core/Info/GetVersion', headers: { 'X-Api-Version': '1' } },
  { name: 'ETKT API - v1', versionPath: '/etkt/Info/GetVersion' },
  { name: 'COS API - v1', versionPath: '/cos/Info/GetVersion' },
  { name: 'AUTH API - v1', versionPath: '/auth/Info/GetVersion' },
  { name: 'Invoicing API - v1', versionPath: '/invoicing/Info/GetVersion' },
  {
    name: 'Reports API - v1',
    versionPath: '/reports/Info/GetVersion',
    tags: ['@reports'],
    knownIssue: {
      findingId: 'F-01',
      summary: 'Reports API returns 500 (reports-api:8080 connection refused)',
    },
  },
  { name: 'Plant Dashboard API - v1', versionPath: '/plant-dashboard/Info/GetVersion' },
  { name: 'Daily Plant Report API - v1', versionPath: '/daily-plant-report/Info/GetVersion' },
];
