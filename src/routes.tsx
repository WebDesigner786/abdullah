import React from 'react';
import { PAGES, SERVICES } from './content/site';
import { PROJECTS, getProject } from './content/projects';
import {
  RouteSeo,
  breadcrumbSchema,
  faqSchema,
  personSchema,
  feedProjectSchemas,
  professionalServiceSchema,
  projectSchema,
  websiteSchema,
} from './lib/seo';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectPage } from './pages/ProjectPage';
import { FeedProjectPage } from './pages/FeedProjectPage';
import { ContactPage } from './pages/ContactPage';
import { CvPage } from './pages/CvPage';
import { RecoverySheetPage } from './pages/RecoverySheetPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage, TermsPage } from './pages/LegalPage';
import type { PageProps } from './pages/types';
import type { FeedProject } from './types/projectFeed';

export interface ResolvedRoute {
  /** Normalized path, e.g. "/projects/baqaya". */
  path: string;
  /** Top-level section for nav highlighting. */
  section: 'home' | 'projects' | 'about' | 'services' | 'contact' | 'none';
  render: (props: PageProps) => React.ReactElement;
  seo: RouteSeo;
  notFound?: boolean;
}

export const normalizePath = (pathname: string): string => {
  const clean = pathname.split(/[?#]/)[0].replace(/\/+$/, '').toLowerCase();
  return clean === '' ? '/' : clean.replace(/\.html$/, '');
};

/** Every indexable path, for prerendering and the sitemap. */
export const STATIC_PATHS: string[] = [
  '/',
  '/projects',
  ...PROJECTS.map((project) => `/projects/${project.slug}`),
  '/about',
  '/cv',
  '/services',
  '/contact',
  '/recovery-sheet',
  '/privacy',
  '/terms',
];

/** Shortens text to `max` characters at a word boundary, adding an ellipsis. */
export const clip = (text: string, max: number) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.–—-]+$/, '')}…`;
};

/** Page title for a feed project, within the 65-character limit. */
const feedTitle = (name: string) => {
  const suffix = ' | Muhammad Abdullah';
  return `${clip(name, 65 - suffix.length)}${suffix}`;
};

/** The project slug of a /projects/<slug> path, or null. */
export const projectSlugOf = (path: string) => normalizePath(path).match(/^\/projects\/([a-z0-9-]+)$/)?.[1] ?? null;

/**
 * `feedProject`: a validated project from the media feed for this path (from the
 * build, the project-page function or the page's embedded data). It is used
 * only when there is no hand-written case study with the same slug.
 */
export const resolveRoute = (pathname: string, feedProject?: FeedProject | null): ResolvedRoute => {
  const path = normalizePath(pathname);

  switch (path) {
    case '/':
      return {
        path,
        section: 'home',
        render: (props) => <HomePage {...props} />,
        seo: { meta: PAGES.home, jsonLd: [personSchema(), websiteSchema(), faqSchema()], type: 'profile' },
      };
    case '/about':
      return {
        path,
        section: 'about',
        render: () => <AboutPage />,
        seo: {
          meta: PAGES.about,
          type: 'profile',
          jsonLd: [
            {
              '@type': 'ProfilePage',
              url: 'https://www.m-abdullah.me/about',
              name: PAGES.about.title,
              mainEntity: personSchema(),
            },
            breadcrumbSchema([{ name: 'About', path: '/about' }]),
          ],
        },
      };
    case '/cv':
      return {
        path,
        section: 'about',
        render: () => <CvPage />,
        seo: {
          meta: PAGES.cv,
          type: 'profile',
          jsonLd: [
            {
              '@type': 'ProfilePage',
              url: 'https://www.m-abdullah.me/cv',
              name: PAGES.cv.title,
              mainEntity: personSchema(),
            },
            breadcrumbSchema([
              { name: 'About', path: '/about' },
              { name: 'CV', path: '/cv' },
            ]),
          ],
        },
      };
    case '/services':
      return {
        path,
        section: 'services',
        render: () => <ServicesPage />,
        seo: {
          meta: PAGES.services,
          jsonLd: [professionalServiceSchema(SERVICES), faqSchema(), breadcrumbSchema([{ name: 'Services', path: '/services' }])],
        },
      };
    case '/projects':
      return {
        path,
        section: 'projects',
        render: () => <ProjectsPage />,
        seo: {
          meta: PAGES.projects,
          jsonLd: [
            {
              '@type': 'CollectionPage',
              name: PAGES.projects.title,
              url: 'https://www.m-abdullah.me/projects',
              hasPart: PROJECTS.map((project) => ({
                '@type': 'CreativeWork',
                name: project.name,
                url: `https://www.m-abdullah.me/projects/${project.slug}`,
              })),
            },
            breadcrumbSchema([{ name: 'Projects', path: '/projects' }]),
          ],
        },
      };
    case '/contact':
      return {
        path,
        section: 'contact',
        render: (props) => <ContactPage {...props} />,
        seo: {
          meta: PAGES.contact,
          jsonLd: [
            { '@type': 'ContactPage', name: PAGES.contact.title, url: 'https://www.m-abdullah.me/contact' },
            breadcrumbSchema([{ name: 'Contact', path: '/contact' }]),
          ],
        },
      };
    case '/recovery-sheet':
      return {
        path,
        section: 'none',
        render: (props) => <RecoverySheetPage {...props} />,
        seo: {
          meta: PAGES.recoverySheet,
          jsonLd: [
            {
              '@type': 'WebApplication',
              name: 'Distributor recovery sheet',
              url: 'https://www.m-abdullah.me/recovery-sheet',
              description: PAGES.recoverySheet.description,
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Any (web browser)',
              isAccessibleForFree: true,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'PKR' },
              author: personSchema(),
            },
            breadcrumbSchema([{ name: 'Recovery sheet', path: '/recovery-sheet' }]),
          ],
        },
      };
    case '/privacy':
      return {
        path,
        section: 'none',
        render: () => <PrivacyPage />,
        seo: { meta: PAGES.privacy, jsonLd: [breadcrumbSchema([{ name: 'Privacy policy', path: '/privacy' }])] },
      };
    case '/terms':
      return {
        path,
        section: 'none',
        render: () => <TermsPage />,
        seo: { meta: PAGES.terms, jsonLd: [breadcrumbSchema([{ name: 'Terms of service', path: '/terms' }])] },
      };
    default:
      break;
  }

  const projectMatch = path.match(/^\/projects\/([a-z0-9-]+)$/);
  const project = projectMatch ? getProject(projectMatch[1]) : undefined;
  if (project) {
    return {
      path,
      section: 'projects',
      render: () => <ProjectPage project={project} />,
      seo: {
        type: 'article',
        meta: {
          path,
          title: `${project.seoTitle} | Muhammad Abdullah`,
          description: project.metaDescription,
          // Branded 1200×630 card from `npm run og` (JPG: WhatsApp/LinkedIn/Facebook support).
          ogImage: project.ogImage ?? `/images/og/project-${project.slug}.jpg`,
        },
        jsonLd: [
          projectSchema(project),
          breadcrumbSchema([
            { name: 'Projects', path: '/projects' },
            { name: project.name, path },
          ]),
        ],
      },
    };
  }

  const slug = projectSlugOf(path);
  if (slug && feedProject && feedProject.slug === slug) {
    const description = clip(`${feedProject.tagline} ${feedProject.summary}`, 155);
    return {
      path,
      section: 'projects',
      render: () => <FeedProjectPage project={feedProject} />,
      seo: {
        type: 'article',
        meta: {
          path,
          title: feedTitle(feedProject.displayName),
          description,
          ogImage: feedProject.cards.landscape,
        },
        jsonLd: [
          ...feedProjectSchemas(feedProject, description),
          breadcrumbSchema([
            { name: 'Projects', path: '/projects' },
            { name: feedProject.displayName, path },
          ]),
        ],
      },
    };
  }

  return {
    path,
    section: 'none',
    notFound: true,
    render: () => <NotFoundPage />,
    seo: {
      meta: { path, title: 'Page not found | Muhammad Abdullah', description: 'This page does not exist.' },
      jsonLd: [],
      noindex: true,
    },
  };
};
