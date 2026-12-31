# SEO plan for m-abdullah.me

Last updated: 6 Dec 2026.

## 1. Audit summary

### Before this change

| Area | Finding | Impact |
|---|---|---|
| Rendering | One URL; `<div id="root">` was empty until JavaScript ran. | High. Crawlers and link previews saw no text. |
| URLs | Everything lived on `/` with `#anchors`. | High. Only one page could rank, for one intent. |
| Sitemap | 1 URL. | Medium |
| Metadata | One title and description for the whole site; "Computer Science Student" only. | Medium |
| Structured data | Person + WebSite only. | Medium |
| Content depth | No case studies, services or FAQ. Project descriptions came from GitHub at runtime. | High (E-E-A-T) |
| Social image | Old cyan design. | Low |
| Projects | FinDost AI and NUST Concordia were hidden because of missing GitHub "Website" fields. | Medium |

### After this change

- **Static HTML for every page.** At build time each route is rendered to HTML and React hydrates it. The pages are `/`, `/about`, `/services`, `/projects`, `/contact` and 8 × `/projects/[slug]`.
- **Per-page metadata.** Each page has a unique `<title>` (all ≤ 60 characters), a meta description (≤ 155), a canonical, Open Graph tags (project pages use their own screenshot) and a Twitter card.
- **JSON-LD as an `@graph`:**
  - Person and WebSite on every relevant page
  - ProfilePage on /about
  - ProfessionalService with an OfferCatalog on /services
  - FAQPage on / and /services
  - CollectionPage on /projects
  - CreativeWork on each case study
  - BreadcrumbList on all inner pages
- **Semantic structure.** Exactly one `<h1>` per page, a logical h2/h3 outline, breadcrumb `<nav>` and `<article>` for case studies. axe-core reported 0 violations on every page.
- **Generated files.** `sitemap.xml` (13 URLs with `lastmod`) is generated at build time, and `robots.txt` blocks `/api/`. Unknown URLs get a `noindex` 404 page.
- **Performance:**
  - Project screenshots are 1200×750 WebP with explicit width/height and lazy loading below the fold.
  - The case-study hero image uses `fetchpriority="high"`.
  - Text fonts are preloaded, and the chat widget is lazy-loaded.
  - Content is visible without JavaScript via a `<noscript>` override.
- **Internal links:**
  - Home links to the featured case studies, then /projects, /about and /services.
  - Each case study links to two more case studies, /contact and /services.
  - Services link to the case studies that prove them.
  - The footer links to every case study and the CV.
- **E-E-A-T:**
  - Each case study gives the problem, role, stack, decisions and outcome.
  - FinDost is credited to Team SynapseX and Saad Rizwan.
  - The real education record is shown, and the CV PDF is downloadable.
  - No invented metrics or testimonials.

### Known limits

- **FAQ rich results.** Since 2023 Google shows FAQ rich results mainly for government and health sites. The FAQPage markup is still valid and helps other search engines and AI answers, but don't expect FAQ dropdowns in Google.
- **Common name.** "Muhammad Abdullah" is one of the most common names in the world. Ranking for the bare name is a long-term goal; the realistic first targets are the qualified phrases in the keyword map below.

## 2. Keyword map

| Page | Primary keyword | Secondary / long-tail |
|---|---|---|
| `/` | Muhammad Abdullah developer | Muhammad Abdullah NUST, full-stack developer Islamabad, m-abdullah.me |
| `/about` | Muhammad Abdullah NUST SEECS | NUST SEECS computer science student, BSCS NUST 2030, developer from Sheikhupura |
| `/services` | hire full-stack developer Pakistan | freelance web developer Islamabad, AI developer Pakistan, Next.js Supabase developer, MVP developer for startups |
| `/projects` | Muhammad Abdullah projects | NUST student projects, SaaS projects Pakistan, AI projects portfolio |
| `/projects/baqaya` | credit recovery app for distributors | udhaar recovery Pakistan, WhatsApp payment reminders Roman Urdu |
| `/projects/ab-hogi-parhai` | AI study app for students Pakistan | RAG study assistant, chat with lecture PDFs, NUST study tool |
| `/projects/signalmend` | webhook incident response tool | Slack incident alerts, webhook HMAC verification Next.js |
| `/projects/findost-ai` | cash flow forecasting app Pakistan | AICON'26 hackathon, khata app with AI, udhaar tracking |
| `/projects/hooklabs-ai` | video hook analyzer | TikTok hook generator, Reels hook score |
| `/projects/nust-concordia` | NUST Concordia food ordering | NUST cafe app, campus ordering app |
| `/projects/thesiscraft-os` | SRS SDS generator | FYP proposal generator, final year project documentation tool |
| `/projects/neon-gravity-dash` | gravity flip browser game | HTML5 canvas endless runner |
| `/recovery-sheet` | recovery sheet for distributors | salesman recovery sheet Excel, udhaar list, outstanding aging sheet Pakistan |
| `/contact` | contact Muhammad Abdullah | hire web developer Islamabad |

**Rules:**
- Use each primary keyword once in the title, once in the h1 or intro, and naturally in the body.
- Never stuff keywords.

## 3. Off-page plan (after launch)

Done in order. ⭐ = needs you.

1. ⭐ **Google Search Console**
   1. Add a Domain property for `m-abdullah.me` and verify it with a DNS TXT record at Namecheap.
   2. Submit `https://www.m-abdullah.me/sitemap.xml`.
   3. Use URL Inspection → Request indexing for `/`, `/about`, `/projects` and `/services`.
2. ⭐ **Bing Webmaster Tools:** import from Search Console with one click. This also feeds DuckDuckGo and ChatGPT search.
3. **Analytics.**
   - Simplest option: enable **Vercel Web Analytics** in the dashboard (cookieless, no code change).
   - If you want GA4: create a property, send me the Measurement ID (`G-XXXX`) and I'll add it with consent-friendly loading.
4. ⭐ **Consistent profiles (entity signals).** Use the same name, photo, one-line bio and link to `https://www.m-abdullah.me` on:
   - GitHub (both accounts: profile *Website* field + a profile README)
   - LinkedIn (Contact info → Website, plus the Featured section with 2–3 case studies)
   - X, and your NUST/SEECS society pages if any
5. ⭐ **GitHub repo "Website" fields.**
   - Set them for `nust-concordia-app`, `thesisCraft` and `neon-gravity-dash`. They're overridden in code now, but the fields help GitHub search.
   - Add a "Built by Muhammad Abdullah, m-abdullah.me" line to each README.
6. **Directories and profiles with backlinks:**
   - Peerlist, Read.cv-style portfolio sites, Dev.to, Hashnode, Product Hunt (launch HookLabs, or Baqaya once it is open), Devpost (post the AICON'26 and Fastn hackathon projects), Polywork and Behance.
   - Freelance: Upwork and Fiverr (link the portfolio in the profile).
7. **Earned links:**
   - Ask the AICON'26 and MLSA Islamabad organisers to list participant projects.
   - Ask NUST societies (ACM, MLSA, TABA) to feature student builds.
   - Write a guest post for a Pakistani tech blog (for example on building for Raast and WhatsApp).
8. **Google Business Profile:** not recommended right now. It needs a real service address or service area, and a home-based student freelancer gains little. Revisit if you register a business.
9. **Monitor monthly** in Search Console: impressions for "Muhammad Abdullah NUST", Core Web Vitals and coverage errors.

## 4. Blog outlines (to publish at `/blog/[slug]` once you write them)

I haven't written these posts for you. They should be in your own voice with your real experience. Each outline gives the target query, then the sections.

1. **How I built a WhatsApp payment-reminder SaaS for Pakistani freelancers**
   - Target query: *whatsapp invoice reminder app*
   - Sections: the late-payment problem; why wa.me links instead of the WhatsApp API; PKR and Asia/Karachi scheduling; Supabase RLS; what I'd change.
2. **RAG explained with a real student app: answering from your own lecture slides**
   - Target query: *RAG for students*
   - Sections: why chatbots contradict instructors; chunking by page; pgvector search; citing pages; refusing when unsure.
3. **From NET 120 to 146: how I got into NUST SEECS**
   - Target query: *NUST entry test preparation*
   - Sections: three attempts; what changed in my prep; time management with ICS; advice for next year's students.
4. **48 hours at AICON'26: building FinDost AI as Team SynapseX**
   - Target query: *AICON NUST hackathon*
   - Sections: the idea; splitting work between two people; deterministic maths vs AI; the demo; lessons.
5. **Verifying webhooks properly: HMAC, raw bodies and idempotency in Next.js**
   - Target query: *verify webhook signature nextjs*
   - Sections: why raw bytes matter; timing-safe compare; Redis idempotency keys; replay protection.
6. **What I learned shipping 8 projects in my first semester at NUST**
   - Target query: *NUST SEECS student projects*
   - Sections: picking ideas; using AI coding tools responsibly; deploying for free; balancing coursework.
7. **Structured output with Gemini: getting reliable JSON for a micro-SaaS**
   - Target query: *gemini structured output json*
   - Sections: schemas; validation; retry strategy; credit accounting.
8. **Making a portfolio Google can read: prerendering a Vite React site**
   - Target query: *vite react ssg seo*
   - Sections: the empty-root problem; renderToString at build; per-route meta; JSON-LD; results in Search Console.

When you have your first post, tell me and I'll add a `/blog` index with Article schema.

## 5. Information I still need from you

I'll ask these one by one:

1. **Ab Hogi Parhai (resolved in code).** The real site is `ab-hogiparhai.netlify.app` (repo `itxmeabdullah/abhogiparhai`). The old duplicate `ab-hogi-parhai.netlify.app` (repo `WebDesigner786/ab-hogi-parhai`) has no Supabase settings. Redirect or delete it on Netlify.
2. **CV contact details.** Are you happy with your phone number (+92 310 5905246) appearing on the public CV PDF?
3. **Real numbers** (users, invoices sent, quiz count, hackathon placement) for any project, so the case studies can show outcomes.
4. **Testimonials.** Any teammate, client or teacher quote you have permission to publish.
5. **Repository visibility.** `itxmeabdullah/abhogiparhai` is public and is now the linked source. Keep it public.
6. **Search Console.** Once the DNS TXT record is added, tell me and I'll confirm indexing.
