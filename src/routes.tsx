import React from 'react';
import { PAGES, SERVICES } from './content/site';
import { PROJECTS, getProject } from './content/projects';
import {
  RouteSeo,
  breadcrumbSchema,
  faqSchema,
  personSchema,
  professionalServiceSchema,
  projectSchema,
  websiteSchema,
} from './lib/seo';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectPage } from './pages/ProjectPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import type { PageProps } from './pages/types';

export interface ResolvedRoute {
  /** Normalized path, e.g. "/projects/wasooli". */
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
  '/services',
  '/contact',
];

export const resolveRoute = (pathname: string): ResolvedRoute => {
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
          // JPG for social previews: WebP isn't reliably shown by WhatsApp/LinkedIn/Facebook.
          ogImage: project.image.replace('/images/projects/', '/images/og/').replace(/\.webp$/, '.jpg'),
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
