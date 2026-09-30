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
├── package.json               # Dependencies & build scripts
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript strict configuration
├── tailwind.config.js         # Custom dark aesthetic theme & animation tokens
├── postcss.config.js          # PostCSS setup
├── README.md                  # Project documentation & run guide
└── src/
    ├── main.tsx               # App entry point
    ├── App.tsx                # Master layout, section orchestrator, scroll progress
    ├── index.css              # Custom styles, glass effects, animations, reduced-motion rules
    ├── types/
    │   └── portfolio.ts       # Type definitions for projects, timeline, skills, mindset
    ├── data/
    │   └── portfolioData.ts   # Truthful, authentic data grounded in prompt specifications
    ├── components/
    │   ├── Navbar.tsx         # Sticky translucent nav, scrollspy indicator, mobile drawer
    │   ├── Footer.tsx         # Minimal premium footer with copyright & social links
    │   ├── InteractiveCanvas.tsx # Ambient interactive connected-nodes visual in Hero
    │   ├── SectionHeader.tsx  # Reusable section title with badge & description
    │   ├── Toast.tsx          # Copy to clipboard feedback alert
    │   ├── BrandIcons.tsx     # High-fidelity SVG icons for GitHub, LinkedIn, X
    │   └── ProjectCard.tsx    # Card for real project & "In the Lab" experiments
    └── sections/
        ├── HeroSection.tsx    # Impactful headline, badges, CTAs, interactive tech visual
        ├── AboutSection.tsx   # Authentic bio, interests, Past->Learning->Building->Future cards
        ├── JourneySection.tsx # Scroll-animated timeline from 2024 to Future
        ├── ProjectsSection.tsx# "Ab Hogi Parhai" spotlight + "In the Lab" roadmap cards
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

### Step 1: Push to GitHub
1. Create a new repository on GitHub: [github.com/new](https://github.com/new)
   - Repository name: `portfolio` (or `muhammad-abdullah-portfolio`)
   - Keep it **Public**, and **do not** check "Add a README file" or ".gitignore" (these are already committed locally).
2. Connect your local repository and push:
   ```bash
   git remote add origin https://github.com/WebDesigner786/<your-repo-name>.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy to Vercel (Continuous Deployment)
1. Go to [vercel.com](https://vercel.com) and log in with your GitHub account (`WebDesigner786`).
2. Click **"Add New..."** → **"Project"**.
3. Import your GitHub repository.
4. Vercel automatically detects the configuration from `vercel.json`:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. Your portfolio will be live worldwide on a free `.vercel.app` domain (with free SSL) in under 60 seconds.

---

## 🔗 Verified Authentic Links

- **Flagship Project (Ab Hogi Parhai)**: [https://ab-hogi-parhai.netlify.app/](https://ab-hogi-parhai.netlify.app/)
- **GitHub**: [https://github.com/WebDesigner786](https://github.com/WebDesigner786)
- **LinkedIn**: [https://www.linkedin.com/in/muhammad-abdullah-97020624b/](https://www.linkedin.com/in/muhammad-abdullah-97020624b/)
- **X (Twitter)**: [https://x.com/WebDesigners786](https://x.com/WebDesigners786)
- **Personal Email**: `webmasterskp338@gmail.com`
- **Academic Email**: `muhammab.bscs26seecs@seecs.edu.pk`
- **Phone**: `+923105905246`
