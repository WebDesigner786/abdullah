/** Site-wide SEO content: canonical URL, per-page metadata, services, FAQ, education. */

export const SITE_URL = 'https://www.m-abdullah.me';
export const SITE_NAME = 'Muhammad Abdullah';
export const DEFAULT_OG_IMAGE = '/og-image.jpg';
export const CV_URL = '/muhammad-abdullah-cv.pdf';
/** Longer, story-first version for startups and founders. */
export const BUILDER_CV_URL = '/muhammad-abdullah-cv-builder.pdf';
export const PORTRAIT_URL = '/muhammad-abdullah.jpg';

export const PERSON = {
  name: 'Muhammad Abdullah',
  alternateName: ['M. Abdullah', 'WebDesigner786', 'itxmeabdullah'],
  jobTitle: 'Full-Stack Developer & AI Product Builder',
  email: 'webmasterskp338@gmail.com',
  locality: 'Islamabad',
  region: 'Islamabad Capital Territory',
  country: 'PK',
  sameAs: [
    'https://github.com/WebDesigner786',
    'https://github.com/itxmeabdullah',
    'https://www.linkedin.com/in/muhammad-abdullah-97020624b/',
    'https://x.com/WebDesigners786',
    'https://www.upwork.com/freelancers/~0188c429d840a690e2',
    'https://www.fiverr.com/webdesigners786',
    'https://www.facebook.com/abdullahskp786',
    'https://www.facebook.com/profile.php?id=61597095298737',
  ],
  knowsAbout: [
    'Full-stack web development',
    'React',
    'Next.js',
    'TypeScript',
    'Supabase',
    'Firebase',
    'Retrieval-augmented generation (RAG)',
    'Large language model integration',
    'Google Gemini API',
    'Webhooks and REST APIs',
    'SaaS product development',
    'C++',
    'Python',
  ],
};

export interface PageMeta {
  path: string;
  /** Full <title>, under 60 characters. */
  title: string;
  /** Under 155 characters. */
  description: string;
  ogImage?: string;
}

export const PAGES: Record<'home' | 'about' | 'services' | 'projects' | 'contact' | 'cv' | 'recoverySheet' | 'privacy' | 'terms', PageMeta> = {
  recoverySheet: {
    path: '/recovery-sheet',
    ogImage: '/images/og/recovery-sheet.jpg',
    title: 'Free Recovery Sheet for Distributors (Excel) | Udhaar List',
    description:
      'Free daily recovery sheet for distributors in Pakistan: udhaar by shop, by age and by salesman. Make it online and print it, or download the Excel file.',
  },
  home: {
    path: '/',
    title: 'Muhammad Abdullah | Full-Stack Developer, Islamabad',
    description:
      'Muhammad Abdullah is a full-stack developer and AI product builder studying CS at NUST SEECS, Islamabad. See his live work and hire him.',
  },
  about: {
    path: '/about',
    ogImage: '/images/og/about.jpg',
    title: 'About Muhammad Abdullah | NUST SEECS CS Student',
    description:
      'The story of Muhammad Abdullah: coding since 7th grade, 93% in ICS, NUST merit 541, and now shipping full-stack and AI products from Islamabad.',
  },
  services: {
    path: '/services',
    ogImage: '/images/og/services.jpg',
    title: 'Web & AI Development Services | Muhammad Abdullah',
    description:
      'Hire Muhammad Abdullah for full-stack web apps, MVPs, AI features (Gemini, RAG) and automation. Based in Islamabad, open to remote projects worldwide.',
  },
  projects: {
    path: '/projects',
    ogImage: '/images/og/projects.jpg',
    title: 'Projects | Muhammad Abdullah, Full-Stack Developer',
    description:
      'SaaS, AI and full-stack projects by Muhammad Abdullah: Baqaya, Ab Hogi Parhai, SignalMend and more. Each case study says where the project stands.',
  },
  cv: {
    path: '/cv',
    ogImage: '/images/og/cv.jpg',
    title: 'Muhammad Abdullah CV | Full-Stack Developer, NUST',
    description:
      'CV of Muhammad Abdullah: BS Computer Science at NUST SEECS, full-stack and AI projects, skills, hackathons and education. Read online or download the PDF.',
  },
  contact: {
    path: '/contact',
    ogImage: '/images/og/contact.jpg',
    title: 'Contact Muhammad Abdullah | Hire a Full-Stack Dev',
    description:
      'Email Muhammad Abdullah about freelance projects, internships or hackathon teams. Based in Islamabad, Pakistan, and open to remote work worldwide.',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy policy | Muhammad Abdullah',
    description: 'Privacy policy for m-abdullah.me and the Learning Crafts Uploader app (YouTube Data API).',
  },
  terms: {
    path: '/terms',
    title: 'Terms of service | Muhammad Abdullah',
    description: 'Terms of service for m-abdullah.me and the Learning Crafts Uploader app.',
  },
};

export const SERVICES = [
  {
    slug: 'websites-and-landing-pages',
    title: 'Business websites and booking pages',
    summary:
      'A fast, mobile-friendly page that shows your services and lets customers contact or book you on WhatsApp. One-page website from $80.',
    proof: [],
    sample: {
      label: 'Sample booking page (a made-up dental clinic, not a client)',
      url: 'https://shiny-alfajores-08006e.netlify.app',
    },
  },
  {
    slug: 'fix-and-finish',
    title: 'Fix and finish your app',
    summary:
      'Built it with an AI tool or left it half done? I check login, database access rules and exposed keys, fix the problems and put it online. App fix from $80 (up to 3 bugs).',
    proof: [],
  },
  {
    slug: 'full-stack-web-apps',
    title: 'Web apps and MVPs',
    summary:
      'From idea to a deployed product: authentication, database, dashboards and payments, built with Next.js or React, Supabase or Firebase, and shipped on Vercel or Netlify.',
    proof: ['baqaya', 'signalmend'],
  },
  {
    slug: 'ai-features',
    title: 'AI features and assistants',
    summary: 'A chatbot or assistant that answers from your own documents, with sources. One small AI feature (summarise, classify or draft replies) from $90.',
    proof: ['ab-hogi-parhai'],
  },
  {
    slug: 'automation',
    title: 'Automation & integrations',
    summary:
      'Webhooks, Slack alerts, GitHub Actions and Google Sheets workflows that remove repetitive work and connect the tools a team already uses.',
    proof: ['signalmend'],
  },
];

export const PROCESS = [
  { title: 'Talk', detail: 'A short call or message thread to understand the problem, the users and the deadline.' },
  { title: 'Scope', detail: 'A clear, written plan: what gets built first, what waits, and how we will know it works.' },
  { title: 'Build in the open', detail: 'Regular preview links, so you see real progress instead of status updates.' },
  { title: 'Launch & hand over', detail: 'Deployment, a README and a walkthrough, so you can run it without me.' },
];

export const FAQS = [
  {
    question: 'Who is Muhammad Abdullah?',
    answer:
      'Muhammad Abdullah is a full-stack developer and AI product builder from Pakistan, studying BS Computer Science at NUST SEECS in Islamabad. He builds web apps, SaaS products and AI tools such as Ab Hogi Parhai and SignalMend (live) and Baqaya (in development).',
  },
  {
    question: 'Is Muhammad Abdullah available for freelance work or internships?',
    answer:
      'Yes. He is open to freelance projects, internships and hackathon teams. The fastest way to reach him is email: webmasterskp338@gmail.com.',
  },
  {
    question: 'What technologies does he work with?',
    answer:
      'Mostly TypeScript and JavaScript with React, Next.js and Tailwind CSS on the front end; Supabase (PostgreSQL), Firebase, Redis and REST APIs on the back end; and the Google Gemini API for AI features. He also writes C++, Python, PHP and SQL.',
  },
  {
    question: 'Can he add AI features to an existing product?',
    answer:
      'Yes. He has shipped Gemini-based features including document Q&A with page-level citations (retrieval-augmented generation), OCR of scanned PDFs and receipts, structured AI scoring and multilingual chat assistants in English, Urdu and Roman Urdu.',
  },
  {
    question: 'Is he available for projects outside Pakistan?',
    answer:
      'Yes. He is based in Islamabad, is open to remote work in any time zone, and communicates in English or Urdu.',
  },
  {
    question: 'How much does a website or web app cost?',
    answer:
      'Starting prices in US dollars: a one-page website from $80, fixes to an existing React or Next.js app from $80 (up to 3 bugs) and one small AI feature from $90. The final price depends on the scope. Send a short description of what you need and your timeline, and he will reply with a clear plan and a quote.',
  },
];

export const EDUCATION = [
  {
    school: 'National University of Sciences and Technology (NUST), SEECS',
    place: 'Islamabad',
    credential: 'BS Computer Science',
    period: 'Sep 2026 – Jun 2030 (expected)',
    details: [
      'Admitted on NUST merit position 541; raised the NUST Entry Test score from 120 to 146/200 across three attempts.',
      'Also admitted to BSCS at FAST-NU Islamabad.',
      'Coursework: Fundamentals of Programming (C++), Discrete Structures, Calculus & Analytical Geometry, Applications of ICT, Quantitative Reasoning.',
    ],
  },
  {
    school: 'Government College Civil Lines',
    place: 'Sheikhupura',
    credential: 'Intermediate in Computer Science (ICS), BISE Lahore',
    period: '2024 – 2026',
    details: ['1116 / 1200 (93%).'],
  },
  {
    school: 'Muslim Model High School',
    place: 'Sheikhupura',
    credential: 'Matriculation (Science)',
    period: 'Completed 2024',
    details: ['Started teaching himself web development in 7th grade.'],
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'AICON’26 Build With AI hackathon',
    org: 'NUST SEECS',
    date: 'Oct 2026',
    detail: 'Co-built and live-demoed FinDost AI with Team SynapseX.',
    link: '/projects/findost-ai',
  },
  {
    title: 'Build with Fastn hackathon',
    org: 'MLSA Islamabad at NUST SEECS',
    date: 'Sep 2026',
    detail:
      'Two-day sprint: published an automated incident response and war-room engine connecting Fastn.ai, Slack and Google Sheets.',
  },
  {
    title: 'TABA Youth Chapter, NUST',
    org: 'Presidential Wing (Web & IT)',
    date: 'Sep 2026',
    detail: 'Shortlisted for interview for a directorate / executive role.',
  },
  {
    title: 'Training programmes',
    org: 'PACI · Honhaar Jawan · NVTTI & NITSEP',
    date: '',
    detail: 'Enrolled in the Punjab AI & Cybersecurity Initiative and national technical training programmes.',
  },
];

/** Skills exactly as listed on the CV PDF. */
export const CV_SKILLS = [
  { label: 'Languages', items: 'TypeScript, JavaScript, C++, Python, PHP, SQL, HTML5, CSS3' },
  { label: 'Frontend', items: 'React, Next.js, Tailwind CSS, Vite, WordPress' },
  {
    label: 'Backend & data',
    items: 'Supabase (PostgreSQL, Auth, RLS, pgvector), Firebase (Auth, Firestore), Redis, MySQL, REST APIs, webhooks',
  },
  { label: 'AI', items: 'Gemini API (structured output, Vision OCR), RAG pipelines, LLM integration, Fastn.ai' },
  {
    label: 'Tooling',
    items: 'Git/GitHub, GitHub Actions, Vercel, Netlify, Slack API, DNS (Namecheap, Zoho), Vitest',
  },
];

export const CV_SUMMARY =
  'Computer science undergraduate at NUST SEECS who has been building for the web since 7th grade. Ships full-stack and AI products end to end, from database design to deployment: an AI study workspace with retrieval-augmented generation (in development), a webhook incident platform and a hackathon fintech MVP (both live), and a credit-recovery desk in development. Works mainly in TypeScript, React, Next.js, Supabase and the Gemini API.';

/** Freelance marketplaces, shown as "Hire me on" links (contact page, footer, CV). */
export const FREELANCE_PROFILES = [
  { name: 'Upwork', url: 'https://www.upwork.com/freelancers/~0188c429d840a690e2' },
  { name: 'Fiverr', url: 'https://www.fiverr.com/webdesigners786' },
] as const;

/** Profiles listed on the CV: professional ones only (no personal social media). */
export const isProfessionalProfile = (url: string) => !/facebook\.com/i.test(url);
