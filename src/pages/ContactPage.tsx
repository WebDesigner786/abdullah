import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { ContactSection } from '../sections/ContactSection';
import type { PageProps } from './types';

export const ContactPage: React.FC<PageProps> = ({ onNotify }) => (
  <>
    <PageHeader
      eyebrow="Contact"
      breadcrumbs={[{ name: 'Contact' }]}
      title={
        <>
          Contact Muhammad Abdullah. <em className="text-[var(--accent)]">Say hello.</em>
        </>
      }
      intro="Freelance projects, internships, hackathon teams or a question about something I built: email and WhatsApp are the fastest ways to reach me."
    />
    <ContactSection onNotify={onNotify} number="01" />
  </>
);
