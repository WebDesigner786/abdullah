/**
 * Keeps utm_source / utm_campaign from the landing URL for the rest of the
 * visit, so later page views in Vercel Analytics still carry the campaign
 * (e.g. a TikTok announcement → /latest → project page → contact).
 *
 * Stored in sessionStorage only (cleared when the tab closes): no cookies,
 * no third parties, nothing personal. Values are restricted to short
 * [A-Za-z0-9 _.-~] tags.
 */
const KEYS = ['utm_source', 'utm_campaign'] as const;
const STORAGE_KEY = 'ma:campaign';
const VALUE = /^[\w.\-~ ]{1,64}$/;

export type Campaign = Partial<Record<(typeof KEYS)[number], string>>;

export const readCampaign = (search: string): Campaign => {
  const params = new URLSearchParams(search);
  const campaign: Campaign = {};
  for (const key of KEYS) {
    const value = params.get(key)?.trim();
    if (value && VALUE.test(value)) campaign[key] = value;
  }
  return campaign;
};

let current: Campaign = {};

/** Call once on page load. A new campaign in the URL replaces the stored one. */
export const rememberCampaign = () => {
  try {
    const fromUrl = readCampaign(window.location.search);
    if (Object.keys(fromUrl).length) {
      current = fromUrl;
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl));
      return;
    }
    const stored = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? '{}');
    current = readCampaign(new URLSearchParams(stored).toString());
  } catch {
    current = {};
  }
};

export const getCampaign = () => current;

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
