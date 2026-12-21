import { FAQS, PERSON, PORTRAIT_URL, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE, PageMeta, EDUCATION } from '../content/site';
import type { ProjectCaseStudy } from '../content/projects';
import type { FeedProject } from '../types/projectFeed';

type JsonLd = Record<string, unknown>;

export interface RouteSeo {
  meta: PageMeta;
  jsonLd: JsonLd[];
  /** og:type */
  type?: 'website' | 'profile' | 'article';
  noindex?: boolean;
}

const absolute = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

export const canonicalUrl = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const personSchema = (): JsonLd => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: PERSON.name,
  alternateName: PERSON.alternateName,
  url: `${SITE_URL}/`,
  image: absolute(PORTRAIT_URL),
  jobTitle: PERSON.jobTitle,
  description:
    'Full-stack developer and AI product builder studying BS Computer Science at NUST SEECS, Islamabad, Pakistan.',
  email: `mailto:${PERSON.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: PERSON.locality,
    addressRegion: PERSON.region,
    addressCountry: PERSON.country,
  },
  alumniOf: EDUCATION.map((entry) => ({
    '@type': entry.school.startsWith('National University') ? 'CollegeOrUniversity' : 'EducationalOrganization',
    name: entry.school,
  })),
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'National University of Sciences and Technology (NUST)',
    department: 'School of Electrical Engineering and Computer Science (SEECS)',
    url: 'https://seecs.nust.edu.pk/',
  },
  knowsAbout: PERSON.knowsAbout,
  knowsLanguage: ['English', 'Urdu'],
  sameAs: PERSON.sameAs,
});

export const websiteSchema = (): JsonLd => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: 'Muhammad Abdullah, Full-Stack Developer',
  alternateName: ['m-abdullah.me', 'Muhammad Abdullah Portfolio'],
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
  image: absolute('/images/brand/logo-512.png'),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: canonicalUrl(item.path),
  })),
});

export const faqSchema = (): JsonLd => ({
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

export const professionalServiceSchema = (services: { title: string; summary: string }[]): JsonLd => ({
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/services#service`,
  name: 'Muhammad Abdullah: Web & AI Development',
  url: canonicalUrl('/services'),
  image: absolute(DEFAULT_OG_IMAGE),
  logo: absolute('/images/brand/logo-512.png'),
  email: PERSON.email,
  founder: { '@id': PERSON_ID },
  address: {
    '@type': 'PostalAddress',
    addressLocality: PERSON.locality,
    addressCountry: PERSON.country,
  },
  areaServed: [{ '@type': 'Country', name: 'Pakistan' }, { '@type': 'Place', name: 'Worldwide (remote)' }],
  knowsLanguage: ['English', 'Urdu'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Development services',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: service.title, description: service.summary },
    })),
  },
});

export const projectSchema = (project: ProjectCaseStudy): JsonLd => ({
  '@type': 'CreativeWork',
  '@id': `${canonicalUrl(`/projects/${project.slug}`)}#work`,
  name: project.name,
  headline: `${project.name}: ${project.tagline}`,
  description: project.metaDescription,
  url: canonicalUrl(`/projects/${project.slug}`),
  image: absolute(project.image),
  dateCreated: project.date,
  genre: project.category,
  keywords: project.stack.join(', '),
  creator: { '@id': PERSON_ID },
  author: { '@id': PERSON_ID },
  ...(project.liveUrl ? { sameAs: [project.liveUrl, ...(project.repoUrl ? [project.repoUrl] : [])] } : {}),
  inLanguage: 'en',
});

/** Project from the media feed: a SoftwareApplication, plus its announcement video when there is a thumbnail. */
export const feedProjectSchemas = (project: FeedProject, description: string): JsonLd[] => {
  const url = canonicalUrl(`/projects/${project.slug}`);
  const image = project.cards.landscape ?? project.cards.portrait;
  const sameAs = [project.liveUrl, project.sourceUrl].filter(Boolean);
  const app: JsonLd = {
    '@type': 'SoftwareApplication',
    '@id': `${url}#app`,
    name: project.displayName,
    headline: `${project.displayName}: ${project.tagline}`,
    description,
    url: project.liveUrl ?? url,
    mainEntityOfPage: url,
    applicationCategory: 'WebApplication',
    operatingSystem: 'Web browser',
    datePublished: project.announcedAt.slice(0, 10),
    author: { '@id': PERSON_ID },
    creator: { '@id': PERSON_ID },
    ...(image ? { image } : {}),
    ...(project.features.length ? { featureList: project.features } : {}),
    ...(project.stack.length ? { keywords: project.stack.join(', ') } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    inLanguage: 'en',
  };
  const video = project.media.en?.landscape ?? project.media.en?.vertical ?? project.media.ur?.landscape ?? project.media.ur?.vertical;
  if (!video || !image) return [app];
  return [
    app,
    {
      '@type': 'VideoObject',
      name: `${project.displayName} announcement`,
      description: project.tagline,
      thumbnailUrl: image,
      uploadDate: project.announcedAt,
      contentUrl: video,
      about: { '@id': `${url}#app` },
    },
  ];
};

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Everything that differs per page inside <head>. */
export const renderHead = ({ meta, jsonLd, type = 'website', noindex = false }: RouteSeo): string => {
  const url = canonicalUrl(meta.path);
  const image = absolute(meta.ogImage ?? DEFAULT_OG_IMAGE);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const graph = { '@context': 'https://schema.org', '@graph': jsonLd };

  if (noindex) {
    return [`<title>${title}</title>`, '<meta name="robots" content="noindex" />'].join('\n    ');
  }

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    // Our own cards are 1200×630; feed cards come from the media site at their own size.
    ...(image.startsWith(SITE_URL)
      ? [`<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`]
      : []),
    `<meta property="og:image:alt" content="${title}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@WebDesigners786" />`,
    `<meta name="twitter:creator" content="@WebDesigners786" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    // JSON-LD: escape "<" so no string can close the script element.
    `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
};
