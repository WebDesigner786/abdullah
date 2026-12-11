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
  /** Share card, when it is not the generated /images/og/project-<slug>.jpg. */
  ogImage?: string;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'baqaya',
    name: 'Baqaya',
    tagline: 'A credit-recovery desk for Pakistani distributors: who owes what, and the WhatsApp reminder ready to send.',
    seoTitle: 'Baqaya: Credit Recovery Desk',
    metaDescription:
      'Case study: Baqaya, a credit-recovery desk in development for Pakistani distributors: who owes what, and the WhatsApp reminder ready to send.',
    date: '2026-12',
    dateLabel: 'Dec 2026',
    status: 'In active development',
    role: 'Product and development',
    image: '/images/projects/baqaya-recovery-desk.svg',
    imageAlt: 'Baqaya: recovery desk for distributors',
    category: 'B2B SaaS · Fintech',
    stack: ['Next.js', 'TypeScript', 'Supabase (PostgreSQL, Auth, Storage)', 'Tailwind CSS', 'Zod', 'Vitest'],
    problem: 'Distributors supply shops on credit. Balances sit in notebooks and chats, and following up takes time.',
    built: [
      'PKR invoices with Raast, IBAN, JazzCash and Easypaisa payment details.',
      'Reminders prepared in English, Roman Urdu or Urdu, sent by a person with one tap from their own WhatsApp.',
      'Separate owner and salesman access, with row-level security.',
    ],
    decisions: [
      'Baqaya does not send WhatsApp messages by itself: it prepares each one and a person taps Send.',
      'Salesmen are limited to their own routes by database rules, not only by the screen.',
      'Due dates and ageing are counted as calendar days in Pakistan time (Asia/Karachi).',
    ],
    outcome: ['In development, tested with test data. No customers yet.'],
    featured: true,
  },
  {
    slug: 'nust-concordia',
    name: 'NUST Concordia',
    tagline: 'A student-built campus food ordering demo for NUST Concordia cafes.',
    seoTitle: 'NUST Concordia: Campus Food Ordering',
    metaDescription:
      'Case study: NUST Concordia, a student-built demo for browsing cafe menus, placing sample orders and viewing a staff screen, with secured Firebase data.',
    date: '2026-10',
    dateLabel: 'Oct 2026',
    status: 'Live',
    role: 'Solo: design and full-stack development',
    liveUrl: 'https://nust-concordia.vercel.app/',
    repoUrl: 'https://github.com/WebDesigner786/nust-concordia-app',
    image: '/images/projects/nust-concordia-cafe-ordering-app.webp',
    imageAlt: 'Redesigned NUST Concordia demo with a light, phone-first cafe menu interface',
    category: 'Campus · Real-time web app',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase Authentication', 'Cloud Firestore', 'Vercel'],
    problem:
      'The project explores a clearer way to browse Concordia cafe menus, build a cart and prepare an order without presenting a demo as an official or currently used cafe service.',
    built: [
      'A phone-first redesign with a warm light theme, cafe selection, categories, search and a mobile-friendly cart.',
      'Student sign-in and order views, plus a separate staff screen for order and menu management.',
      'Sample payment numbers and an honest demo strip; no real payment or public admin access.',
      'Firebase authentication and Cloud Firestore data, with collection rules tightened to limit order and admin operations.',
    ],
    decisions: [
      'The redesign treats the app as a student-built demo: it does not claim that NUST or the cafes operate it.',
      'Payment references, menu prices and staff data are sample values and are clearly labeled rather than shown as real accounts.',
      'Staff access comes from an admin profile in Firestore, while Firestore rules independently restrict writes and reads.',
    ],
    outcome: [
      'Live demo deployed on Vercel, with a redesigned light interface for desktop and mobile.',
      'No claim of real users, real orders or cafe adoption.',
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
    repoUrl: 'https://github.com/WebDesigner786/findost-ai',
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
    stack: ['React', 'TypeScript', 'HTML5 Canvas', 'Firebase Firestore', 'Netlify'],
    problem: 'A side project to learn real-time rendering, game loops and online leaderboards from scratch, without a game engine.',
    built: [
      'A Canvas game loop with gravity flipping, laser hazards and collectible coins.',
      'Keyboard and touch controls, so it plays on phones and desktops.',
      'A live global leaderboard stored in Cloud Firestore.',
    ],
    decisions: ['A hand-written Canvas loop instead of a game engine, to understand rendering and timing at a low level.'],
    outcome: ['Playable in the browser on Netlify.'],
  },
];

/** 480w / 800w / 1200w variants of a screenshot, for <img srcSet>. SVG artwork needs none. */
export const projectImageSrcSet = (image: string) =>
  image.endsWith('.webp')
    ? [480, 800].map((w) => `${image.replace(/\.webp$/, `-${w}w.webp`)} ${w}w`).concat(`${image} 1200w`).join(', ')
    : undefined;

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
