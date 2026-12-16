export type SocialLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type NowSegment = {
  text: string;
  href?: string;
};

export type StackGroup = {
  group: string;
  items: string[];
};

export const siteConfig = {
  name: 'Ayush Mishra',
  monogram: 'AM',
  title: 'Ayush Mishra — Software Engineer',
  siteUrl: 'https://ayushmishra18.vercel.app',
  location: 'Pune, IN',
  availability: 'Open to remote SWE internships · Pune, IN',
  email: '2006ayushmishra@gmail.com',
  resumeUrl: '/resume.pdf',
  heroBio:
    'Open-source contributor to Open Food Facts, Oppia, and conda. Building backend APIs, offline-first mobile apps, and Linux Wayland tooling.',
  metaDescription:
    'Ayush Mishra — Software engineer contributing to Open Food Facts, Oppia, and conda, and building backend systems, offline-first Android/Flutter apps, and Wayland tools.',
  colophon: 'Built with Astro & Tailwind',
  year: 2026,
  socials: {
    github: 'https://github.com/ayushmishra-18',
    linkedin: 'https://www.linkedin.com/in/ayush-18-mishra/',
    x: 'https://x.com/Citomba01',
    codeforces: 'https://codeforces.com/profile/ayush_mishra.exe',
  },
  sameAs: [
    'https://github.com/ayushmishra-18',
    'https://www.linkedin.com/in/ayush-18-mishra/',
    'https://x.com/Citomba01',
    'https://codeforces.com/profile/ayush_mishra.exe',
  ],
  knowsAbout: [
    'Python',
    'TypeScript',
    'Kotlin',
    'Dart',
    'PostgreSQL',
    'FastAPI',
    'Node.js',
    'Express',
    'Prisma',
    'Next.js',
    'SvelteKit',
    'Jetpack Compose',
    'Flutter',
    'Wayland',
    'Linux',
  ],
};

export const heroLinks: SocialLink[] = [
  { label: 'GitHub', href: siteConfig.socials.github, external: true },
  { label: 'Resume', href: siteConfig.resumeUrl, external: true },
  { label: 'LinkedIn', href: siteConfig.socials.linkedin, external: true },
  { label: 'X', href: siteConfig.socials.x, external: true },
  ...(siteConfig.socials.codeforces
    ? [{ label: 'Codeforces', href: siteConfig.socials.codeforces, external: true }]
    : []),
];

export const nowUpdated = 'December 2026';

export const nowItems: NowSegment[][] = [
  [
    { text: 'Contributing to Open Food Facts (' },
    { text: 'Smooth App', href: 'https://github.com/openfoodfacts/smooth-app' },
    { text: ', ' },
    { text: 'Explorer', href: 'https://github.com/openfoodfacts/openfoodfacts-explorer' },
    { text: ', ' },
    { text: 'openfoodfacts-dart', href: 'https://github.com/openfoodfacts/openfoodfacts-dart' },
    { text: '), ' },
    { text: 'Oppia', href: 'https://github.com/oppia/oppia' },
    { text: ', and ' },
    { text: 'conda', href: 'https://github.com/conda/conda-pypi' },
    { text: '.' },
  ],
  [{ text: 'Putting together a GSoC 2027 proposal.' }],
  [
    { text: 'Maintaining ' },
    { text: 'umbriel-keybind-overlay', href: 'https://github.com/ayushmishra-18/umbriel-keybind-overlay' },
    { text: ', a searchable shortcut overlay for the Umbriel Wayland compositor.' },
  ],
];

export const stack: StackGroup[] = [
  {
    group: 'Languages',
    items: ['Python', 'TypeScript', 'Kotlin', 'Dart', 'C++', 'SQL'],
  },
  {
    group: 'Backend & data',
    items: ['Node.js · Express', 'FastAPI', 'PostgreSQL', 'Prisma', 'Supabase', 'Next.js', 'SvelteKit', 'REST APIs', 'Docker'],
  },
  {
    group: 'Mobile & systems',
    items: ['Jetpack Compose', 'Flutter', 'GTK3 (PyGObject)', 'Linux · Wayland'],
  },
];

export const education = {
  degree: 'B.Tech Computer Engineering',
  school: 'Army Institute of Technology, Pune',
  period: 'Second year',
  focus: 'Coursework & focus: data structures, relational databases, operating systems, computer networks.',
};
