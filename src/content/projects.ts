/**
 * Curated case studies. These are prerendered into /projects/[slug] pages, so
 * every claim here must be verifiable from the live site, the repository
 * README or Abdullah's own CV. No invented metrics.
 */

export interface ProjectCaseStudy {
  slug: string;
  name: string;
  /** One-line value proposition, used as the page subtitle. */
  tagline: string;
  /** Meta description, max ~155 characters. */
  metaDescription: string;
  /** SEO title (the site name is appended), keep under ~45 characters. */
  seoTitle: string;
  date: string; // ISO yyyy-mm
  dateLabel: string;
  status: 'Live' | 'In active development' | 'Hackathon MVP' | 'Course project';
  role: string;
  team?: string;
  liveUrl?: string;
  repoUrl?: string;
  image: string;
  imageAlt: string;
  category: string;
  stack: string[];
  problem: string;
  built: string[];
  decisions: string[];
  outcome: string[];
  featured?: boolean;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'wasooli',
    name: 'Wasooli',
    tagline: 'WhatsApp-first invoicing and payment reminders for Pakistani freelancers.',
    seoTitle: 'Wasooli: WhatsApp Invoice Reminder App',
    metaDescription:
      'Case study: Wasooli, a Next.js and Supabase app that creates PKR invoices and queues polite WhatsApp payment reminders in English, Roman Urdu and Urdu.',
    date: '2026-11',
    dateLabel: 'Nov 2026',
    status: 'Live',
    role: 'Solo: product, design, full-stack development, deployment',
    liveUrl: 'https://wasooli-gold.vercel.app/',
    repoUrl: 'https://github.com/WebDesigner786/wasooli',
    image: '/images/projects/wasooli-invoice-reminders-app.webp',
    imageAlt: 'Wasooli landing page: stop chasing late payments on WhatsApp',
    category: 'B2B SaaS · Fintech',
    stack: ['Next.js 15', 'TypeScript', 'Supabase (PostgreSQL, Auth, Storage)', 'Tailwind CSS', 'Zod', 'Vitest', 'Vercel'],
    problem:
      'Freelancers, consultants and micro-agencies in Pakistan lose hours chasing late payments. Invoices live in chats and notes, and reminding a client feels awkward, so money stays unpaid for weeks.',
    built: [
      'PKR invoices in about a minute, shared through a clean public link with Raast QR, IBAN, JazzCash and EasyPaisa details.',
      'Scheduled reminder sequences in English, Roman Urdu or Urdu, queued for one-tap sending from your own WhatsApp.',
      'Multi-workspace accounts with Supabase Auth, row-level security on every table and private storage served through short-lived signed URLs.',
      'Mobile-first PWA interface with 44px touch targets at 360px widths, plus an admin area and manual-receipt billing.',
    ],
    decisions: [
      'Assisted sending by default (wa.me one-tap links) instead of automated WhatsApp messages, so users keep control and avoid API costs and spam risk.',
      'Timestamps stored in UTC but due dates and reminder schedules computed in Asia/Karachi time; amounts stored as exact numeric PKR values.',
      'Database migrations are immutable once applied; every schema change ships as a new numbered migration.',
      'Production fails closed: missing Supabase configuration returns HTTP 503 instead of silently falling back to demo data.',
    ],
    outcome: [
      'Deployed and live on Vercel with a 14-day free trial flow.',
      'Typed end to end with TypeScript strict mode, validated with Zod and covered by Vitest unit tests.',
    ],
    featured: true,
  },
  {
    slug: 'ab-hogi-parhai',
    name: 'Ab Hogi Parhai',
    tagline: 'An AI study workspace that answers from your own lecture slides and cites the page.',
    seoTitle: 'Ab Hogi Parhai: AI Study App (RAG)',
    metaDescription:
      'Case study: Ab Hogi Parhai, an AI study workspace for Pakistani students that answers and builds quizzes from your own PDFs, with page-level citations.',
    date: '2026-11',
    dateLabel: 'Nov 2026 – present',
    status: 'In active development',
    role: 'Solo: product, AI pipeline, full-stack development',
    liveUrl: 'https://ab-hogiparhai.netlify.app/',
    repoUrl: 'https://github.com/itxmeabdullah/abhogiparhai',
    image: '/images/projects/ab-hogi-parhai-ai-study-workspace.webp',
    imageAlt: 'Ab Hogi Parhai: study answers and quizzes grounded in your own PDFs',
    category: 'AI · EdTech',
    stack: ['React', 'TypeScript', 'Supabase', 'pgvector', 'Gemini Vision OCR', 'Retrieval-augmented generation', 'Netlify'],
    problem:
      'General chatbots answer from the open internet, so they confidently contradict what a university instructor actually taught. Students need answers that come from their own course material.',
    built: [
      'Multi-page PDF ingestion, including OCR of scanned and handwritten pages with Gemini Vision.',
      'Retrieval-augmented answers that cite the exact document and page, and say so when the uploaded files do not cover a topic.',
      'Quiz generation from the same course material.',
      'The first version was prototyped in Google AI Studio; the current rebuild moves storage and retrieval to Supabase with pgvector embeddings, adds payments infrastructure and lazy-loads each screen.',
    ],
    decisions: [
      'Grounding over fluency: when nothing relevant is retrieved, the assistant refuses rather than invents an answer.',
      'Page-level chunks tagged with course, document and page, so every citation can be checked by the student.',
      'Local payment-tier verification planned for student monetization instead of card-only gateways.',
    ],
    outcome: [
      'Live on Netlify and being improved continuously.',
      'Built for NUST students first, with sample course material so it can be tried without uploading anything.',
    ],
    featured: true,
  },
  {
    slug: 'signalmend',
    name: 'SignalMend',
    tagline: 'A developer-first webhook and incident response platform with Slack alerts.',
    seoTitle: 'SignalMend: Webhook Incident Response',
    metaDescription:
      'Case study: SignalMend, a Next.js, PostgreSQL and Redis platform that verifies webhooks, turns them into incidents and alerts teams in Slack.',
    date: '2026-11',
    dateLabel: 'Nov 2026',
    status: 'Live',
    role: 'Solo: architecture, full-stack development, security',
    liveUrl: 'https://signalmend-mu.vercel.app/',
    repoUrl: 'https://github.com/WebDesigner786/signalmend',
    image: '/images/projects/signalmend-incident-response-platform.webp',
    imageAlt: 'SignalMend landing page: catch the signal, mend the moment',
    category: 'Developer tools · B2B SaaS',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'NextAuth', 'Slack API', 'Vercel'],
    problem:
      'Alerts from monitoring, CI and infrastructure tools arrive in many places at once. Small teams miss the one that matters, or get buried in duplicates.',
    built: [
      'Webhook endpoint (`POST /api/v1/webhooks/{key}`) accepting JSON events up to 1 MB with optional HMAC-SHA256 signature verification on the raw request bytes.',
      'Rules engine that evaluates enabled rules in priority order, creates or de-duplicates incidents and keeps the raw payload plus an audit trail.',
      'Slack OAuth with encrypted credential storage, workspace verification and incident alerts with action buttons.',
      'Dashboard with incident history, severity distribution, MTTA/MTTR, an uptime estimate and monthly webhook usage per plan.',
    ],
    decisions: [
      'Redis for rate limiting, idempotency and processing locks, so repeated deliveries never create duplicate incidents.',
      'Endpoint secrets encrypted at rest and shown only once, with rotation built in.',
      'The README documents what is and is not production-ready (for example, inline processing instead of a durable queue) rather than overselling it.',
    ],
    outcome: [
      'Marketing site, onboarding, dashboard and webhook processing deployed on Vercel.',
      'Multi-tenant access checks on every dashboard API, for both browser sessions and signed bearer tokens.',
    ],
    featured: true,
  },
  {
    slug: 'findost-ai',
    name: 'FinDost AI',
    tagline: 'Cash-flow early warnings and 30-day forecasts for Pakistani shops and households.',
    seoTitle: 'FinDost AI: Cash-Flow Forecasting App',
    metaDescription:
      'Case study: FinDost AI, a hackathon-built cash-flow forecasting app for Pakistani shops and households, in English and Urdu. Built at AICON’26, NUST.',
    date: '2026-10',
    dateLabel: 'Oct 2026',
    status: 'Hackathon MVP',
    role: 'Co-developer (Team SynapseX)',
    team: 'Built with Saad Rizwan for the AICON’26 Build With AI hackathon at NUST SEECS',
    liveUrl: 'https://findostai.vercel.app/',
    repoUrl: 'https://github.com/tehsaad/Fin-Dost_AI',
    image: '/images/projects/findost-ai-cash-flow-forecasting.webp',
    imageAlt: 'FinDost AI landing page: see cash trouble before it happens',
    category: 'AI · Fintech · Hackathon',
    stack: ['Next.js', 'TypeScript', 'Gemini', 'Deterministic forecasting engine', 'Vercel'],
    problem:
      'A shop can be profitable on paper and still run out of cash: customers pay late (udhaar) while rent and suppliers fall due on fixed dates. Households and students have the same timing problem.',
    built: [
      'Digital khata for transactions, customers, suppliers and udhaar receivables.',
      'A 30-day cash forecast with early warnings before a projected shortage, linked to the records behind it.',
      'A what-if shock simulator (late payments, price rises, income delays) with ranked recovery options.',
      'A bilingual copilot answering in English, Urdu and Roman Urdu, plus receipt reading into reviewable entries.',
    ],
    decisions: [
      'Every figure comes from a deterministic engine using exact integer paisa arithmetic; AI only explains and reads receipts, it never calculates the numbers.',
      'CSV import that understands Roman Urdu headers and Pakistani date and amount formats.',
    ],
    outcome: [
      'Built and live-demoed as a working MVP at AICON’26 (Build With AI), NUST SEECS.',
      'Deployed on Vercel with a separate API health endpoint.',
    ],
    featured: true,
  },
  {
    slug: 'hooklabs-ai',
    name: 'HookLabs AI',
    tagline: 'Scores short-form video hooks and rewrites them for better retention.',
    seoTitle: 'HookLabs AI: Video Hook Analyzer',
    metaDescription:
      'Case study: HookLabs AI, a Next.js and Gemini micro-SaaS that scores TikTok, Reels and Shorts hooks for retention and writes five stronger versions.',
    date: '2026-10',
    dateLabel: 'Oct 2026',
    status: 'Live',
    role: 'Solo: product, full-stack development, AI prompt design',
    liveUrl: 'https://hooklabs-ai.vercel.app/',
    repoUrl: 'https://github.com/WebDesigner786/hooklabs-ai',
    image: '/images/projects/hooklabs-ai-video-hook-analyzer.webp',
    imageAlt: 'HookLabs AI landing page: turn weak hooks into scroll-stopping hooks',
    category: 'AI · Creator tools',
    stack: ['Next.js', 'React 19', 'TypeScript', 'Firebase Auth', 'Cloud Firestore', 'Gemini API', 'Vercel'],
    problem:
      'Most viewers decide in the first one to three seconds whether to keep watching a short video. Creators rarely get honest, specific feedback on that opening line.',
    built: [
      'Google sign-in with Firebase and 10 free analysis credits per new user.',
      'A retention score from 0 to 10, a two-sentence drop-off critique and five rewritten hooks with one-click copy.',
      'Server-side session verification and a credit check before every analysis.',
    ],
    decisions: [
      'Structured JSON output from Gemini, so results always render in a predictable layout.',
      'Credits are decremented atomically only after a successful analysis, so users never pay for a failed request.',
      'The Gemini key is used only in server route handlers and never shipped to the browser.',
    ],
    outcome: ['Live on Vercel as a working micro-SaaS with authentication and usage credits.'],
  },
  {
    slug: 'nust-concordia',
    name: 'NUST Concordia',
    tagline: 'Real-time food ordering for the Concordia cafes on the NUST campus.',
    seoTitle: 'NUST Concordia: Campus Food Ordering',
    metaDescription:
      'Case study: NUST Concordia, a Firebase-powered ordering app for the C1, C2 and C3 cafes at NUST Islamabad, with real-time orders and payment checks.',
    date: '2026-10',
    dateLabel: 'Oct 2026',
    status: 'Live',
    role: 'Solo: design and full-stack development',
    liveUrl: 'https://nust-concordia.vercel.app/',
    repoUrl: 'https://github.com/WebDesigner786/nust-concordia-app',
    image: '/images/projects/nust-concordia-cafe-ordering-app.webp',
    imageAlt: 'NUST Concordia ordering app showing the menu for Concordia 1',
    category: 'Campus · Real-time web app',
    stack: ['React', 'Firebase Authentication', 'Cloud Firestore', 'Vercel'],
    problem:
      'At peak hours, the Concordia cafes at NUST get crowded queues and students waste break time just placing an order.',
    built: [
      'Menus for Concordia 1, 2 and 3 with categories, search and a cart.',
      'Real-time orders through Cloud Firestore, with student and admin views.',
      'A payment verification step to reduce fake transfer screenshots.',
    ],
    decisions: [
      'Firestore real-time listeners instead of polling, so order status updates instantly on both sides.',
      'Separate portals for students and cafe staff, behind Firebase Authentication.',
    ],
    outcome: ['Deployed on Vercel and built around the real C1, C2 and C3 cafes on campus.'],
  },
  {
    slug: 'thesiscraft-os',
    name: 'ThesisCraft OS',
    tagline: 'Generates FYP proposals, SRS and SDS documents for CS students.',
    seoTitle: 'ThesisCraft OS: SRS & SDS Generator',
    metaDescription:
      'Case study: ThesisCraft OS, a web tool that drafts FYP proposals, SRS and SDS documents for computer science and software engineering students.',
    date: '2026-10',
    dateLabel: 'Oct 2026',
    status: 'Live',
    role: 'Solo: product and development',
    liveUrl: 'https://thesiscraftos.netlify.app/',
    repoUrl: 'https://github.com/itxmeabdullah/thesisCraft',
    image: '/images/projects/thesiscraft-os-academic-document-generator.webp',
    imageAlt: 'ThesisCraft OS: flawless capstone and thesis specifications in minutes',
    category: 'AI · EdTech',
    stack: ['React', 'Gemini', 'PDF generation', 'Netlify'],
    problem:
      'Final-year students spend days formatting proposals, Software Requirements Specifications and Software Design Specifications instead of thinking about the project itself.',
    built: [
      'A five-step wizard that captures the project idea, scope and requirements.',
      'Structured output in the shape of standard SRS and SDS templates.',
      'A live document preview with PDF export.',
    ],
    decisions: ['A guided wizard rather than a single prompt, so the generated document follows a consistent academic structure.'],
    outcome: ['Live on Netlify for CS, SE and Data Science students.'],
  },
  {
    slug: 'neon-gravity-dash',
    name: 'Neon Gravity Dash',
    tagline: 'A synthwave endless runner where you flip gravity to survive.',
    seoTitle: 'Neon Gravity Dash: HTML5 Browser Game',
    metaDescription:
      'Case study: Neon Gravity Dash, a mobile-friendly HTML5 Canvas endless runner with gravity flipping and a global Firestore leaderboard.',
    date: '2026-10',
    dateLabel: 'Oct 2026',
    status: 'Live',
    role: 'Solo: game design and development',
    liveUrl: 'https://neongravitydash.netlify.app/',
    repoUrl: 'https://github.com/itxmeabdullah/neon-gravity-dash',
    image: '/images/projects/neon-gravity-dash-browser-game.webp',
    imageAlt: 'Neon Gravity Dash title screen with start run and leaderboard buttons',
    category: 'Game · HTML5 Canvas',
    stack: ['HTML5 Canvas', 'JavaScript', 'Firebase Firestore', 'Netlify'],
    problem: 'A side project to learn real-time rendering, game loops and online leaderboards from scratch, without a game engine.',
    built: [
      'A Canvas game loop with gravity flipping, laser hazards and collectible coins.',
      'Keyboard and touch controls, so it plays on phones and desktops.',
      'A live global leaderboard stored in Cloud Firestore.',
    ],
    decisions: ['Plain Canvas and JavaScript instead of an engine, to understand rendering and timing at a low level.'],
    outcome: ['Playable in the browser on Netlify.'],
  },
];

/** 480w / 800w / 1200w variants of a screenshot, for <img srcSet>. */
export const projectImageSrcSet = (image: string) =>
  [480, 800].map((w) => `${image.replace(/\.webp$/, `-${w}w.webp`)} ${w}w`).concat(`${image} 1200w`).join(', ');

export const getProject = (slug: string) => PROJECTS.find((project) => project.slug === slug);

/** Filters on the Projects page. Each is a rule over the data, so new projects sort themselves. */
export const PROJECT_FILTERS: { key: string; label: string; match: (p: ProjectCaseStudy) => boolean }[] = [
  { key: 'ai', label: 'AI', match: (p) => /\bAI\b/.test(p.category) || p.stack.some((s) => /gemini|retrieval/i.test(s)) },
  { key: 'saas', label: 'SaaS', match: (p) => /saas/i.test(p.category) },
  { key: 'nextjs', label: 'Next.js', match: (p) => p.stack.some((s) => /^next\.js/i.test(s)) },
  { key: 'supabase', label: 'Supabase / PostgreSQL', match: (p) => p.stack.some((s) => /supabase|postgres/i.test(s)) },
  { key: 'firebase', label: 'Firebase', match: (p) => p.stack.some((s) => /firebase|firestore/i.test(s)) },
  { key: 'hackathon', label: 'Hackathon', match: (p) => p.status === 'Hackathon MVP' || /hackathon/i.test(p.category) },
];

/**
 * The two case studies most like this one: shared filters (AI, SaaS, Next.js…)
 * count most, then shared stack items and category words; newer projects win ties.
 */
export const relatedProjects = (project: ProjectCaseStudy, count = 2): ProjectCaseStudy[] => {
  const words = (p: ProjectCaseStudy) => new Set(p.category.toLowerCase().split(/\s*·\s*/));
  const stack = (p: ProjectCaseStudy) => new Set(p.stack.map((s) => s.toLowerCase().split(/[\s(]/)[0]));
  const score = (other: ProjectCaseStudy) => {
    const filters = PROJECT_FILTERS.filter((f) => f.match(project) && f.match(other)).length * 3;
    const sharedStack = [...stack(other)].filter((s) => stack(project).has(s)).length;
    const sharedCategory = [...words(other)].filter((w) => words(project).has(w)).length * 2;
    return filters + sharedStack + sharedCategory;
  };
  return PROJECTS.filter((p) => p.slug !== project.slug)
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s || b.p.date.localeCompare(a.p.date))
    .slice(0, count)
    .map(({ p }) => p);
};
