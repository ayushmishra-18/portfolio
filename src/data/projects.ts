import type { ImageMetadata } from 'astro';
import umbrielShot from '../assets/shots/umbriel.png';
import hawklinkShot from '../assets/shots/hawklink.png';
import dealflowShot from '../assets/shots/dealflow360.png';

export type ProjectPanelRow = {
  label: string;
  value: string;
};

export type ProjectArchitectureBlock = {
  title: string;
  detail: string;
};

export type Project = {
  slug: string;
  name: string;
  subtitle?: string;
  line: string;
  details: string[];
  stack: string[];
  code: string;
  demo?: string;
  homepageVisual: 'image' | 'spec';
  image?: ImageMetadata;
  imageAlt?: string;
  imageCaption?: string;
  panel?: ProjectPanelRow[];
  caseStudy: {
    role: string;
    context: string;
    problem: string;
    architecture: ProjectArchitectureBlock[];
    tradeoffs: string[];
    outcome: string;
  };
};

export const projects: Project[] = [
  {
    slug: 'agro-connect',
    name: 'Agro-Connect',
    subtitle: 'Offline-first Android client + Next.js agritech dashboard',
    line: 'An offline-first Android app and Next.js dashboard providing 7-day crop price forecasts, localized weather advisories, and marketplace access for rural farmers.',
    details: [
      'Kotlin and Jetpack Compose client backed by a Room SQLite cache (Mandi, Advisory, Prediction, Weather) and a 12-hour WorkManager SyncWorker for 2G/3G reliability.',
      'Supabase PostgreSQL with Row-Level Security (RLS) across marketplace tables (m_listings, m_cart_items, m_orders) and Deno Edge Functions for weather-proxy, sync-market-prices, and predict-prices.',
      'Ingests AGMARKNET crop prices, Open-Meteo WMO weather codes, and BigDataCloud geocoding, paired with OSMDroid mandi mapping and tri-lingual support (English, Hindi, Marathi).',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Next.js', 'Supabase', 'PostgreSQL', 'Room'],
    code: 'https://github.com/ayushmishra-18/Agro-Connect',
    homepageVisual: 'spec',
    panel: [
      { label: 'client', value: 'Kotlin · Compose · Room' },
      { label: 'sync', value: 'WorkManager (12h)' },
      { label: 'backend', value: 'Supabase · Postgres · RLS' },
      { label: 'ingest', value: 'Deno Edge Functions' },
      { label: 'dashboard', value: 'Next.js · Recharts · i18next' },
    ],
    caseStudy: {
      role: 'Mobile, Web & Backend Engineering',
      context: 'Personal full-stack agritech project',
      problem:
        'Rural farmers frequently work on intermittent 2G/3G connections and navigate fragmented market prices, weather risks, and regional languages. Price dashboards fail when treated as online-only SPAs.',
      architecture: [
        {
          title: 'Offline-first Android repository',
          detail:
            'AgroRepository implements a network-first with local fallback read path backed by Room SQLite (AppDatabase) and Ktor Client, while SyncWorker schedules background updates every 12 hours via WorkManager.',
        },
        {
          title: 'Serverless ingestion & advisory pipeline',
          detail:
            'Supabase Deno Edge Functions (sync-market-prices, weather-proxy, predict-prices) normalize AGMARKNET market feeds, BigDataCloud geocoding, and Open-Meteo WMO weather codes into actionable crop advisories.',
        },
        {
          title: 'Scoped persistence & tri-lingual web client',
          detail:
            'PostgreSQL tables (including P2P marketplace listings, carts, and orders) enforce GoTrue identity isolation with Row-Level Security; the Next.js dashboard renders Recharts AreaCharts across English, Hindi, and Marathi via react-i18next.',
        },
      ],
      tradeoffs: [
        'Manual singleton dependency injection via AgroRepository kept Android build complexity low compared to Hilt/Dagger, at the cost of manual wiring as screens grow.',
        'Using OSMDroid with Euclidean market distance avoids proprietary Maps API billing and key quotas, trading turn-by-turn routing precision for zero external map dependencies.',
      ],
      outcome:
        'Delivered end-to-end Android and Next.js clients sharing a single RLS-hardened Postgres schema and offline Room persistence layer.',
    },
  },
  {
    slug: 'umbriel-keybind-overlay',
    name: 'Umbriel Keybind Overlay',
    subtitle: 'Searchable GTK3 shortcut overlay for the Umbriel Wayland compositor',
    line: 'A searchable, keyboard-driven shortcut popup for the Umbriel Wayland compositor, built so users stop digging through nested TOML files to recall bindings.',
    details: [
      'Standalone Python TOML parser (umbriel_keys.py) with recursive include resolution, cycle detection, and table merge semantics verified against Umbriel config_merge fixtures.',
      'GTK3 + gtk-layer-shell popup supporting instant substring search across chords, actions, categories, and active submaps with keyboard navigation and Ctrl+R live reload.',
      'Multi-layer safety gate (verify_safety_gate) checks process-to-config ownership, compositor log WAYLAND_DISPLAY, and IPC socket file descriptors before dispatch, blocking session-* and output-* commands.',
    ],
    stack: ['Python 3.11+', 'GTK3', 'gtk-layer-shell', 'Wayland', 'MIT'],
    code: 'https://github.com/ayushmishra-18/umbriel-keybind-overlay',
    demo: 'https://github.com/ayushmishra-18/umbriel-keybind-overlay/blob/main/demo/demo.gif',
    homepageVisual: 'image',
    image: umbrielShot,
    imageAlt: 'Umbriel Keybind Overlay displaying searchable keyboard shortcuts, submap badges, and non-executable session safeguards',
    imageCaption: 'Umbriel Keybind Overlay running in GTK3 with active submap badges and forbidden-action indicators.',
    caseStudy: {
      role: 'Creator & Maintainer',
      context: 'Open-source Linux / Wayland desktop utility',
      problem:
        'Growing Wayland compositor configs split bindings across included TOML files and modal submaps. Looking up or triggering an infrequent binding meant opening an editor and tracing includes manually.',
      architecture: [
        {
          title: 'GTK-free configuration parser (umbriel_keys.py)',
          detail:
            'Decouples recursive TOML loading, include cycle detection, binding merge rules, and action categorization from GTK3 so parsing can run standalone with --json/--compact CLI flags and headless tests.',
        },
        {
          title: 'Defense-in-depth IPC safety gate',
          detail:
            'Before executing a binding over umbriel msg, verify_safety_gate correlates the compositor PID and config path via /proc, reads the active WAYLAND_DISPLAY from compositor logs, and confirms the IPC socket belongs to an open fd of that process.',
        },
        {
          title: 'Isolated testing & manifest-verified installer',
          detail:
            'Includes 156 unittest methods across 7 suites (141 headless CI tests mocking /proc plus native/live Wayland session tests using a wlr_ptr helper) and SHA-256 manifest-tracked install/uninstall scripts.',
        },
      ],
      tradeoffs: [
        'Literal substring search was chosen over fuzzy matching so chord queries like Mod+S stay predictable and deterministic without false-positive jumps.',
        'The safety gate validates compositor identity rather than sandboxing spawned shell commands, keeping user spawn bindings intact while explicitly marking session-*, config-*, output-*, input-capture-*, and dpms-* actions non-executable.',
      ],
      outcome:
        'Published under MIT with CI running 141 headless tests on every push, a nested compositor quickstart launcher (run-nested.sh), and zero pip runtime dependencies.',
    },
  },
  {
    slug: 'hawklink-tactical',
    name: 'HawkLink Tactical',
    subtitle: 'Offline-first encrypted Command & Control platform',
    line: 'An offline-first command and control system for teams operating over local links with no cloud and no external servers.',
    details: [
      'Two integrated Flutter/Dart applications—a desktop Commander Console and an Android Soldier Uplink—communicating over raw TCP sockets in a star topology.',
      'Zero-trust PKI via PointyCastle and BasicUtils: mutual TLS with an RSA-4096 Root CA, ECDH P-256 key exchange, AES-256-GCM payload encryption, and FlutterSecureStorage key persistence.',
      'RSA-2048 signed remote-wipe command verification alongside ArcGIS/flutter_map tactical mapping, AR compass HUD, acoustic spike detection, and PPG camera bio-telemetry.',
    ],
    stack: ['Flutter', 'Dart', 'mTLS', 'AES-256-GCM', 'ECDH P-256'],
    code: 'https://github.com/ayushmishra-18/HawkLink-Tactical',
    homepageVisual: 'image',
    image: hawklinkShot,
    imageAlt: 'HawkLink Commander Console showing live telemetry waveforms, encrypted comms log, and satellite map markers',
    imageCaption: 'HawkLink Commander Console displaying live node bio-telemetry, AES-256 comms log, and tactical map markers.',
    caseStudy: {
      role: 'Systems & Security Architecture',
      context: 'Prototype C2 platform (Windows / Android)',
      problem:
        'Field coordination tools typically rely on cloud relays and cellular connectivity. In off-grid or local-mesh scenarios, nodes need peer-authenticated, encrypted telemetry without trusting external infrastructure.',
      architecture: [
        {
          title: 'Star topology over pinned mTLS TCP sockets',
          detail:
            'A Dart PKI generator (tools/generate_certs.dart) provisions an RSA-4096 Root CA and derived server/client X.509 certificates. Both Commander Console and Soldier Uplink pin the generated CA instead of trusting OS certificate stores.',
        },
        {
          title: 'Authenticated payloads & signed critical actions',
          detail:
            'Session negotiation pairs ECDH P-256 key exchange with AES-256-GCM authenticated encryption via PointyCastle, while destructive commands such as Remote Wipe require an RSA-2048 signature verified on the client.',
        },
        {
          title: 'Hardware-backed field telemetry',
          detail:
            'Integrates flutter_map + ArcGIS tiles with offline caching, magnetic compass AR bearing overlay, noise_meter acoustic thresholds (>110 dB), and camera PPG heart-rate estimation.',
        },
      ],
      tradeoffs: [
        'A star topology rooted at Commander Console simplifies routing, certificate revocation, and state consistency over direct multi-hop mesh, at the cost of requiring line-of-sight/LAN reachability to the console.',
        'Relying on physical Android sensors (camera, magnetometer, microphone) prevents full hardware emulation, requiring physical devices for field-unit verification.',
      ],
      outcome:
        'Built a working cross-platform prototype spanning desktop console and Android uplink with automated PKI certificate provisioning and full cryptographic transport.',
    },
  },
  {
    slug: 'dealflow360',
    name: 'DealFlow360',
    subtitle: 'Supply-chain & ERP backend · Odoo Hackathon 2026 National Finalist',
    line: 'A self-governing B2B sales operations, discount governance, and multi-warehouse fulfillment ERP platform built for the Odoo Hackathon 2026.',
    details: [
      'TypeScript monorepo (Node.js, Express 4, Prisma ORM 6, PostgreSQL 16 across 41 relational tables) with strict Decimal(14,2) financial precision and immutable audit_log tracking.',
      'Zero-I/O pure algorithmic engines for blended discount risk scoring (0.6 × max + 0.4 × sum), multi-warehouse split allocation with backorder consolidation, and mid-cycle subscription proration.',
      'Dual-surface JWT boundary isolating internal RBAC staff routes (/auth/*) from the customer negotiation portal (/portal/*), plus automated PDFKit/XLSX reporting and Vitest/Playwright tests.',
    ],
    stack: ['TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'React'],
    code: 'https://github.com/amarnotcool/DealFlow360',
    homepageVisual: 'spec',
    image: dealflowShot,
    imageAlt: 'DealFlow360 layered architecture diagram showing dual-surface auth, pure algorithmic core, Prisma ORM, and 41-table PostgreSQL schema',
    imageCaption: 'DealFlow360 layered architecture: dual-surface auth boundary, domain services, zero-I/O algorithmic core, and Prisma/PostgreSQL persistence.',
    panel: [
      { label: 'backend', value: 'Node.js · Express · TS' },
      { label: 'database', value: 'PostgreSQL 16 · Prisma (41 tables)' },
      { label: 'engines', value: 'Risk · Split Allocator · Proration' },
      { label: 'frontend', value: 'React 18 · Vite 6 · Zod' },
      { label: 'built at', value: 'Odoo Hackathon 2026 (Finalist)' },
    ],
    caseStudy: {
      role: 'Backend, Schema & Algorithmic Engines',
      context: 'Odoo National-Level Hackathon 2026 — National Finalist',
      problem:
        'B2B quote-to-order workflows break down between sales discounting, warehouse inventory splits, and recurring subscription billing—forcing manual spreadsheets for margin approvals and mid-cycle credit notes.',
      architecture: [
        {
          title: 'Zero-I/O pure algorithmic core',
          detail:
            'Extracted discount-engine.service.ts (blended score 0.6 × max overage + 0.4 × total overage), split-allocator.ts (minimizing shipments and weighted shipping cost across warehouses), and proration.ts into pure TypeScript functions using integer hundredths with zero Express or Prisma coupling.',
        },
        {
          title: '41-table PostgreSQL schema & immutable audit trail',
          detail:
            'Modeled multi-tier discount ceilings, hybrid one-time/subscription order lines, multi-warehouse stock reservations, backorders, and credit notes in Prisma 6 with Decimal(14,2) monetary columns and an append-only audit_log table.',
        },
        {
          title: 'Dual-surface token isolation & RBAC',
          detail:
            'Separated internal staff endpoints (SALES_REP, SALES_MANAGER, FINANCE, ADMIN via JWT_SECRET) from the customer negotiation portal (PORTAL_TOKEN_SECRET) so internal margin ceilings and risk scores never leak to portal payloads.',
        },
      ],
      tradeoffs: [
        'Keeping core pricing, split, and proration logic as pure in-memory engines required loading line/warehouse snapshots before evaluation, but made deterministic unit testing in Vitest (16 passing core engine tests) immediate without database mocking.',
        'Enforcing separate JWT secrets per surface adds auth middleware duplication, in exchange for preventing cross-surface privilege escalation via tampered portal tokens.',
      ],
      outcome:
        'Finished as a National Finalist at Odoo Hackathon 2026 with a full monorepo (@dealflow360/shared, backend, frontend), 0-error monorepo typecheck, and PDF/XLSX export pipelines.',
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
