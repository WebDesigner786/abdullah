# Muhammad Abdullah — Personal Brand & Engineering Portfolio

A modern, responsive, animated personal brand and portfolio website for **Muhammad Abdullah** — BSCS Student at NUST SEECS, Pakistan, aspiring software engineer, and AI/SaaS builder.

Built with **React 19**, **Vite**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## ⚡ Tech Stack & Architecture

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS (Dark-first aesthetic, custom glassmorphism, glowing borders)
- **Animations**: Framer Motion (physics-based transitions, scroll triggers, `prefers-reduced-motion` compliance)
- **Visual Systems**: Custom HTML5 interactive connected-node canvas (real-time cursor reaction)
- **Icons**: Lucide React + custom high-fidelity SVG brand icons
- **Micro-Interactions**: Canvas-confetti feedback, quick copy-to-clipboard with toasts, dynamic scrollspy navigation

---

## 📁 Project Structure

```
d:/m-abdullah/
├── index.html                 # SEO metadata, Open Graph, Twitter cards, modern font imports
├── public/
│   ├── abdullah.jpg           # Profile portrait
│   ├── og-image.jpg           # Social sharing preview image
│   ├── robots.txt             # Crawler directives and sitemap location
│   └── sitemap.xml            # Canonical public page for search engines
├── package.json               # Dependencies & build scripts
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript strict configuration
├── tailwind.config.js         # Custom dark aesthetic theme & animation tokens
├── postcss.config.js          # PostCSS setup
├── README.md                  # Project documentation & run guide
├── api/
│   └── repo-summary.js        # Server-side GitHub README and Gemini summaries
└── src/
    ├── main.tsx               # App entry point
    ├── App.tsx                # Master layout, section orchestrator, scroll progress
    ├── index.css              # Custom styles, glass effects, animations, reduced-motion rules
    ├── types/
    │   └── portfolio.ts       # Type definitions for projects, timeline, skills, mindset
    ├── data/
    │   └── portfolioData.ts   # Portfolio content and live GitHub repository loader
    ├── components/
    │   ├── Navbar.tsx         # Sticky translucent nav, scrollspy indicator, mobile drawer
    │   ├── Footer.tsx         # Minimal premium footer with copyright & social links
    │   ├── InteractiveCanvas.tsx # Ambient interactive connected-nodes visual in Hero
    │   ├── SectionHeader.tsx  # Reusable section title with badge & description
    │   ├── Toast.tsx          # Copy to clipboard feedback alert
    │   ├── BrandIcons.tsx     # High-fidelity SVG icons for GitHub, LinkedIn, X
    │   └── ProjectCard.tsx    # GitHub repository and deployment-link card
    └── sections/
        ├── HeroSection.tsx    # Impactful headline, badges, CTAs, interactive tech visual
        ├── AboutSection.tsx   # Authentic bio, interests, Past->Learning->Building->Future cards
        ├── JourneySection.tsx # Scroll-animated timeline from 2024 to Future
        ├── ProjectsSection.tsx# Automatically loaded public GitHub repositories
        ├── SkillsSection.tsx  # Filterable/categorized skill matrices with learning indicators
        ├── EducationSection.tsx # NUST SEECS academic spotlight & focus areas
        ├── MindsetSection.tsx # "Build. Learn. Iterate." 8 core engineering principles
        ├── FutureVisionSection.tsx # "What's Next?" 2026-Future strategic milestones
        └── ContactSection.tsx # Interactive contact hub (GitHub, LinkedIn, X, emails, phone)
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

- The Projects section loads all public repositories from `WebDesigner786` and excludes forks. Private repositories are not available through the public GitHub API.
- Add a deployed site to a repository's **GitHub → Settings → General → Website** field to list it as a website. Recognized deployment-host links in the README are also detected. A listed URL is not an uptime check; custom domains should be entered in the Website field.
- Each project card loads its description and deployment links as it approaches the viewport. The GitHub description and README introduction are used if the Gemini service is unavailable.
- Optional Gemini descriptions use the `gemini-3.5-flash-lite` model with a server-side key. Add `GEMINI_API_KEY` in Vercel for Production and Preview, then redeploy. Never put this key in frontend code or commit it to GitHub.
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
