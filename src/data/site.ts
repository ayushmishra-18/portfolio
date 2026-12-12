export type Project = {
  name: string;
  line: string;
  details: string[];
  stack: string[];
  code?: string;
  demo?: string;
  image?: string;
  panel?: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    name: 'Agro-Connect',
    line: 'An offline-first Android app and a Next.js dashboard that forecast crop prices for farmers.',
    details: [
      'Kotlin and Jetpack Compose client with a Room cache and a WorkManager sync worker, so price data stays readable with no connection.',
      'Supabase for auth and Postgres with row-level security, plus Deno edge functions for the ingest.',
      'Pulls AGMARKNET price data, Open-Meteo weather and BigDataCloud geocoding, and charts the forecast with Recharts on the web side.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Next.js', 'Supabase', 'PostgreSQL'],
    code: 'https://github.com/ayushmishra-18/Agro-Connect',
    panel: [
      { label: 'client', value: 'Kotlin · Compose · Room' },
      { label: 'sync', value: 'WorkManager' },
      { label: 'data', value: 'Supabase · Postgres · RLS' },
      { label: 'sources', value: 'AGMARKNET · Open-Meteo' },
      { label: 'dashboard', value: 'Next.js · Recharts' },
    ],
  },
  {
    name: 'Umbriel Keybind Overlay',
    line: 'A searchable shortcut popup for the Umbriel Wayland compositor, so you stop digging through TOML to remember a binding.',
    details: [
      'Python and GTK3 popup that parses the compositor config, following nested include files and binding merges.',
      'Searches key chords, actions, categories and submaps, and puts the active submap first.',
      'Checks the target compositor process and IPC endpoint before running a binding, with a blocklist for session and capture actions.',
    ],
    stack: ['Python', 'GTK3', 'Wayland', 'MIT'],
    code: 'https://github.com/ayushmishra-18/umbriel-keybind-overlay',
    demo: 'https://github.com/ayushmishra-18/umbriel-keybind-overlay/blob/main/demo/demo.gif',
    image: '/shots/umbriel.png',
  },
  {
    name: 'HawkLink Tactical',
    line: 'An offline-first command and control app for teams working with no network and no cloud.',
    details: [
      'Flutter client for Android and Windows over a star topology, with no external server in the path.',
      'Mutual TLS with an RSA-4096 root CA, AES-256-GCM for payloads and ECDH P-256 for key exchange.',
      'RSA-2048 signatures on high-risk commands such as a remote wipe.',
    ],
    stack: ['Flutter', 'Dart', 'mTLS', 'AES-256-GCM'],
    code: 'https://github.com/ayushmishra-18/HawkLink-Tactical',
    image: '/shots/hawklink.png',
  },
];

export const also = {
  title: 'Supply-chain and ERP backend',
  line: 'Schema, API and the flows behind them. The team finished the hackathon as a national finalist.',
  panel: [
    { label: 'stack', value: 'FastAPI · PostgreSQL' },
    { label: 'built at', value: 'Odoo Hackathon 2026' },
  ],
};

export type PullRequest = {
  org: string;
  repo: string;
  number: number;
  headline: string;
  date: string;
};

export const pullRequests: PullRequest[] = [
  {
    org: 'openfoodfacts',
    repo: 'openfoodfacts-dart',
    number: 1306,
    headline: 'Added the missing read calls for price tags and receipt items to the Dart client, with models, filters and paging.',
    date: 'Dec 2026',
  },
  {
    org: 'oppia',
    repo: 'oppia',
    number: 28101,
    headline: 'Turned type checking back on for ten Oppia test files and fixed the errors it exposed.',
    date: 'Nov 2026',
  },
  {
    org: 'conda',
    repo: 'conda-pypi',
    number: 586,
    headline: 'Stopped the conda-pypi tip from appearing when that channel is already enabled.',
    date: 'Nov 2026',
  },
  {
    org: 'openfoodfacts',
    repo: 'smooth-app',
    number: 7955,
    headline: 'Fixed a product panel that printed its action label twice, once above the button and once on it.',
    date: 'Nov 2026',
  },
  {
    org: 'openfoodfacts',
    repo: 'smooth-app',
    number: 7920,
    headline: 'Fixed the receipt assistant link on a user\'s own proof, which failed while building its URL.',
    date: 'Nov 2026',
  },
];

export const stack = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'Kotlin', 'Dart', 'C++', 'SQL'] },
  { group: 'Backend and data', items: ['FastAPI', 'PostgreSQL', 'Supabase', 'Next.js', 'REST APIs', 'Docker'] },
  { group: 'Mobile and desktop', items: ['Jetpack Compose', 'Flutter', 'GTK3 (PyGObject)', 'Linux · Wayland'] },
];

export const now = [
  'Contributing to Open Food Facts (Smooth App, Explorer, the Dart SDK), Oppia and conda.',
  'Putting together a GSoC 2027 proposal.',
  'Maintaining umbriel-keybind-overlay, a shortcut overlay for the Umbriel Wayland compositor.',
];
