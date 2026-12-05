import { 
  GitHubRepository,
  TimelineMilestone, 
  SkillCategory, 
  MindsetPrinciple, 
  FutureVisionStage, 
  SocialLink 
} from '../types/portfolio';

export const GITHUB_USERNAME = 'WebDesigner786';

export const REPOSITORY_WEBSITE_OVERRIDES: Record<string, string> = {
  'ab-hogi-parhai': 'https://ab-hogi-parhai.netlify.app/',
};

/**
 * Repositories shown first, in this order. The first entry becomes the large
 * featured card. Names are matched case-insensitively; missing names are skipped.
 */
export const FEATURED_REPOSITORIES = [
  'ab-hogi-parhai',
  'wasooli',
  'signalmend',
  'findost-ai',
  'hooklabs-ai',
  'nust-concordia-app',
];

/** Display names for repositories whose slug doesn't read well as a title. */
export const REPOSITORY_DISPLAY_NAMES: Record<string, string> = {
  'ab-hogi-parhai': 'Ab Hogi Parhai',
  wasooli: 'Wasooli',
  signalmend: 'SignalMend',
  'findost-ai': 'FinDost AI',
  'hooklabs-ai': 'HookLabs AI',
  'nust-concordia-app': 'NUST Concordia',
  'WebDesigner786.github.io': 'WebDesigner786.github.io',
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

/** Repositories that should never appear in the portfolio (tests, profile config). */
export const HIDDEN_REPOSITORIES = ['autopilot-live-test', 'WebDesigner786'];

const THROWAWAY_DESCRIPTION_PATTERN = /\b(throwaway|temporary test|test repo(sitory)?)\b/i;

const isListedRepository = (repository: GitHubRepository): boolean => {
  const name = repository.name.toLowerCase();
  if (repository.fork) return false;
  if (HIDDEN_REPOSITORIES.some((hidden) => hidden.toLowerCase() === name)) return false;
  if (repository.description && THROWAWAY_DESCRIPTION_PATTERN.test(repository.description)) {
    return false;
  }
  return true;
};

const getTimestamp = (value: string | null): number => {
  const time = value ? Date.parse(value) : NaN;
  return Number.isNaN(time) ? 0 : time;
};

/**
 * Filters out non-portfolio repositories and orders the rest: featured
 * repositories first, then ones with a website, then by most recent push.
 */
export const curateRepositories = (repositories: GitHubRepository[]): GitHubRepository[] => {
  const featuredOrder = FEATURED_REPOSITORIES.map((name) => name.toLowerCase());
  const rank = (repository: GitHubRepository): number => {
    const featuredIndex = featuredOrder.indexOf(repository.name.toLowerCase());
    if (featuredIndex !== -1) return featuredIndex;
    const hasWebsite =
      Boolean(repository.homepage) || Boolean(REPOSITORY_WEBSITE_OVERRIDES[repository.name]);
    return featuredOrder.length + (hasWebsite ? 0 : 1);
  };

  return repositories
    .filter(isListedRepository)
    .sort(
      (a, b) =>
        rank(a) - rank(b) ||
        Number(a.archived) - Number(b.archived) ||
        getTimestamp(b.pushed_at) - getTimestamp(a.pushed_at),
    );
};

export const fetchGitHubRepositories = async (
  signal?: AbortSignal,
): Promise<GitHubRepository[]> => {
  const repositories: GitHubRepository[] = [];
  let page = 1;

  while (true) {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&page=${page}&sort=created&direction=desc`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
        },
        signal,
      },
    );

    if (!response.ok) {
      if (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0') {
        throw new Error('GitHub is temporarily limiting repository requests. Please try again later.');
      }

      throw new Error(`GitHub could not load repositories (HTTP ${response.status}). Please try again.`);
    }

    const pageRepositories: GitHubRepository[] = await response.json();
    if (!Array.isArray(pageRepositories)) {
      throw new Error('GitHub returned an unexpected response. Please try again.');
    }
    repositories.push(...pageRepositories);

    if (pageRepositories.length < 100) {
      return curateRepositories(repositories);
    }

    page += 1;
  }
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
    title: 'Spark of Curiosity & Foundations',
    subtitle: 'Stepping into Computer Science',
    description: 'Decided to move from a passive consumer of technology to an active builder. Started dedicating intentional hours every day to learning programming fundamentals, computational thinking, and software architecture basics.',
    badge: 'Foundations',
    icon: 'Terminal',
    status: 'completed',
    highlights: [
      'Discovered passion for building software from scratch.',
      'Studied core programming logic, web basics, and software tools.',
      'Committed to a multi-year discipline of consistent deep learning.'
    ]
  },
  {
    year: '2025',
    title: 'Web Engineering & Development Acceleration',
    subtitle: 'Deepening Programming Skills',
    description: 'Sharpened technical capability across modern web development, frontend frameworks, responsive user interfaces, and backend integration. Began testing real ideas in code.',
    badge: 'Skill Building',
    icon: 'Layers',
    status: 'completed',
    highlights: [
      'Built proficiency in modern JavaScript, React, Tailwind CSS, and Node.js.',
      'Explored API integrations, state management, and modern component design.',
      'Adopted software engineering best practices: git version control, clean modular code, and responsiveness.'
    ]
  },
  {
    year: '2026',
    title: 'Joining NUST SEECS & Academic Immersion',
    subtitle: 'BS Computer Science at Pakistan’s Premier Tech Institute',
    description: 'Commenced the prestigious BSCS degree program at the School of Electrical Engineering and Computer Science (SEECS) at NUST. Immersing in rigorous computer science theory, algorithms, and collaborative engineering.',
    badge: 'Current Chapter',
    icon: 'GraduationCap',
    status: 'current',
    highlights: [
      'Admitted to BSCS at NUST SEECS (Islamabad, Pakistan).',
      'Focusing on high academic rigor alongside hands-on product experimentation.',
      'Connecting with ambitious peers, mentors, and the university research ecosystem.'
    ]
  },
  {
    year: '2026+',
    title: 'AI Experiments & First SaaS Prototypes',
    subtitle: 'Building Products in Public',
    description: 'Launched "Ab Hogi Parhai" as an early AI student productivity project. Actively experimenting with generative AI workflows, SaaS monetization architectures, and solving problems experienced by peers.',
    badge: 'Active Iteration',
    icon: 'Cpu',
    status: 'current',
    highlights: [
      'Shipped live prototype of Ab Hogi Parhai (ab-hogi-parhai.netlify.app).',
      'Iterating on real student feedback and AI workflow prompt engineering.',
      'Balancing university coursework with daily shipping momentum.'
    ]
  },
  {
    year: 'Future',
    title: 'Exceptional Engineer & Scalable SaaS Founder',
    subtitle: 'Long-Term Vision',
    description: 'Long-term ambition to become an exceptional software engineer, architecting resilient, high-scale digital platforms and founding successful SaaS companies that achieve global reach and financial independence.',
    badge: 'North Star',
    icon: 'Rocket',
    status: 'upcoming',
    highlights: [
      'Master high-level system design, distributed systems, and modern AI engineering.',
      'Build and scale revenue-generating software products that solve critical problems.',
      'Turn relentless discipline and early experiments into an enduring technology venture.'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming & Software',
    description: 'Core languages and runtime platforms used to write logic and implement software systems.',
    icon: 'Code2',
    skills: [
      { name: 'Python', levelDescription: 'Scripting, AI prototyping, data manipulation', highlight: true, tag: 'Core' },
      { name: 'JavaScript (ES6+)', levelDescription: 'Modern frontend & backend asynchronous programming', highlight: true, tag: 'Core' },
      { name: 'React.js', levelDescription: 'Component architecture, hooks, state management', highlight: true, tag: 'Primary' },
      { name: 'Node.js', levelDescription: 'Server-side execution, RESTful APIs, CLI tools', highlight: false, tag: 'Backend' },
      { name: 'HTML5', levelDescription: 'Semantic structure, accessibility, clean DOM trees', highlight: false },
      { name: 'CSS3', levelDescription: 'Modern layouts, flexbox, grid, animations', highlight: false },
    ]
  },
  {
    title: 'Web & Interface Engineering',
    description: 'Techniques and frameworks to create responsive, high-performance, and accessible web experiences.',
    icon: 'Layout',
    skills: [
      { name: 'Responsive Web Dev', levelDescription: 'Mobile-first fluid layouts across all device viewports', highlight: true, tag: 'Proficient' },
      { name: 'UI / UX Design', levelDescription: 'Visual hierarchy, typography, dark-first aesthetics', highlight: true, tag: 'Proficient' },
      { name: 'Frontend Architecture', levelDescription: 'Modular components, reusable patterns, clean props', highlight: false },
      { name: 'Backend Integration', levelDescription: 'API consumption, serverless functions, database queries', highlight: false },
      { name: 'RESTful APIs', levelDescription: 'JSON schemas, authentication headers, error handling', highlight: false },
    ]
  },
  {
    title: 'AI, SaaS & Product Thinking',
    description: 'Bridging technical engineering with real user utility, automation, and sustainable product workflows.',
    icon: 'Bot',
    skills: [
      { name: 'Generative AI Integration', levelDescription: 'Prompt engineering, LLM API integration, context structuring', highlight: true, tag: 'High Focus' },
      { name: 'AI-Powered Applications', levelDescription: 'Building student and developer productivity tools', highlight: true, tag: 'Active Building' },
      { name: 'SaaS Foundations', levelDescription: 'Auth models, multi-tenancy concepts, value delivery', highlight: false },
      { name: 'Workflow Automation', levelDescription: 'Scripting repetitive tasks and pipeline optimization', highlight: false },
      { name: 'Product Development', levelDescription: 'Iterative feedback loops, problem definition, rapid prototyping', highlight: false },
    ]
  },
  {
    title: 'Currently Deep-Diving & Learning',
    description: 'Disciplined academic and self-directed curriculum being actively mastered right now.',
    icon: 'BookOpen',
    skills: [
      { name: 'Data Structures & Algorithms', levelDescription: 'Trees, graphs, dynamic programming, algorithmic complexity', highlight: true, tag: 'Academic Rigor' },
      { name: 'Advanced Python', levelDescription: 'OOP principles, generators, async programming, typing', highlight: true, tag: 'Active Study' },
      { name: 'Software Engineering Principles', levelDescription: 'Design patterns, clean code, testing, modularity', highlight: false },
      { name: 'AI / ML Fundamentals', levelDescription: 'Statistical foundations, model evaluation, embeddings', highlight: false },
      { name: 'System Design Basics', levelDescription: 'Caching, horizontal scaling, microservices vs monoliths', highlight: false },
      { name: 'Scalable SaaS Architecture', levelDescription: 'Database indexing, rate limiting, secure payments', highlight: false },
    ]
  }
];

export const MINDSET_PRINCIPLES: MindsetPrinciple[] = [
  {
    id: 1,
    title: 'Learn by Building',
    quote: 'Building beats endlessly consuming tutorials.',
    detail: 'Reading documentation or watching courses gives the illusion of competence. True learning only crystallizes when you encounter a compiler error, debug an edge case, and deploy something real to production.',
    icon: 'Hammer'
  },
  {
    id: 2,
    title: 'Every Project is an Experiment',
    quote: 'Treat each build as a hypothesis testing loop.',
    detail: 'Not every idea needs to become a billion-dollar venture immediately. Viewing projects as low-stakes experiments removes fear of imperfection and accelerates the rate of shipping.',
    icon: 'FlaskConical'
  },
  {
    id: 3,
    title: 'Skills Compound Over Time',
    quote: 'Knowledge compounds like interest; start early and stay relentless.',
    detail: 'An hour of deliberate programming practice every single day outperforms sporadic 10-hour weekend sprints. Over 3 to 5 years, small daily increments yield exponential mastery.',
    icon: 'TrendingUp'
  },
  {
    id: 4,
    title: 'Adaptability in Accelerating Tech',
    quote: 'Tools evolve rapidly; core thinking principles endure.',
    detail: 'AI and software tooling will continue shifting at breakneck speed. The winners are not those wedded to a specific library, but those who can grasp fundamental logic and adapt swiftly.',
    icon: 'Zap'
  },
  {
    id: 5,
    title: 'Micro-Products Become Businesses',
    quote: 'Small, sharp utility products can grow into enduring enterprises.',
    detail: 'Solving one painful, specific problem exceptionally well for a small cohort of users is the most viable path to bootstrapping sustainable SaaS ventures.',
    icon: 'Sparkles'
  },
  {
    id: 6,
    title: 'Failure is Raw Feedback',
    quote: 'Rejection and broken builds are simply data points.',
    detail: 'If a project fails to gain traction or code refactoring gets messy, that is not defeat — it is high-fidelity telemetry revealing exactly what needs improvement next time.',
    icon: 'RefreshCw'
  },
  {
    id: 7,
    title: 'Consistency Outlasts Motivation',
    quote: 'Discipline takes over where initial excitement runs dry.',
    detail: 'Anyone can code when inspired. The builder who separates themselves is the one who sits down and solves problems on ordinary, mundane Tuesdays when motivation is nowhere to be found.',
    icon: 'ShieldCheck'
  },
  {
    id: 8,
    title: 'Build What People Actually Use',
    quote: 'Technology is only as meaningful as the utility it provides.',
    detail: 'Impressive code that collects dust solves nothing. I strive to build software that removes friction, saves hours for students, or simplifies life for end users.',
    icon: 'Users'
  }
];

export const FUTURE_VISION_STAGES: FutureVisionStage[] = [
  {
    phase: 'Phase 1',
    timeframe: '2026',
    title: 'Rigorous Foundations & University Immersion',
    description: 'Establish rock-solid computational theory, mathematical understanding, and programming rigor within the BSCS program at NUST SEECS.',
    focusAreas: ['CS Fundamentals & C/Python', 'Data Structures & Algorithmic Thinking', 'Object-Oriented Design', 'NUST Academic Excellence'],
    mindsetNote: 'Rooting future software architecture in unshakeable fundamentals.'
  },
  {
    phase: 'Phase 2',
    timeframe: '2026 – 2027',
    title: 'Deep Engineering & Advanced Technical Fluency',
    description: 'Elevate from syntax fluency to comprehensive software engineering capability: advanced DSA, systems architecture, and production AI pipelines.',
    focusAreas: ['Advanced DSA Mastery', 'System Design & Distributed Patterns', 'Full-Stack Performance Optimization', 'Production LLM Integration'],
    mindsetNote: 'Transitioning from building prototypes to engineering scalable systems.'
  },
  {
    phase: 'Phase 3',
    timeframe: '2027+',
    title: 'Sophisticated Software Products & Global SaaS',
    description: 'Design, launch, and market increasingly intricate digital products with clean user experience and robust backend architectures.',
    focusAreas: ['Multi-tenant SaaS Platforms', 'AI-Driven Workflow Solutions', 'Automated DevOps & CI/CD', 'Real-world User Acquisition'],
    mindsetNote: 'Shipping software that solves tangible problems for users worldwide.'
  },
  {
    phase: 'Long-Term',
    timeframe: 'The Ultimate Ambition',
    title: 'Exceptional Engineer & Independent SaaS Entrepreneur',
    description: 'Achieve significant technical mastery as an engineer while building sustainable, revenue-generating software businesses that grant financial and creative independence.',
    focusAreas: ['Enterprise-Grade Software Leadership', 'Bootstrapped SaaS Ecosystems', 'Technological Impact & Mentorship', 'Global Digital Ventures'],
    mindsetNote: 'Achieving autonomy through products built with discipline and vision.'
  }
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
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Stack', href: '#stack' },
  { name: 'Contact', href: '#contact' },
];
