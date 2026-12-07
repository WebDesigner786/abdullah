/**
 * /latest → 302 to the newest announced project (from the media site's
 * index.json), or to /projects when the index can't be read. utm_source and
 * utm_campaign are passed along so the landing page view keeps the campaign.
 */
import { campaignQuery, getNewestFeedEntry } from './_lib/project-feed.js';

export default async function handler(request, response) {
  let target = '/projects';
  try {
    const newest = await getNewestFeedEntry({ timeoutMs: 3000 });
    if (newest) target = `/projects/${newest.slug}`;
  } catch (error) {
    console.error('Could not read the project index for /latest.', error);
  }
  response.setHeader('Location', target + campaignQuery(request.query ?? {}));
  // Short CDN cache: a new announcement shows up within a minute.
  response.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=300');
  response.status(302).end();
}
