import React, { useState } from 'react';
import { Check, Mail, X } from 'lucide-react';
import { getAttribution } from '../lib/campaign';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTACT_EMAIL = 'webmasterskp338@gmail.com';

/** Messages that sound like hiring, freelance or collaboration. Mirrors the server's audience layer. */
export const CLIENT_INTENT_PATTERN =
  /\b(hire|hiring|freelanc\w*|quote|budget|rates?|pricing|price|cost|contract|internships?|intern|job|position|recruit\w*|work with|collaborat\w*|availab\w*|deadline|proposal|client|company|startup|agency|need an? (website|app|developer|dashboard)|build (me|us|a|an)|develop (a|an)|project for)\b/i;

interface ChatLeadFormProps {
  /** Visitor's own chat messages, used to pre-fill the message box. */
  draft: string;
  /** When the chat was opened; the API treats sub-3-second submissions as bots. */
  openedAt: number;
  isLocal: boolean;
  onSent: (name: string) => void;
  onDismiss: () => void;
}

/** Inline card inside Mini Abdullah's chat that sends the visitor's message to Abdullah's inbox. */
export const ChatLeadForm: React.FC<ChatLeadFormProps> = ({ draft, openedAt, isLocal, onSent, onDismiss }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(draft.slice(0, 2000));
  const [website, setWebsite] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'fallback'>('idle');

  const brother = isLocal ? 'Abdullah bhai' : 'Abdullah';

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name.trim().length < 2) return setError('Please add your name.');
    if (!EMAIL_PATTERN.test(email.trim())) return setError('Please add a valid email so he can reply.');
    if (message.trim().length < 10) return setError('Please write a little more (10+ characters).');
    setError(null);
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
          source: 'chat',
          attribution: getAttribution(),
          elapsedMs: Date.now() - openedAt,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string; fallback?: boolean };
      if (response.ok && result.ok) {
        onSent(name.trim());
        return;
      }
      if (response.status === 400 && result.error && !result.fallback) {
        setError(result.error);
        setStatus('idle');
        return;
      }
      setStatus('fallback');
    } catch {
      setStatus('fallback');
    }
  };

  if (status === 'fallback') {
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Message from ${name.trim()} (via Mini Abdullah)`)}&body=${encodeURIComponent(`${message.trim()}\n\n${name.trim()} · ${email.trim()}`)}`;
    return (
      <div className="ml-9 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-1)] p-3.5 text-xs leading-relaxed text-[var(--text-muted)]" role="status">
        I couldn&rsquo;t send it from here. Tap below to email {brother} instead; your message is already filled in.
        <a href={mailto} className="mt-2 flex items-center gap-1.5 font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)]">
          <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Open email
        </a>
      </div>
    );
  }

  const field =
    'w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none';

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-label={`Send a message to ${brother}`}
      className="ml-9 space-y-2 rounded-lg border border-[rgba(79,214,154,0.45)] bg-[var(--surface-1)] p-3.5"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold text-[var(--text)]">
          Want me to pass this to {brother}? He replies by email.
        </p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="No thanks, close this form"
          className="-mr-1 -mt-1 rounded p-1 text-[var(--text-faint)] hover:text-[var(--text)]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
      {/* Honeypot for bots. display:none (hidden) so phone autofill never fills it. */}
      <div hidden aria-hidden="true">
        <input type="text" name="hp_url" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
      </div>
      <label className="block">
        <span className="visually-hidden">Your name</span>
        <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" maxLength={100} />
      </label>
      <label className="block">
        <span className="visually-hidden">Your email</span>
        <input className={field} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" autoComplete="email" maxLength={200} />
      </label>
      <label className="block">
        <span className="visually-hidden">Your message</span>
        <textarea className={`${field} min-h-16 resize-y`} rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What do you need?" maxLength={5000} />
      </label>
      {error && (
        <p className="text-xs text-rose-200" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex w-full items-center justify-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-strong)] disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : <><Check className="h-4 w-4" aria-hidden="true" /> Send to {brother}</>}
      </button>
      <p className="text-[11px] leading-snug text-[var(--text-faint)]">Your name, email and message are sent, plus how you found the site and your approximate country. Nothing else from the chat.</p>
    </form>
  );
};
