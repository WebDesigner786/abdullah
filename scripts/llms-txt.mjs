/**
 * Builds /llms.txt (https://llmstxt.org): a plain-Markdown summary that AI
 * assistants and AI search read to answer questions about Muhammad Abdullah.
 * Generated from the same content as the site, so it never drifts.
 */
export const buildLlmsTxt = ({ FEED_PROJECTS = [], PROJECTS, SERVICES, FAQS, PAGES, PERSON, CV_SUMMARY, EDUCATION, ACHIEVEMENTS, SITE_URL }) => {
  const url = (p) => (p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`);
  const lines = [
    `# ${PERSON.name}`,
    '',
    `> ${PERSON.jobTitle} and BS Computer Science student at NUST SEECS (National University of Sciences and Technology), Islamabad, Pakistan. Builds and ships full-stack web apps, SaaS products and AI tools with TypeScript, React, Next.js, Supabase and the Gemini API.`,
    '',
    CV_SUMMARY,
    '',
    `Also known online as ${PERSON.alternateName.filter((n) => n !== 'M. Abdullah').join(' and ')} (GitHub). Open to freelance projects, internships and hackathon teams. Contact: ${PERSON.email}.`,
    '',
    '## Pages',
    '',
    ...['about', 'projects', 'services', 'cv', 'contact', 'recoverySheet'].map((key) => `- [${PAGES[key].title}](${url(PAGES[key].path)}): ${PAGES[key].description}`),
    '',
    '## Projects (case studies)',
    '',
    ...PROJECTS.map((p) => {
      const extra = [p.liveUrl && `live at ${p.liveUrl}`, p.repoUrl && `source at ${p.repoUrl}`].filter(Boolean).join(', ');
      return `- [${p.name}](${url(`/projects/${p.slug}`)}): ${p.tagline} ${p.status}, ${p.dateLabel}. Role: ${p.role}.${p.team ? ` ${p.team}.` : ''} Stack: ${p.stack.join(', ')}.${extra ? ` (${extra})` : ''}`;
    }),
    ...(FEED_PROJECTS.length
      ? [
          '',
          '## Recently announced projects',
          '',
          // Feed text is untrusted: drop Markdown link/HTML characters.
          ...FEED_PROJECTS.map((p) => {
            const plain = (text) => text.replace(/[[\]()<>`*_]/g, '');
            return `- [${plain(p.displayName)}](${url(`/projects/${p.slug}`)}): ${plain(p.tagline)}${p.liveUrl ? ` (live at ${p.liveUrl})` : ''}`;
          }),
        ]
      : []),
    '',
    '## Services',
    '',
    ...SERVICES.map((s) => `- [${s.title}](${url('/services')}#${s.slug}): ${s.summary}`),
    '',
    '## Education',
    '',
    ...EDUCATION.map((e) => `- ${e.credential}, ${e.school}, ${e.place} (${e.period}). ${e.details.join(' ')}`),
    '',
    '## Hackathons and involvement',
    '',
    ...ACHIEVEMENTS.map((a) => `- ${a.title}, ${a.org}${a.date ? ` (${a.date})` : ''}: ${a.detail}`),
    '',
    '## FAQ',
    '',
    ...FAQS.flatMap((f) => [`### ${f.question}`, '', f.answer, '']),
    '## Optional',
    '',
    `- [CV (PDF)](${SITE_URL}/muhammad-abdullah-cv.pdf): one-page CV`,
    `- [Builder CV (PDF)](${SITE_URL}/muhammad-abdullah-cv-builder.pdf): story-first CV for startups`,
    ...PERSON.sameAs.map((link) => `- [${new URL(link).hostname.replace('www.', '')}${new URL(link).pathname.replace(/\/$/, '')}](${link})`),
    '',
  ];
  return lines.join('\n');
};
