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
    repo: 'openfoodfacts-explorer',
    number: 2375,
    headline:
      "Gave the product page's More menu a fallback accessible name, so screen readers stopped announcing a raw translation key.",
    date: 'Dec 2026',
    status: 'merged',
    url: 'https://github.com/openfoodfacts/openfoodfacts-explorer/pull/2375',
  },
  {
    org: 'conda',
    orgLabel: 'conda',
    repo: 'conda',
    number: 17037,
    headline:
      'Fixed explicit wheel URLs in channel subdirectories, which were being read as legacy filenames and failed to match the cached record.',
    date: 'Dec 2026',
    status: 'merged',
    url: 'https://github.com/conda/conda/pull/17037',
  },
  {
    org: 'openfoodfacts',
    orgLabel: 'Open Food Facts',
    repo: 'smooth-app',
    number: 8171,
    headline:
      'Fixed online price cards that showed "Unknown store" and a literal "null," by showing the shop\'s website host and hiding empty locations.',
    date: 'Dec 2026',
    status: 'merged',
    url: 'https://github.com/openfoodfacts/smooth-app/pull/8171',
  },
  {
    org: 'openfoodfacts',
    orgLabel: 'Open Food Facts',
    repo: 'openfoodfacts-explorer',
    number: 2361,
    headline:
      'Fixed the Open Prices link on a barcode card, which pointed at a route that does not exist.',
    date: 'Dec 2026',
    status: 'merged',
    url: 'https://github.com/openfoodfacts/openfoodfacts-explorer/pull/2361',
  },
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
