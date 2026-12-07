import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  AlertCircle,
  Check,
  Copy,
  GraduationCap,
  Mail,
  Send,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { FREELANCE_PROFILES } from '../content/site';
import { GithubIcon, LinkedinIcon, XTwitterIcon } from '../components/BrandIcons';
import { Section } from '../components/ui/Section';
import { Button, ButtonLink } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import type { ToastVariant } from '../components/Toast';
import { getAttribution } from '../lib/campaign';

interface ContactSectionProps {
  onNotify: (message: string, variant?: ToastVariant) => void;
  number?: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

/** Copies text, falling back to a hidden textarea where the async Clipboard API is unavailable. */
const copyText = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validateField = (
  field: keyof FieldErrors,
  value: string,
): string | undefined => {
  const trimmed = value.trim();
  if (field === 'name') {
    if (!trimmed) return 'Please enter your name.';
    if (trimmed.length < 2) return 'Enter at least 2 characters for your name.';
  }
  if (field === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Enter an email address in the format you@example.com.';
    }
  }
  if (field === 'message') {
    if (!trimmed) return 'Please enter a short message.';
    if (trimmed.length < 10) {
      return 'Please include at least 10 characters so I have enough context.';
    }
  }
  return undefined;
};

export const ContactSection: React.FC<ContactSectionProps> = ({ onNotify, number = '06' }) => {
  const personalEmailEntry = SOCIAL_LINKS.find((l) => l.name === 'Personal Email');
  const academicEmailEntry = SOCIAL_LINKS.find((l) => l.name === 'NUST / SEECS Email');
  const socialProfiles = SOCIAL_LINKS.filter((l) =>
    ['GitHub', 'LinkedIn', 'X (Twitter)'].includes(l.name),
  );

  const primaryEmail = personalEmailEntry?.valueToCopy ?? 'webmasterskp338@gmail.com';
  const academicEmailUrl = academicEmailEntry?.url ?? null;

  const [emailCopied, setEmailCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [touched, setTouched] = useState<Record<keyof FieldErrors, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draftLaunched, setDraftLaunched] = useState(false);
  /** Email address a message was successfully sent from (shows the confirmation). */
  const [sentFrom, setSentFrom] = useState<string | null>(null);
  /** When the form appeared; submissions within seconds of page load are treated as bots by the API. */
  const startedAtRef = useRef<number | null>(null);
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);

  const copiedTimerRef = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (copiedTimerRef.current !== null) window.clearTimeout(copiedTimerRef.current);
    },
    [],
  );

  const handleCopyEmail = async () => {
    if (await copyText(primaryEmail)) {
      setEmailCopied(true);
      onNotify('Email copied to clipboard', 'success');
      if (copiedTimerRef.current !== null) window.clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = window.setTimeout(() => setEmailCopied(false), 2500);
    } else {
      onNotify(`Couldn’t copy automatically. The address is ${primaryEmail}`, 'error');
    }
  };

  const handleBlur = (field: keyof FieldErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleChange = (
    field: keyof FieldErrors,
    value: string,
    setter: React.Dispatch<React.SetStateAction<string>>,
  ) => {
    setter(value);
    setDraftLaunched(false);
    setSentFrom(null);
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  /** Old behaviour, kept as a fallback: open the visitor's email app with a draft. */
  const openEmailDraft = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Muhammad Abdullah,

Name: ${name.trim()}
Email: ${email.trim()}

Message:
${message.trim()}

Sent via m-abdullah.me`,
    );
    window.location.href = `mailto:${primaryEmail}?subject=${subject}&body=${body}`;
    setDraftLaunched(true);
    onNotify('Opening your email app with your message…', 'success');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Honeypot spam trap: silently ignore bot submissions
    if (honeypot.trim().length > 0) {
      return;
    }

    const nextErrors: FieldErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      message: validateField('message', message),
    };

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    const firstInvalid = nextErrors.name
      ? nameInputRef
      : nextErrors.email
        ? emailInputRef
        : nextErrors.message
          ? messageInputRef
          : null;
    if (firstInvalid) {
      firstInvalid.current?.focus();
      onNotify('Please review the highlighted form fields.', 'error');
      return;
    }

    setIsSubmitting(true);
    setDraftLaunched(false);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website: honeypot,
          attribution: getAttribution(),
          elapsedMs: startedAtRef.current === null ? 0 : Date.now() - startedAtRef.current,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string; fallback?: boolean };

      if (response.ok && result.ok) {
        setSentFrom(email.trim());
        setName('');
        setEmail('');
        setMessage('');
        setTouched({ name: false, email: false, message: false });
        setErrors({});
        onNotify('Message sent. Thank you!', 'success');
      } else if (response.status === 400 && result.error && !result.fallback) {
        onNotify(result.error, 'error');
      } else {
        // Not configured, rate limited or the email service failed: don't lose the message.
        openEmailDraft();
      }
    } catch {
      openEmailDraft();
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'GitHub':
        return <GithubIcon className="h-5 w-5" />;
      case 'LinkedIn':
        return <LinkedinIcon className="h-5 w-5" />;
      case 'X (Twitter)':
        return <XTwitterIcon className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <Section
      id="contact"
      number={number}
      eyebrow="Contact"
      title={
        <>
          Got an idea? <em className="text-[var(--accent)]">Let&rsquo;s talk.</em>
        </>
      }
      description="Internships, freelance work, a hackathon team, or just a question about something I built. I read every message."
    >
      <Reveal>
        <div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Direct Actions & Socials */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div>
                <h3 className="type-mono-upper text-[var(--text-faint)]">Email me</h3>
                <a
                  href={`mailto:${primaryEmail}`}
                  className="font-serif-display mt-3 inline-block break-all text-[clamp(1.6rem,1.1rem+1.6vw,2.4rem)] leading-tight text-[var(--text)] underline decoration-[var(--accent)] decoration-1 underline-offset-[0.18em] transition-colors hover:text-[var(--accent-strong)] hover:decoration-2"
                >
                  {primaryEmail}
                </a>

                {/* Primary one-click actions */}
                <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={handleCopyEmail}
                    className="w-full"
                  >
                    <span className="inline-flex items-center gap-2">
                      {emailCopied ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>{emailCopied ? 'Copied' : 'Copy email'}</span>
                    </span>

                  </Button>

                </div>

                {/* Direct mailto shortcuts without rendering multiple emails in plain text */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {academicEmailUrl && (
                    <ButtonLink
                      href={academicEmailUrl}
                      variant="ghost"
                      size="sm"
                      className="border border-[var(--border)]"
                    >
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>NUST / SEECS mail</span>
                    </ButtonLink>
                  )}
                  <ButtonLink
                    href="/muhammad-abdullah-cv.pdf"
                    download
                    variant="ghost"
                    size="sm"
                    className="border border-[var(--border)]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download CV (PDF)</span>
                  </ButtonLink>
                </div>
              </div>

              {/* Freelance marketplaces */}
              <div className="border-t border-[var(--border)] pt-6">
                <p className="type-mono-upper mb-3 text-[var(--text-faint)]">Hire me on</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {FREELANCE_PROFILES.map((profile) => (
                    <a
                      key={profile.name}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm font-medium text-[var(--text-muted)] transition-colors duration-[var(--dur-fast)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                    >
                      {profile.name}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="visually-hidden"> (opens in new tab)</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Social Profiles */}
              <div className="border-t border-[var(--border)] pt-6">
                <p className="type-mono-upper mb-3 text-[var(--text-faint)]">
                  Or find me on
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {socialProfiles.map((profile) => (
                    <a
                      key={profile.name}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={profile.name}
                      className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text-muted)] transition-colors duration-[var(--dur-fast)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                    >
                      {getSocialIcon(profile.name)}
                      <span className="font-medium">{profile.name}</span>
                      <span className="visually-hidden"> (opens in new tab)</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Accessible Contact Form (mailto fallback, no fake success) */}
            <div className="border-t border-[var(--border)] pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h3 className="font-serif-display text-3xl text-[var(--text)]">Or write it here</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Your message goes straight to my inbox, and I reply by email. Nothing is stored on this site.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {/* Honeypot for bots. display:none so browser autofill never fills it. */}
                <div hidden aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-medium text-[var(--text)]"
                    >
                      Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => handleChange('name', e.target.value, setName)}
                      onBlur={(e) => handleBlur('name', e.target.value)}
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className={`field-input w-full rounded-md border bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] transition-colors ${
                        errors.name
                          ? 'user-invalid-fallback border-rose-400'
                          : 'border-[var(--border-strong)] focus:border-[var(--accent)]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium text-[var(--text)]"
                    >
                      Email
                    </label>
                    <input
                      ref={emailInputRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => handleChange('email', e.target.value, setEmail)}
                      onBlur={(e) => handleBlur('email', e.target.value)}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className={`field-input w-full rounded-md border bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] transition-colors ${
                        errors.email
                          ? 'user-invalid-fallback border-rose-400'
                          : 'border-[var(--border-strong)] focus:border-[var(--accent)]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-medium text-[var(--text)]"
                  >
                    Message
                  </label>
                  <textarea
                    ref={messageInputRef}
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    rows={4}
                    value={message}
                    onChange={(e) => handleChange('message', e.target.value, setMessage)}
                    onBlur={(e) => handleBlur('message', e.target.value)}
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Hey Abdullah, I saw your project and…"
                    className={`field-input w-full resize-y rounded-md border bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] transition-colors ${
                      errors.message
                        ? 'user-invalid-fallback border-rose-400'
                        : 'border-[var(--border-strong)] focus:border-[var(--accent)]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto"
                  >
                    <span>{isSubmitting ? 'Sending…' : 'Send it'}</span>
                    <Send
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
                    />
                  </Button>


                </div>

                {sentFrom && (
                  <p
                    role="status"
                    className="flex items-start gap-2 rounded-md border border-[var(--accent)] bg-[var(--bg)] px-3.5 py-3 text-sm leading-relaxed text-[var(--text-muted)]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-[var(--text)]">Got it, thanks!</strong> Your message is in
                      my inbox. I&rsquo;ll reply to <span className="break-all text-[var(--text)]">{sentFrom}</span>.
                    </span>
                  </p>
                )}
                {draftLaunched && (
                  <p
                    role="status"
                    className="flex items-start gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-3 text-xs leading-relaxed text-[var(--text-muted)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]"
                      aria-hidden="true"
                    />
                    <span>
                      The form couldn&rsquo;t send directly, so your email app was opened with your message. If nothing opened, use{' '}
                      <strong className="font-semibold text-[var(--text)]">Copy email</strong> on the left.
                    </span>
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};
