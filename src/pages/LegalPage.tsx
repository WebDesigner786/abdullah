import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { Container } from '../components/ui/Container';

const UPDATED = '31 December 2026';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mt-10">
    <h2 className="type-h3 text-2xl">{title}</h2>
    <div className="type-body mt-4 space-y-4 text-[var(--text-muted)]">{children}</div>
  </section>
);

const A: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="underline underline-offset-4 hover:text-[var(--text)]">
    {children}
  </a>
);

export const PrivacyPage: React.FC = () => (
  <>
    <PageHeader
      eyebrow="Legal"
      title="Privacy policy"
      breadcrumbs={[{ name: 'Privacy policy' }]}
      intro={<p>Last updated {UPDATED}. This page covers this website and the Learning Crafts Uploader app.</p>}
    />
    <Container className="pb-24">
      <div className="max-w-3xl">
      <Section title="This website">
        <p>
          Page views are counted with Vercel Web Analytics, which uses no cookies and stores no personal profile. If you
          send a message through the contact form (on a page or inside the chat), your name, email address, message and approximate country (from your
          connection) are emailed to me so that I can reply; they are not sold or shared. That email also says how you found
          the site, when known: a campaign tag in the link, the name of the site that linked here and the first page you
          opened. These are kept in your browser&rsquo;s session storage until you close the tab, and a campaign tag is
          also added to the page-view counts. If you use the chat assistant, your question is sent to Google&rsquo;s
          Gemini API to write the answer.
        </p>
        <p>
          The <a href="/recovery-sheet" className="text-link">recovery sheet</a> keeps the list you type in your own
          browser&rsquo;s storage until you clear it. The sheet does not send that list to me or anyone else.
        </p>
      </Section>
      <Section title="Learning Crafts Uploader (YouTube)">
        <p>
          Learning Crafts Uploader is a private tool that uploads and schedules videos on my own YouTube channel,
          Learning Crafts. It is not offered to the public, and the only account that signs in to it is the channel
          owner&rsquo;s.
        </p>
        <p>
          With the owner&rsquo;s permission it uses the YouTube Data API to upload videos, set their titles,
          descriptions, thumbnails, captions and scheduled publishing times, and read the channel&rsquo;s own video
          list. It does not read, collect or store data about viewers or any other Google user.
        </p>
        <p>
          The sign-in token is kept in private storage that only the channel owner controls. It is never sold, shared
          or used for advertising, and it is used only to run the uploads described above. Access can be removed at any
          time at <A href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</A>.
        </p>
        <p>
          The app&rsquo;s use of information received from Google APIs follows the{' '}
          <A href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </A>
          , including the Limited Use requirements. It uses YouTube API Services; see the{' '}
          <A href="https://www.youtube.com/t/terms">YouTube Terms of Service</A> and the{' '}
          <A href="https://policies.google.com/privacy">Google Privacy Policy</A>.
        </p>
      </Section>
      <Section title="Contact">
        <p>
          Questions about this policy: use the <A href="/contact">contact page</A>.
        </p>
      </Section>
      </div>
    </Container>
  </>
);

export const TermsPage: React.FC = () => (
  <>
    <PageHeader
      eyebrow="Legal"
      title="Terms of service"
      breadcrumbs={[{ name: 'Terms of service' }]}
      intro={<p>Last updated {UPDATED}.</p>}
    />
    <Container className="pb-24">
      <div className="max-w-3xl">
      <Section title="This website">
        <p>
          This site shows my work and how to contact me. Project descriptions are provided as they are, and links to
          other sites are their owners&rsquo; responsibility.
        </p>
      </Section>
      <Section title="Learning Crafts Uploader">
        <p>
          Learning Crafts Uploader is a private tool used only by the owner of the Learning Crafts YouTube channel to
          upload and schedule that channel&rsquo;s own videos. It is not offered to anyone else. By using it, the user
          also agrees to the <A href="https://www.youtube.com/t/terms">YouTube Terms of Service</A>. How it handles
          data is described in the <A href="/privacy">privacy policy</A>.
        </p>
      </Section>
      <Section title="Contact">
        <p>
          Questions: use the <A href="/contact">contact page</A>.
        </p>
      </Section>
      </div>
    </Container>
  </>
);
