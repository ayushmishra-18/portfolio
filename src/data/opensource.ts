export type PrStatus = 'merged' | 'open' | 'approved';

export type OrgName = 'Open Food Facts' | 'Oppia' | 'conda';

export type PullRequest = {
  org: string;
  orgLabel: OrgName;
  repo: string;
  number: number;
  headline: string;
  date: string;
  status: PrStatus;
  url: string;
};

export const ORG_FILTERS: Array<'All' | OrgName> = [
  'All',
  'Open Food Facts',
  'Oppia',
  'conda',
];

export const allPullRequestsUrl =
  'https://github.com/pulls?q=author:ayushmishra-18+is:pr';

export const pullRequests: PullRequest[] = [
  {
    org: 'openfoodfacts',
    orgLabel: 'Open Food Facts',
    repo: 'openfoodfacts-dart',
    number: 1306,
    headline:
      'Added the missing read calls for price tags and receipt items to the Dart client, with models, filters, and paging.',
    date: 'Dec 2026',
    status: 'merged',
    url: 'https://github.com/openfoodfacts/openfoodfacts-dart/pull/1306',
  },
  {
    org: 'oppia',
    orgLabel: 'Oppia',
    repo: 'oppia',
    number: 28101,
    headline:
      'Turned type checking back on for ten Oppia test files and fixed the errors it exposed.',
    date: 'Nov 2026',
    status: 'merged',
    url: 'https://github.com/oppia/oppia/pull/28101',
  },
  {
    org: 'conda',
    orgLabel: 'conda',
    repo: 'conda-pypi',
    number: 586,
    headline:
      'Stopped the conda-pypi tip from appearing when that channel is already enabled.',
    date: 'Nov 2026',
    status: 'merged',
    url: 'https://github.com/conda/conda-pypi/pull/586',
  },
  {
    org: 'openfoodfacts',
    orgLabel: 'Open Food Facts',
    repo: 'smooth-app',
    number: 7955,
    headline:
      'Fixed a product panel that printed its action label twice, once above the button and once on it.',
    date: 'Nov 2026',
    status: 'merged',
    url: 'https://github.com/openfoodfacts/smooth-app/pull/7955',
  },
  {
    org: 'openfoodfacts',
    orgLabel: 'Open Food Facts',
    repo: 'smooth-app',
    number: 7920,
    headline:
      "Fixed the receipt assistant link on a user's own proof, which failed while building its URL.",
    date: 'Nov 2026',
    status: 'merged',
    url: 'https://github.com/openfoodfacts/smooth-app/pull/7920',
  },
];
