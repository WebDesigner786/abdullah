/**
 * Reads the project feed from the media site (server side: build and API
 * functions). Every read has a timeout and a size cap, results are cached in
 * memory, and a failed refresh serves the last good copy when there is one.
 * Callers always get `null` (never an exception) when the feed can't be used.
 */
import { SLUG_PATTERN, validateFeedIndex, validateFeedProject } from './project-feed-schema.js';

/** Override for local testing only (e.g. a fixture server); production uses the media site. */
export const FEED_BASE_URL = (process.env.PROJECT_FEED_BASE_URL || 'https://media.m-abdullah.me/projects').replace(/\/+$/, '');

const TTL_MS = 5 * 60 * 1000;
const ERROR_TTL_MS = 60 * 1000;
const MAX_BYTES = { index: 256 * 1024, project: 64 * 1024 };
const DEFAULT_TIMEOUT_MS = 4000;

const MAX_CACHE_ENTRIES = 200;

const cache = new Map();

/** For tests. */
export const clearFeedCache = () => cache.clear();
/** For tests. */
export const feedCacheSize = () => cache.size;

/** Returned by fetchFeedJson when the file is gone (404/410): never serve a stale copy for it. */
export const FEED_GONE = Symbol('feed-gone');

const remember = (key, entry, now) => {
  cache.delete(key);
  if (cache.size >= MAX_CACHE_ENTRIES) {
    for (const [k, v] of cache) if (v.expiresAt <= now) cache.delete(k);
    while (cache.size >= MAX_CACHE_ENTRIES) cache.delete(cache.keys().next().value);
  }
  cache.set(key, entry);
};

/** GET a JSON file; null on any failure (HTTP error incl. 404, timeout, too large, not JSON). */
export const fetchFeedJson = async (url, options = {}) => {
  const raw = await fetchFeedJsonOrGone(url, options);
  return raw === FEED_GONE ? null : raw;
};

/** Like fetchFeedJson, but FEED_GONE on 404/410 so a taken-down project is not served from cache. */
const fetchFeedJsonOrGone = async (url, { maxBytes, timeoutMs = DEFAULT_TIMEOUT_MS, fetchImpl = fetch } = {}) => {
  try {
    const response = await fetchImpl(url, {
      headers: { Accept: 'application/json', 'User-Agent': 'Muhammad-Abdullah-Portfolio' },
      redirect: 'error',
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (response.status === 404 || response.status === 410) return FEED_GONE;
    if (!response.ok) return null;
    const declared = Number(response.headers?.get?.('content-length'));
    if (Number.isFinite(declared) && declared > maxBytes) return null;
    const text = await response.text();
    if (text.length > maxBytes) return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
};

/** Cached read with stale-on-error. `load` returns a value or null. */
const cached = async (key, load, now = Date.now()) => {
  // `now` is injectable for tests.
  const hit = cache.get(key);
  if (hit && hit.expiresAt > now) return hit.value;
  const loaded = await load();
  if (loaded === FEED_GONE) {
    // Taken down: drop any last good copy.
    remember(key, { value: null, expiresAt: now + ERROR_TTL_MS }, now);
    return null;
  }
  const value = loaded;
  if (value !== null) {
    remember(key, { value, expiresAt: now + TTL_MS }, now);
    return value;
  }
  if (hit?.value != null) {
    // Keep serving the last good copy; retry after a short pause.
    remember(key, { value: hit.value, expiresAt: now + ERROR_TTL_MS }, now);
    return hit.value;
  }
  remember(key, { value: null, expiresAt: now + ERROR_TTL_MS }, now);
  return null;
};

/** Valid index entries, newest first, or null when the index can't be read. */
export const getFeedIndex = (options = {}) =>
  cached('index', async () => {
    const raw = await fetchFeedJson(`${FEED_BASE_URL}/index.json`, { maxBytes: MAX_BYTES.index, ...options });
    if (raw === null) return null;
    const result = validateFeedIndex(raw);
    if (!result.ok) {
      console.warn(`Project feed index rejected: ${result.errors.join('; ')}`);
      return null;
    }
    if (result.errors.length) console.warn(`Project feed index: skipped ${result.errors.length} invalid entr(ies).`);
    return result.entries;
  }, options.now);

/** A valid project, or null when missing/invalid. */
export const getFeedProject = (slug, options = {}) => {
  if (typeof slug !== 'string' || !SLUG_PATTERN.test(slug) || slug.length > 60) return Promise.resolve(null);
  return cached(`project:${slug}`, async () => {
    const raw = await fetchFeedJsonOrGone(`${FEED_BASE_URL}/${slug}.json`, { maxBytes: MAX_BYTES.project, ...options });
    if (raw === null || raw === FEED_GONE) return raw;
    const result = validateFeedProject(raw, slug);
    if (!result.ok) {
      console.warn(`Project feed "${slug}" rejected: ${result.errors.join('; ')}`);
      return null;
    }
    return result.project;
  }, options.now);
};

/** Newest entry of the index, or null. */
export const getNewestFeedEntry = async (options) => (await getFeedIndex(options))?.[0] ?? null;

/**
 * Valid projects from the index (each project file fetched and validated),
 * newest first, skipping `excludeSlugs`. [] when the index can't be read.
 */
export const getFeedProjects = async ({ excludeSlugs = [], limit = 50, ...options } = {}) => {
  const entries = (await getFeedIndex(options)) ?? [];
  const wanted = entries.filter((entry) => !excludeSlugs.includes(entry.slug)).slice(0, limit);
  const projects = await Promise.all(wanted.map((entry) => getFeedProject(entry.slug, options)));
  return projects.filter(Boolean);
};

/** Only utm_source / utm_campaign, cleaned, as a query string ("" or "?utm_source=..."). */
export const campaignQuery = (query = {}) => {
  const params = new URLSearchParams();
  for (const key of ['utm_source', 'utm_campaign']) {
    const raw = Array.isArray(query[key]) ? query[key][0] : query[key];
    if (typeof raw === 'string' && /^[\w.\-~ ]{1,64}$/.test(raw.trim())) params.set(key, raw.trim());
  }
  const text = params.toString();
  return text ? `?${text}` : '';
};
