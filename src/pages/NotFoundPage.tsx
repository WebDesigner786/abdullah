import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { ButtonLink } from '../components/ui/Button';

export const NotFoundPage: React.FC = () => (
  <PageHeader eyebrow="404" title="This page doesn’t exist." intro="The link may be old or mistyped.">
    <div className="mt-8 flex flex-wrap gap-3 pb-24">
      <ButtonLink href="/" variant="primary" size="lg">
        <span>Go to the home page</span>
      </ButtonLink>
      <ButtonLink href="/projects" variant="secondary" size="lg">
        <span>See projects</span>
      </ButtonLink>
    </div>
  </PageHeader>
);
