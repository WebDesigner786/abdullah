/**
 * Where this visit came from, kept for the rest of the visit:
 *   - utm_source / utm_campaign from the landing URL,
 *   - the referring site's host name (external sites only),
 *   - the first page of the visit.
 *
 * Used for Vercel Analytics (later page views keep the campaign) and sent with
 * contact-form and chat messages so the email says where the lead came from.
 * Stored in memory and sessionStorage only (cleared when the tab closes): no
 * cookies, no third parties. Values are restricted to short safe tags; the
 * server validates them again (api/_lib/attribution.js).
 */
const KEYS = ['utm_source', 'utm_campaign'] as const;
const STORAGE_KEY = 'ma:campaign';
const VALUE = /^[\w.\-~ ]{1,64}$/;
const HOST = /^[a-z0-9.-]{1,253}$/;
const LANDING = /^\/[a-z0-9/._-]{0,119}$/;

export type Campaign = Partial<Record<(typeof KEYS)[number], string>>;

export interface Attribution extends Campaign {
  /** Host of the external page that linked here, e.g. "www.linkedin.com". */
  referrer?: string;
  /** First page of the visit, e.g. "/projects/ab-hogi-parhai". */
  landing?: string;
}

export const readCampaign = (search: string): Campaign => {
  const params = new URLSearchParams(search);
  const campaign: Campaign = {};
  for (const key of KEYS) {
    const value = params.get(key)?.trim();
    if (value && VALUE.test(value)) campaign[key] = value;
  }
  return campaign;
};

/** External referrer host, or undefined for direct visits and our own pages. */
export const referrerHost = (referrer: string, ownHost: string): string | undefined => {
  try {
    const url = new URL(referrer);
    const host = url.hostname.toLowerCase();
    if (!/^https?:$/.test(url.protocol) || host === ownHost.toLowerCase() || /(^|\.)m-abdullah\.me$/.test(host)) return undefined;
    return HOST.test(host) ? host : undefined;
  } catch {
    return undefined;
  }
};

const cleanAttribution = (raw: unknown): Attribution => {
  if (!raw || typeof raw !== 'object') return {};
  const input = raw as Record<string, unknown>;
  const out: Attribution = {};
  for (const key of KEYS) if (typeof input[key] === 'string' && VALUE.test(input[key] as string)) out[key] = input[key] as string;
  if (typeof input.referrer === 'string' && HOST.test(input.referrer)) out.referrer = input.referrer;
  if (typeof input.landing === 'string' && LANDING.test(input.landing)) out.landing = input.landing;
  return out;
};

let current: Attribution = {};

/** Call once on page load. A new campaign in the URL replaces the stored one; referrer and landing are first-touch. */
export const rememberCampaign = () => {
  try {
    const { location, document } = window;
    let stored: Attribution = {};
    try {
      stored = cleanAttribution(JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? '{}'));
    } catch {
      stored = {};
    }
    const fromUrl = readCampaign(location.search);
    const landingPath = location.pathname?.toLowerCase().replace(/\/+$/, '') || '/';
    const external = referrerHost(document?.referrer ?? '', location.hostname ?? '');
    const isNewCampaign = Object.keys(fromUrl).length > 0;

    current = isNewCampaign ? { ...fromUrl } : { utm_source: stored.utm_source, utm_campaign: stored.utm_campaign };
    current.referrer = external ?? stored.referrer;
    current.landing = isNewCampaign || !stored.landing ? (LANDING.test(landingPath) ? landingPath : undefined) : stored.landing;
    current = cleanAttribution(current);
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    current = cleanAttribution(current);
  }
};

export const getCampaign = (): Campaign => {
  const campaign: Campaign = {};
  for (const key of KEYS) if (current[key]) campaign[key] = current[key];
  return campaign;
};

/** Everything known about where this visit came from; sent with contact and chat messages. */
export const getAttribution = (): Attribution => ({ ...current });

/** Adds the visit's campaign to an Analytics event URL that has none of its own. */
export const withCampaign = (url: string): string => {
  if (!current.utm_source && !current.utm_campaign) return url;
  try {
    const parsed = new URL(url);
    if (KEYS.some((key) => parsed.searchParams.has(key))) return url;
    for (const key of KEYS) if (current[key]) parsed.searchParams.set(key, current[key]!);
    return parsed.toString();
  } catch {
    return url;
  }
};
