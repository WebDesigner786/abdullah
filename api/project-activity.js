import { getGitHubHeaders } from './_lib/github.js';

// "Code last updated" for case-study pages: the date of the latest push to one repo.
// Only repos owned by Abdullah's accounts (and FinDost AI's co-developer) are looked up.
const ALLOWED_OWNERS = new Set(['webdesigner786', 'itxmeabdullah', 'tehsaad']);
const REPO_PATTERN = /^([A-Za-z0-9-]{1,39})\/([A-Za-z0-9._-]{1,100})$/;
const MEMORY_CACHE_MS = 30 * 60 * 1000;
const cache = new Map();

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: 'Only GET requests are supported.' });
  }
  const repo = typeof request.query?.repo === 'string' ? request.query.repo : '';
  const match = repo.match(REPO_PATTERN);
  if (!match || !ALLOWED_OWNERS.has(match[1].toLowerCase())) {
    response.setHeader('Cache-Control', 'public, s-maxage=86400');
    return response.status(400).json({ error: 'Unknown repository.' });
  }

  const key = repo.toLowerCase();
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < MEMORY_CACHE_MS) {
    response.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    return response.status(200).json(hit.body);
  }

  try {
    const result = await fetch(`https://api.github.com/repos/${match[1]}/${match[2]}`, {
      headers: getGitHubHeaders(),
      signal: AbortSignal.timeout(8000),
    });
    if (!result.ok) throw new Error(`GitHub HTTP ${result.status}`);
    const data = await result.json();
    const body = { repo: data.full_name, pushedAt: data.pushed_at };
    cache.set(key, { at: Date.now(), body });
    response.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    return response.status(200).json(body);
  } catch (error) {
    console.error('Project activity could not be loaded.', repo, error.message);
    response.setHeader('Cache-Control', 'no-store');
    return response.status(502).json({ error: 'GitHub is unavailable right now.' });
  }
}
