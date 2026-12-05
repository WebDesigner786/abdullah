import { getShowcaseRepositories } from './_lib/ranking.js';

// Ranking needs one GitHub query per account plus a live check per deployment,
// so results are cached: 1 hour at the CDN (served stale for up to a day while
// refreshing) and 30 minutes in memory on warm instances.
const RESPONSE_CACHE = 'public, s-maxage=3600, stale-while-revalidate=86400';
const MEMORY_CACHE_MS = 30 * 60 * 1000;
let cached = null;
let cachedAt = 0;

export const config = { maxDuration: 30 };

const toClientRepository = (repo) => ({
  id: repo.fullName,
  name: repo.name,
  owner: repo.owner,
  full_name: repo.fullName,
  html_url: repo.url,
  description: repo.description,
  // Only deployments that answered successfully are sent as the homepage.
  homepage: repo.liveUrl ?? null,
  live_verified: true,
  language: repo.language,
  topics: repo.topics.slice(0, 6),
  archived: repo.archived,
  fork: false,
  created_at: repo.createdAt,
  pushed_at: repo.pushedAt,
  score: repo.score,
});

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    response.setHeader('Cache-Control', 'no-store');
    return response.status(405).json({ error: 'Only GET requests are supported.' });
  }

  try {
    if (!cached || Date.now() - cachedAt > MEMORY_CACHE_MS) {
      const repositories = await getShowcaseRepositories();
      cached = { repositories: repositories.map(toClientRepository) };
      cachedAt = Date.now();
    }
    response.setHeader('Cache-Control', RESPONSE_CACHE);
    return response.status(200).json(cached);
  } catch (error) {
    console.error('Showcase repositories could not be loaded.', error);
    response.setHeader('Cache-Control', 'no-store');
    return response.status(502).json({ error: 'GitHub projects are temporarily unavailable.' });
  }
}
