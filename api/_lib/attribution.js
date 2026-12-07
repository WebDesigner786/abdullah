/**
 * Lead attribution sent with contact-form and chat messages (see
 * src/lib/campaign.ts). Untrusted: each field must match a short, safe
 * pattern or it is dropped. A bad field never blocks the message itself.
 */
const VALUE = /^[\w.\-~ ]{1,64}$/;
const HOST = /^[a-z0-9.-]{1,253}$/;
const LANDING = /^\/[a-z0-9/._-]{0,119}$/;

/** @returns {{ source?: string, campaign?: string, referrer?: string, landing?: string, label: string } | null} */
export const parseAttribution = (raw) => {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const pick = (value, pattern) => (typeof value === 'string' && pattern.test(value.trim()) ? value.trim() : undefined);
  const source = pick(raw.utm_source, VALUE);
  const campaign = pick(raw.utm_campaign, VALUE);
  const referrer = pick(raw.referrer, HOST);
  const landing = pick(raw.landing, LANDING);
  if (!source && !campaign && !referrer && !landing) return null;

  // "linkedin / ab-hogi-parhai": platform, then campaign (or the project page they landed on).
  const platform = source ?? referrer?.replace(/^(www|m|l|lm)\./, '') ?? 'direct';
  const project = campaign ?? landing?.match(/^\/projects\/([a-z0-9-]+)$/)?.[1];
  const label = project ? `${platform} / ${project}` : platform;
  return { source, campaign, referrer, landing, label };
};

/** Plain-text lines for the email (values already pattern-checked). */
export const attributionText = (a) =>
  a
    ? [
        `Source: ${a.label}`,
        a.referrer ? `Referrer: ${a.referrer}` : null,
        a.landing ? `Landing page: https://www.m-abdullah.me${a.landing}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    : 'Source: direct / unknown';
