/**
 * Project announcements from the media site. The contract (types and the
 * runtime validator) lives in api/_lib/project-feed-schema.js so the browser,
 * the build and the API functions all check the data the same way.
 */
export type { FeedProject, FeedIndexEntry, FeedMediaSet, FeedLanguage } from '../../api/_lib/project-feed-schema.js';
export { parseFeedProject, validateFeedProject, validateFeedIndex } from '../../api/_lib/project-feed-schema.js';

/** Id of the <script type="application/json"> that carries a feed project into the page for hydration. */
export const FEED_PROJECT_SCRIPT_ID = 'feed-project-data';
