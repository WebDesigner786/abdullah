# Muhammad Abdullah — Personal Brand & Engineering Portfolio

A modern, responsive, animated personal brand and portfolio website for **Muhammad Abdullah** — BSCS Student at NUST SEECS, Pakistan, aspiring software engineer, and AI/SaaS builder.

Built with **React 19**, **Vite**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## ⚡ Tech Stack & Architecture

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS (Dark-first aesthetic, custom glassmorphism, glowing borders)
- **Animations**: Framer Motion (physics-based transitions, scroll triggers, `prefers-reduced-motion` compliance)
- **Layout**: Asymmetric bento grids, glass navigation, self-hosted Geist fonts
- **Icons**: Lucide React + custom high-fidelity SVG brand icons
- **Micro-Interactions**: Copy-to-clipboard with toasts, scrollspy navigation, cursor spotlight cards

---

## 📁 Project Structure

```
d:/m-abdullah/
├── index.html                 # SEO metadata, Open Graph, Twitter cards, JSON-LD
├── public/
│   ├── abdullah.jpg           # Portrait used in structured data
│   ├── og-image.jpg           # Social sharing preview image
│   ├── 404.html               # Not-found page served by Vercel
│   ├── robots.txt             # Crawler directives and sitemap location
│   └── sitemap.xml            # Canonical public page for search engines
├── vercel.json                # Build settings, security and cache headers
├── api/
│   ├── chat.js                # Mini Abdullah chat endpoint (Gemini)
│   ├── repositories.js        # Ranked, quality-filtered projects from all GitHub accounts
│   ├── repo-summary.js        # Per-repository summary (GitHub README + Gemini)
│   └── _lib/                  # Shared helpers (not deployed as endpoints)
│       ├── github.js          # Accounts, pins, hidden repos, overrides, GitHub/Gemini helpers
│       ├── ranking.js         # Repository scoring and live-deployment checks
│       └── mini-abdullah-knowledge.js # Verified facts and system prompt for the chat
└── src/
    ├── main.tsx               # App entry point, self-hosted Geist fonts
    ├── App.tsx                # Layout, toast, deep-link scrolling, lazy chat
    ├── index.css              # Design tokens, glass/bento surfaces, reduced-motion rules
    ├── assets/abdullah.webp   # Portrait shown in About
    ├── data/portfolioData.ts  # Content, GitHub accounts, project display names
    ├── hooks/useGitHubRepositories.ts # Loads and curates public repositories
    ├── types/portfolio.ts     # Shared types
    ├── components/
    │   ├── ui/                # Button, Badge, Card/BentoCard, Container, Section, Reveal
    │   ├── Navbar.tsx         # Floating nav, scrollspy, mobile <dialog> drawer
    │   ├── ProjectCard.tsx    # Repository card with lazy-loaded summary
    │   ├── MiniAbdullahChat.tsx / MiniAbdullahAvatar.tsx # Chat assistant
    │   ├── Footer.tsx, Toast.tsx, BrandIcons.tsx
    └── sections/
        ├── HeroSection.tsx    # Name, headline, CTAs, proof bar
        ├── ProjectsSection.tsx# Ranked bento grid + "Show all" projects
        ├── AboutSection.tsx   # Portrait, bio, tabs: Journey / Education / Mindset / Vision
        ├── SkillsSection.tsx  # Grouped stack chips
        └── ContactSection.tsx # Email/WhatsApp actions + mailto contact form
```

---

## 🚀 Running Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Production Build
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🌐 Deploying to GitHub & Vercel

Push changes to the existing `WebDesigner786/abdullah` repository to trigger its Vercel deployment. If connecting the project for the first time, import that existing repository in Vercel; its build and output settings are in `vercel.json`.

### GitHub projects and descriptions

- **Which projects appear is automatic.** `/api/repositories` (`api/_lib/ranking.js`) loads the public repositories of every account in `GITHUB_ACCOUNTS` (`WebDesigner786`, `itxmeabdullah`), checks each listed deployment actually responds, and scores repositories on: working live demo (+30), README size, commit count, codebase size, description/topics, stars/forks and recent activity. Coursework/practice names (`lab`, `assignment`, `test`, `learning`, …), archived repos, broken deployments, tiny codebases and missing READMEs lose points. Repositories scoring under `MIN_SHOWCASE_SCORE` (40) are not shown; near-duplicate names keep only the best one. Results are cached for an hour.
- **Getting a project onto the portfolio:** make it public, give it a real README and a description, and set its working deployment URL in GitHub → Settings → Website. A private repository can never appear.
- **Manual control** in `api/_lib/github.js`: `GITHUB_ACCOUNTS`, `PINNED_REPOSITORIES` (always first, regardless of score), `HIDDEN_REPOSITORIES`, and `REPOSITORY_WEBSITE_OVERRIDES` for deployments not recorded on GitHub. Card titles are set in `REPOSITORY_DISPLAY_NAMES` (`src/data/portfolioData.ts`).
- To see every repository's score and the reasons, run `GITHUB_TOKEN=… node -e "import('./api/_lib/ranking.js').then(async m => console.log(JSON.stringify(await m.getShowcaseRepositories({ includeRejected: true }), null, 1)))"`.
- Only the website field produces a **Live** badge, and only after it responds successfully.
- Each project card loads its description and deployment links as it approaches the viewport. The GitHub description and README introduction are used if the Gemini service is unavailable.
- Optional Gemini descriptions use the `gemini-3.5-flash-lite` model with a server-side key. Add `GEMINI_API_KEY` in Vercel for Production and Preview, then redeploy. Never put this key in frontend code or commit it to GitHub.
- Optional: add a `GITHUB_TOKEN` (a fine-grained token with read-only access to public repositories is enough) in Vercel. Without it the API shares GitHub's 60 requests/hour unauthenticated limit with other sites on the same outbound IP. Ranking needs about 30 requests per hourly refresh; if the limit is hit, the site falls back to loading repositories in the visitor's browser with a simpler filter, and summaries fall back to plain descriptions.
- `npm run dev` runs the Vite frontend but not Vercel Functions. To test the API locally, run the project's Vercel development server (`vercel dev`) with `GEMINI_API_KEY` in an untracked `.env.local` file.

### Mini Abdullah chat

- The floating chat assistant uses the same server-side `GEMINI_API_KEY` and `gemini-3.5-flash-lite` model. It receives the visitor's recent chat messages, verified portfolio facts, and public GitHub repository metadata; conversations are not stored by this application.
- The endpoint limits message size, conversation history, and output length, and applies a best-effort limit of 10 requests per 10 minutes per visitor on each warm function instance. This in-memory limit is not shared across serverless instances; use Vercel Firewall or a shared rate-limit store if stronger production-wide protection is needed. The chat function allows up to 30 seconds for an upstream response.
- Gemini quota and availability depend on the API key's Google AI Studio project. The assistant shows a recoverable error if its API is unavailable.

### Search engine setup

- The site publishes a canonical URL, social preview metadata, Person/WebSite structured data, `robots.txt`, and an XML sitemap.
- After deployment, add and verify `https://www.m-abdullah.me/` as a Domain property in Google Search Console and Bing Webmaster Tools. Submit `https://www.m-abdullah.me/sitemap.xml` and request indexing for the homepage. Indexing and ranking are controlled by each search engine and are not guaranteed.
- Keep your name, education, location, project details, and profile links accurate and consistent across this site and your public profiles. Add real project case studies and earn relevant mentions/links over time; avoid keyword stuffing or fabricated structured data.

---

## 🔗 Verified Authentic Links

- **Flagship Project (Ab Hogi Parhai)**: [https://ab-hogi-parhai.netlify.app/](https://ab-hogi-parhai.netlify.app/)
- **GitHub**: [https://github.com/WebDesigner786](https://github.com/WebDesigner786)
- **LinkedIn**: [https://www.linkedin.com/in/muhammad-abdullah-97020624b/](https://www.linkedin.com/in/muhammad-abdullah-97020624b/)
- **X (Twitter)**: [https://x.com/WebDesigners786](https://x.com/WebDesigners786)
- **Personal Email**: `webmasterskp338@gmail.com`
- **Academic Email**: `muhammab.bscs26seecs@seecs.edu.pk`
- **Phone**: `+923105905246`
