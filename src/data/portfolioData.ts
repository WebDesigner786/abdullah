import { 
  GitHubRepository,
  TimelineMilestone,
  SkillCategory,
  SocialLink,
} from '../types/portfolio';

/** Primary GitHub account (profile links). */
export const GITHUB_USERNAME = 'WebDesigner786';

/** Every GitHub account whose public repositories can appear in Projects. */
export const GITHUB_ACCOUNTS = ['WebDesigner786', 'itxmeabdullah'];

/*
 * Which projects appear, and in what order, is decided by /api/repositories
 * (api/_lib/ranking.js): it scores every public repository on deployment
 * health, README, commits, size and activity, and drops low-quality ones.
 * Pins, hidden repositories and deployment overrides live in api/_lib/github.js.
 */

/** Display names for repositories whose slug doesn't read well as a title. */
export const REPOSITORY_DISPLAY_NAMES: Record<string, string> = {
  'ab-hogi-parhai': 'Ab Hogi Parhai',
  wasooli: 'Wasooli',
  signalmend: 'SignalMend',
  'findost-ai': 'FinDost AI',
  'hooklabs-ai': 'HookLabs AI',
  'nust-concordia-app': 'NUST Concordia',
  'social-autopilot': 'Social Autopilot',
  NUST_SEECS_HMS: 'NUST SEECS HMS',
  thesisCraft: 'ThesisCraft',
};

const UPPERCASE_WORDS = new Set(['ai', 'api', 'nust', 'seecs', 'hms', 'ict', 'ui', 'ux', 'saas', 'css', 'html']);

/** Turns a repository slug such as "python-learning-journey" into "Python Learning Journey". */
export const getRepositoryDisplayName = (name: string): string => {
  const override = REPOSITORY_DISPLAY_NAMES[name];
  if (override) return override;
  return name
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => {
      if (UPPERCASE_WORDS.has(word.toLowerCase())) return word.toUpperCase();
      if (/[A-Z]/.test(word.slice(1))) return word; // keep existing camel/Pascal case
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
};

/**
 * Shown only when /api/repositories is unreachable (e.g. `npm run dev` without
 * Vercel Functions, or a GitHub outage). A snapshot of the ranked showcase, so
 * the fallback never surfaces unvetted repositories or unchecked live links.
 * Update it when the ranking changes noticeably.
 */
const FALLBACK_SHOWCASE: { fullName: string; website?: string }[] = [
  { fullName: 'WebDesigner786/wasooli' },
  { fullName: 'WebDesigner786/ab-hogi-parhai', website: 'https://ab-hogi-parhai.netlify.app/' },
  { fullName: 'WebDesigner786/signalmend' },
  { fullName: 'WebDesigner786/hooklabs-ai' },
  { fullName: 'WebDesigner786/social-autopilot' },
];

const filterFallbackRepositories = (repositories: GitHubRepository[]): GitHubRepository[] =>
  FALLBACK_SHOWCASE.flatMap(({ fullName, website }) => {
    const repository = repositories.find(
      (candidate) => candidate.full_name.toLowerCase() === fullName.toLowerCase(),
    );
    return repository ? [{ ...repository, homepage: website ?? repository.homepage }] : [];
  });

const fetchRankedRepositories = async (signal?: AbortSignal): Promise<GitHubRepository[] | null> => {
  try {
    const response = await fetch('/api/repositories', { signal });
    const isJson = (response.headers.get('content-type') ?? '').includes('application/json');
    if (!response.ok || !isJson) return null;
    const result: { repositories?: GitHubRepository[] } = await response.json();
    return Array.isArray(result.repositories) ? result.repositories : null;
  } catch (error) {
    if (signal?.aborted) throw error;
    return null;
  }
};

const fetchAccountRepositories = async (
  account: string,
  signal?: AbortSignal,
): Promise<GitHubRepository[]> => {
  const response = await fetch(
    `https://api.github.com/users/${account}/repos?per_page=100&type=owner&sort=pushed`,
    {
      headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      signal,
    },
  );
  if (!response.ok) {
    if (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0') {
      throw new Error('GitHub is temporarily limiting repository requests. Please try again later.');
    }
    throw new Error(`GitHub could not load repositories (HTTP ${response.status}). Please try again.`);
  }
  type RawRepository = Omit<GitHubRepository, 'owner'> & { owner: { login: string } };
  const repositories: RawRepository[] = await response.json();
  if (!Array.isArray(repositories)) {
    throw new Error('GitHub returned an unexpected response. Please try again.');
  }
  return repositories.map((repository) => ({
    ...repository,
    owner: repository.owner.login,
  }));
};

export const fetchGitHubRepositories = async (
  signal?: AbortSignal,
): Promise<GitHubRepository[]> => {
  const ranked = await fetchRankedRepositories(signal);
  if (ranked) return ranked;

  const results = await Promise.allSettled(
    GITHUB_ACCOUNTS.map((account) => fetchAccountRepositories(account, signal)),
  );
  const repositories = results.flatMap((result) => (result.status === 'fulfilled' ? result.value : []));
  if (repositories.length === 0) {
    const failure = results.find((result) => result.status === 'rejected');
    throw failure?.status === 'rejected' && failure.reason instanceof Error
      ? failure.reason
      : new Error('GitHub repositories could not be loaded.');
  }
  return filterFallbackRepositories(repositories);
};

export const PERSONAL_INFO = {
  name: 'Muhammad Abdullah',
  badge: 'BSCS @ NUST SEECS • Pakistan',
  roles: [
    'BSCS Student at NUST SEECS',
    'Aspiring Software Engineer',
    'AI & SaaS Builder',
    'Future Entrepreneur'
  ],
  headline: 'Building my way into the future of software.',
  subheadline: `I'm Muhammad Abdullah — a BSCS student at NUST SEECS, software engineering learner, and aspiring SaaS builder. I'm turning ideas into products while building the skills to create technology that matters.`,
  missionStatement: `I want to build things rather than merely consume technology. My mission is to master computer science fundamentals, build AI-powered digital products, and engineer solutions that reach and help people globally.`,
  location: 'Islamabad, Pakistan',
  status: 'Building & Learning',
  university: 'National University of Sciences & Technology (NUST)',
  school: 'School of Electrical Engineering and Computer Science (SEECS)',
  degree: 'Bachelor of Science in Computer Science (BSCS)',
  intakeYear: '2026',
  currentYear: 'Currently Pursuing',
};

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2024',
    title: 'Started writing code',
    description: 'Decided to build software instead of only using it. A few hours a day on programming basics, logic and the tools developers actually use.',
    status: 'completed',
  },
  {
    year: '2025',
    title: 'Went deep on the web',
    description: 'JavaScript, React, Node.js and Tailwind. Learned git properly, built responsive interfaces and wired up my first real APIs.',
    status: 'completed',
  },
  {
    year: '2026',
    title: 'Joined NUST SEECS',
    description: 'Started a BS in Computer Science in Islamabad: algorithms, systems and a lot of maths, alongside my own projects.',
    status: 'current',
  },
  {
    year: '2026',
    title: 'Shipped Ab Hogi Parhai',
    description: 'An AI study workspace that answers from your own lecture slides and cites the page. Live, and still improving.',
    status: 'current',
  },
];

export const BELIEFS: { title: string; detail: string }[] = [
  {
    title: 'You learn it when you build it.',
    detail: 'Tutorials feel productive. A compiler error at 2am, an edge case, a deploy that fails: that is where it actually sticks.',
  },
  {
    title: 'Consistency beats motivation.',
    detail: 'An hour every day, including the boring days, adds up to far more than the occasional all-nighter.',
  },
  {
    title: 'Small, sharp tools win.',
    detail: 'Solve one annoying problem really well for a few people before trying to solve everything for everyone.',
  },
  {
    title: 'A broken build is just data.',
    detail: 'When something fails it tells you exactly what to fix next. That is not defeat, it is the job.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Use every day',
    description: 'What most of my projects are built with.',
    skills: [
      { name: 'JavaScript', levelDescription: 'Modern ES features, async code, the browser and Node' },
      { name: 'TypeScript', levelDescription: 'Typed React apps and serverless functions' },
      { name: 'React', levelDescription: 'Components, hooks, state and data fetching' },
      { name: 'Tailwind CSS', levelDescription: 'Responsive, accessible interfaces' },
      { name: 'HTML & CSS', levelDescription: 'Semantic markup, layout, animation' },
      { name: 'Git & GitHub', levelDescription: 'Branches, pull requests, clean history' },
    ],
  },
  {
    title: 'Comfortable with',
    description: 'Used in shipped projects, still getting sharper.',
    skills: [
      { name: 'Node.js', levelDescription: 'Express servers, REST APIs, CLI scripts' },
      { name: 'Python', levelDescription: 'Scripting, prototyping, data wrangling' },
      { name: 'Serverless functions', levelDescription: 'Vercel and Netlify functions, caching, timeouts' },
      { name: 'LLM APIs', levelDescription: 'Gemini integration, prompting, grounding answers in documents' },
      { name: 'REST APIs', levelDescription: 'Designing and consuming JSON APIs, error handling' },
      { name: 'UI / UX', levelDescription: 'Hierarchy, typography, accessibility basics' },
    ],
  },
  {
    title: 'Learning right now',
    description: 'At NUST and on my own time.',
    skills: [
      { name: 'Data structures & algorithms', levelDescription: 'Trees, graphs, dynamic programming, complexity' },
      { name: 'System design', levelDescription: 'Caching, scaling, queues, trade-offs' },
      { name: 'Databases', levelDescription: 'Schema design, SQL, indexing' },
      { name: 'ML fundamentals', levelDescription: 'Statistics, model evaluation, embeddings' },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'GitHub',
    label: 'GitHub Profile',
    url: 'https://github.com/WebDesigner786',
    icon: 'Github',
    handle: '@WebDesigner786',
    actionText: 'Inspect Repositories'
  },
  {
    name: 'LinkedIn',
    label: 'LinkedIn Profile',
    url: 'https://www.linkedin.com/in/muhammad-abdullah-97020624b/',
    icon: 'Linkedin',
    handle: 'Muhammad Abdullah',
    actionText: 'Connect Professionally'
  },
  {
    name: 'X (Twitter)',
    label: 'X Profile',
    url: 'https://x.com/WebDesigners786',
    icon: 'Twitter',
    handle: '@WebDesigners786',
    actionText: 'Follow Journey'
  },
  {
    name: 'Personal Email',
    label: 'Direct Email',
    url: 'mailto:webmasterskp338@gmail.com',
    icon: 'Mail',
    handle: 'webmasterskp338@gmail.com',
    actionText: 'Send Email',
    isCopyable: true,
    valueToCopy: 'webmasterskp338@gmail.com'
  },
  {
    name: 'NUST / SEECS Email',
    label: 'Academic Email',
    url: 'mailto:muhammab.bscs26seecs@seecs.edu.pk',
    icon: 'School',
    handle: 'muhammab.bscs26seecs@seecs.edu.pk',
    actionText: 'Send Academic Query',
    isCopyable: true,
    valueToCopy: 'muhammab.bscs26seecs@seecs.edu.pk'
  },
  {
    name: 'Phone / WhatsApp',
    label: 'Direct Contact',
    url: 'tel:+923105905246',
    icon: 'Phone',
    handle: '+92 310 5905246',
    actionText: 'Call / WhatsApp',
    isCopyable: true,
    valueToCopy: '+923105905246'
  }
];

export const NAVIGATION_LINKS = [
  { name: 'Work', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Stack', href: '#stack' },
  { name: 'Contact', href: '#contact' },
];
